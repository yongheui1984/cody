"""Command-line trigger and read-only collaboration link for a generated run."""

import argparse
import contextlib
import http.server
import mimetypes
import os
import shutil
import subprocess
import sys
import tempfile
import urllib.error
import uuid
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import unquote, urlsplit

import generate
import notion
import review


PROJECT = Path(__file__).resolve().parent.parent
VIEW_PAGE = "협업도구페이지.html"
SHAREABLE = {VIEW_PAGE, "대표이미지.png", "톤비교.md", *(f"{name}.md" for name in generate.PLATFORMS)}


def run(args):
    topic = " ".join(args.topic.split())
    if not 2 <= len(topic) <= 120:
        raise ValueError("주제는 2~120자로 입력하세요.")
    generate.image_environment()
    if notion.configured():
        notion.configuration()
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    output = (args.output or PROJECT / "보관함" / f"{stamp}-{uuid.uuid4().hex[:8]}").resolve()
    if output.exists():
        raise FileExistsError(f"이미 존재하는 작업 경로입니다: {output}")
    output.parent.mkdir(parents=True, exist_ok=True)

    drafts = {}
    attempts = {}
    print(f"주제 · {topic}", flush=True)
    try:
        for tone in (("friendly", "professional") if args.compare_tones else ("friendly",)):
            drafts[tone] = {}
            attempts[tone] = {}
            for platform in generate.PLATFORMS:
                print(f"텍스트 생성 · {platform} / {tone}", flush=True)
                drafts[tone][platform], attempts[tone][platform] = generate.draft(platform, topic, tone)

        print("이미지 지시문 생성", flush=True)
        blog, caption = drafts["friendly"]["블로그"], drafts["friendly"]["인스타그램"]["caption"]
        article = {
            "title": blog["title"], "intro": blog["intro"][:400],
            "headings": [row["heading"] for row in blog["sections"]], "caption": caption,
        }
        visual, attempts["image_prompt"] = generate.draft("대표이미지", topic, "friendly", article)
    finally:
        # Release Ollama's GPU cache before the image model loads on the same Mac.
        with contextlib.suppress(OSError):
            generate.release_text_model()

    staging = Path(tempfile.mkdtemp(prefix=".생성중-", dir=output.parent))
    try:
        print("대표 이미지 생성 · SDXL Turbo", flush=True)
        seed = generate.cover(staging / "대표이미지.png", visual["visual_prompt"], args.seed)
        review.save(staging, topic, drafts["friendly"], drafts.get("professional"), {
            "started_at_utc": stamp,
            "text_model": generate.MODEL,
            "text_backend": "cpu" if generate.CPU_ONLY else "ollama-default",
            "image_model": "stabilityai/sdxl-turbo",
            "image_dimensions": [1080, 1080],
            "image_seed": seed,
            "image_prompt": visual["visual_prompt"],
            "validation_attempts": attempts,
        })
        staging.rename(output)
    finally:
        shutil.rmtree(staging, ignore_errors=True)

    print(f"저장 완료 · {output}", flush=True)
    print(f"검토 페이지 · {(output / VIEW_PAGE).as_uri()}", flush=True)
    if notion.configured():
        try:
            print(f"Notion · {notion.publish(output)}", flush=True)
        except (OSError, RuntimeError, ValueError) as error:
            raise RuntimeError(f"로컬 저장 완료. Notion 저장은 실패했습니다. {error}") from None


def share(args):
    directory = args.directory.resolve()
    if not (directory / VIEW_PAGE).is_file():
        raise ValueError("협업도구페이지.html이 포함된 결과 폴더를 지정하세요.")

    class ReviewHandler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            self.send_file(include_body=True)

        def do_HEAD(self):
            self.send_file(include_body=False)

        def send_file(self, include_body):
            route = unquote(urlsplit(self.path).path)
            name = VIEW_PAGE if route == "/" else route.removeprefix("/")
            if name not in SHAREABLE:
                self.send_error(404)
                return
            target = directory / name
            if not target.is_file() or target.is_symlink():
                self.send_error(404)
                return
            data = target.read_bytes()
            media_type = "text/markdown; charset=utf-8" if target.suffix == ".md" else mimetypes.guess_type(name)[0]
            self.send_response(200)
            self.send_header("Content-Type", media_type or "application/octet-stream")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Security-Policy", "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'")
            self.end_headers()
            if include_body:
                self.wfile.write(data)

    with http.server.ThreadingHTTPServer((args.bind, args.port), ReviewHandler) as server:
        print(f"읽기 전용 검토 링크 · http://{args.bind}:{server.server_port}/", flush=True)
        server.serve_forever()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    trigger = commands.add_parser("run", help="주제로 새 작업 시작")
    trigger.add_argument("topic")
    trigger.add_argument("--output", type=Path, help="새 결과 폴더 경로")
    trigger.add_argument("--seed", type=int, help="이미지 시드 (0~4294967295)")
    trigger.add_argument("--compare-tones", action="store_true", help="전문적인 말투 버전도 생성")
    serve = commands.add_parser("share", help="결과를 읽기 전용 링크로 열기")
    serve.add_argument("directory", nargs="?", type=Path, default=PROJECT / "결과물")
    serve.add_argument("--bind", default="127.0.0.1")
    serve.add_argument("--port", type=int, default=8765)
    export = commands.add_parser("diagram", help="워크플로우 구조 화면을 HTML로 생성")
    export.add_argument("output", type=Path)
    publish = commands.add_parser("publish-notion", help="완료된 작업을 Notion에 저장")
    publish.add_argument("directory", type=Path)
    args = parser.parse_args()

    try:
        if args.command == "run":
            if args.seed is not None and not 0 <= args.seed < 2**32:
                parser.error("--seed는 0~4294967295 사이 정수여야 합니다.")
            run(args)
        elif args.command == "share":
            share(args)
        elif args.command == "diagram":
            args.output.write_text(review.diagram())
        else:
            print(notion.publish(args.directory.resolve()))
    except KeyboardInterrupt:
        sys.exit(130)
    except urllib.error.HTTPError as error:
        sys.exit(f"HTTP 요청 실패 ({error.code}). Ollama 모델과 서버 설정을 확인하세요.")
    except (OSError, RuntimeError, ValueError, subprocess.TimeoutExpired) as error:
        sys.exit(str(error))


if __name__ == "__main__":
    main()
