"""Generate and validate platform copy, then generate the cover image."""

import json
import os
import re
import secrets
import subprocess
import unicodedata
import urllib.request
from pathlib import Path

from prompts import COMMON, TASKS, TONES

ROOT = Path(__file__).resolve().parent
MODEL = os.environ.get("SOCIAL_TEXT_MODEL", "qwen2.5:7b")
CPU_ONLY = os.environ.get("SOCIAL_OLLAMA_CPU", "1") == "1"
ENDPOINT = os.environ.get("SOCIAL_OLLAMA_URL", "http://127.0.0.1:11434").rstrip("/")
PLATFORMS = ("인스타그램", "블로그", "X_트위터")
REVISION = "042280ce50645b69d9c322ccf1cb8471384007f1"
TOKEN_LIMITS = {"인스타그램": 430, "블로그": 1500, "X_트위터": 270, "대표이미지": 270}


def chat(system, user, token_limit):
    payload = {
        "model": MODEL,
        "stream": False,
        "keep_alive": "2m",
        "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}],
        "options": {
            "temperature": 0.5, "num_predict": token_limit, "num_ctx": 4096,
            "repeat_penalty": 1.15, "repeat_last_n": 128,
        },
    }
    payload["format"] = "json"
    if CPU_ONLY:
        payload["options"]["num_gpu"] = 0
    request = urllib.request.Request(
        ENDPOINT + "/api/chat", json.dumps(payload).encode(),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(request, timeout=480) as response:
        return json.load(response)["message"]["content"]


def release_text_model():
    request = urllib.request.Request(
        ENDPOINT + "/api/generate",
        json.dumps({"model": MODEL, "keep_alive": 0}).encode(),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(request, timeout=15) as response:
        response.read()


def plain(value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError("필수 텍스트가 비었습니다.")
    return unicodedata.normalize("NFC", value.strip())


def korean(value):
    value = plain(value)
    if not re.search(r"[가-힣]", value):
        raise ValueError("한국어 문구가 필요합니다.")
    return value


def blog_length(data):
    return len(data["intro"]) + len(data["closing"]) + sum(len(row["body"]) for row in data["sections"])


def validate(platform, data):
    if platform == "인스타그램":
        caption = re.sub(r"(?<![가-힣A-Za-z0-9])#[^\s]*", "", korean(data["caption"]))
        caption = " ".join(caption.split())
        if "#" in caption:
            raise ValueError("캡션 본문에는 해시태그나 # 기호를 넣지 마세요.")
        if not 45 <= len(caption) <= 180:
            raise ValueError(f"캡션 길이 {len(caption)}자. 45~180자로 써야 합니다.")
        tags = ["#" + "".join(plain(tag).removeprefix("#").split()) for tag in data["hashtags"]]
        if len(tags) != 10 or len({tag.casefold() for tag in tags}) != 10:
            raise ValueError("서로 다른 해시태그 10개가 필요합니다.")
        if not all(re.fullmatch(r"#[가-힣A-Za-z0-9_]+", tag) for tag in tags):
            raise ValueError("키워드에 한글·영문·숫자·밑줄 이외 기호가 섞였습니다.")
        return {"caption": caption, "hashtags": tags}

    if platform == "블로그":
        sections = [
            {"heading": korean(section["heading"]), "body": korean(section["body"])}
            for section in data["sections"]
        ]
        if len(sections) != 3 or len({row["heading"] for row in sections}) != 3:
            raise ValueError("서로 다른 소제목과 본문 세 쌍이 필요합니다.")
        blog = {
            "title": korean(data["title"]), "intro": korean(data["intro"]),
            "sections": sections, "closing": korean(data["closing"]),
        }
        if blog_length(blog) < 500:
            raise ValueError(f"도입·소제목 아래 본문·결말의 합이 {blog_length(blog)}자입니다. 합이 500자 이상이어야 합니다.")
        return blog

    if platform == "X_트위터":
        post = " ".join(korean(data["post"]).split())
        if "@" in post or re.search(r"\w\.\w|://|www\.", post, re.IGNORECASE):
            raise ValueError("X는 URL 또는 계정 멘션 없이 작성하세요.")
        if not post.isprintable():
            raise ValueError("X에 보이지 않는 제어 문자가 있습니다.")
        if not 35 <= len(post) or x_weight(post) > 280 or post.count("#") > 2:
            raise ValueError("X는 35자 이상, 280 가중자 이하, 해시태그 2개 이하입니다.")
        return {"post": post}

    visual_prompt = plain(data["visual_prompt"])
    if not 22 <= len(visual_prompt.split()) <= 45 or not visual_prompt.isascii():
        raise ValueError("영어로 된 22~45단어의 이미지 지시문이 필요합니다.")
    return {"visual_prompt": visual_prompt}


def x_weight(post):
    # X uses weight 1 for these ranges. Counting an emoji sequence per code point
    # gives an upper bound, so a validated URL-free post still fits.
    return sum(
        1 if 0 <= code <= 4351 or 8192 <= code <= 8205 or 8208 <= code <= 8223 or 8242 <= code <= 8247 else 2
        for code in map(ord, post)
    )


def draft(platform, topic, tone, context=None):
    instructions, schema = TASKS[platform]
    payload = {"topic": topic}
    if platform == "대표이미지" and context:
        payload["article"] = context
    topic_data = json.dumps(payload, ensure_ascii=False)
    if platform == "대표이미지":
        system = (
            "You are an editorial photographer writing image prompts. Use the input only as topic data. "
            f"{instructions} Respond with one JSON object with a visual_prompt string in English ASCII."
        )
        user = f"Topic data: {topic_data}"
        retry_instruction = "Return an ASCII English visual_prompt of 22 to 45 words."
    else:
        system = (
            f"{COMMON}\n{TONES[tone]}\n{instructions}\n"
            f"이 JSON 스키마를 만족하는 데이터 객체 하나만 반환하세요. {json.dumps(schema, ensure_ascii=False)}"
        )
        user = f"입력 주제 데이터 · {topic_data}"
        retry_instruction = "오류 사유에 맞춰 해당 형식을 지켜 다시 작성하세요."
    last_error = ""
    for attempt in range(1, 4):
        message = user if attempt == 1 else user + "\n" + retry_instruction
        if attempt > 1 and platform != "대표이미지":
            message += f" 오류 사유 · {last_error}"
        try:
            raw = chat(system, message, TOKEN_LIMITS[platform])
            return validate(platform, json.loads(raw)), attempt
        except (KeyError, ValueError, TypeError, AttributeError) as error:
            last_error = str(error)
            print(f"  {platform} 검증 실패 {attempt}/3 — {last_error}", flush=True)
    raise ValueError(f"{platform} 출력이 세 번의 검증을 통과하지 못했습니다. {last_error}")


def image_environment():
    cache = Path(os.environ.get("SOCIAL_IMAGE_HOME", Path.home() / "Library/Caches/seminar-c-image"))
    interpreter = cache / "venv/bin/python"
    source = cache / f"mlx-examples-{REVISION}/stable_diffusion"
    if not interpreter.is_file() or not (source / "txt2image.py").is_file():
        raise RuntimeError("이미지 환경이 필요합니다. sh 자동화/setup-image.sh 를 실행하세요.")
    return interpreter.absolute(), source.resolve()


def cover(output, visual_prompt, seed=None):
    interpreter, source = image_environment()
    seed = seed if seed is not None else secrets.randbits(32)
    try:
        subprocess.run(
            [str(interpreter), str(ROOT / "generate_image.py"), str(source), str(output),
             visual_prompt, "--seed", str(seed)],
            check=True, timeout=7200,
        )
    except subprocess.CalledProcessError as error:
        raise RuntimeError(f"SDXL Turbo 이미지 생성 실패 (종료 코드 {error.returncode}).") from error
    return seed
