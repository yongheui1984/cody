"""Render a read-only review page and the downloadable Markdown drafts."""

import html
import json
from pathlib import Path

from generate import PLATFORMS, blog_length, x_weight

ROOT = Path(__file__).resolve().parent
CSS = (ROOT / "review.css").read_text()
OVERVIEW = "한 주제에서 인스타그램, 블로그, X 초안과 공용 대표 이미지를 생성하는 세미나 C 프로젝트입니다."
PROCESS = [
    ("주제 입력", "CLI에서 받은 주제를 각 생성 단계에 전달합니다."),
    ("플랫폼별 글 생성·검증", "텍스트 모델로 글을 작성하고 Python이 해시태그 수, 본문 길이, X 가중 길이를 검증합니다."),
    ("대표 이미지 생성", "영어 시각 지시문을 MLX의 SDXL Turbo로 전달합니다."),
    ("검토 페이지 저장", "플랫폼별 Markdown과 대표 이미지를 읽기 전용 페이지에 모읍니다."),
]
LABELS = {"인스타그램": "인스타그램", "블로그": "블로그", "X_트위터": "X (트위터)"}


def e(value):
    return html.escape(str(value), quote=True)


def markdown(platform, data, heading_level=1):
    if platform == "인스타그램":
        return f'{data["caption"]}\n\n{" ".join(data["hashtags"])}'
    if platform == "블로그":
        title_prefix = "#" * heading_level
        section_prefix = title_prefix + "#"
        sections = "\n\n".join(
            f'{section_prefix} {row["heading"]}\n\n{row["body"]}' for row in data["sections"]
        )
        return f'{title_prefix} {data["title"]}\n\n{data["intro"]}\n\n{sections}\n\n{data["closing"]}'
    return data["post"]


def preview_card(platform, value):
    if platform == "인스타그램":
        caption = f'<p>{e(value["caption"])}</p><p class="tags">{e(" ".join(value["hashtags"]))}</p>'
        detail = f'{len(value["caption"])}자 · 태그 {len(value["hashtags"])}개'
    elif platform == "블로그":
        sections = "".join(f'<h4>{e(row["heading"])}</h4><p>{e(row["body"])}</p>' for row in value["sections"])
        caption = (
            f'<h4>{e(value["title"])}</h4><p>{e(value["intro"])}</p>'
            f'<details><summary>본문 펼치기</summary>{sections}<p>{e(value["closing"])}</p></details>'
        )
        detail = f"본문 {blog_length(value)}자 · 소제목 {len(value['sections'])}개"
    else:
        caption = f'<p>{e(value["post"])}</p>'
        detail = f'가중 길이 {x_weight(value["post"])} / 280'
    return (
        f'<article class="platform"><div class="cardtop"><h3>{e(LABELS[platform])}</h3>'
        f'<span>{e(detail)}</span></div>{caption}'
        f'<a class="file" href="{e(platform)}.md" download>Markdown 받기 ↓</a></article>'
    )


def page(title, body):
    return f'''<!doctype html>
<html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title><style>{CSS}</style></head>
<body>{body}</body></html>
'''


def review_page(topic, primary, alternate, model):
    content = "".join(preview_card(platform, primary[platform]) for platform in PLATFORMS)
    process = "".join(f'<li><strong>{e(title)}</strong><p>{e(detail)}</p></li>' for title, detail in PROCESS)
    alt = ""
    if alternate:
        cards = "".join(preview_card(platform, alternate[platform]) for platform in PLATFORMS)
        alt = f'<section class="section"><h2>전문적인 말투 초안</h2><div class="platforms">{cards}</div></section>'
        # Alternate downloads reference their comparison document.
        for platform in PLATFORMS:
            alt = alt.replace(f'href="{platform}.md"', 'href="톤비교.md"')
    return page(f"{topic} | 콘텐츠 검토", f'''
<header class="mast"><div class="wrap"><span>세미나 C</span><span>콘텐츠 검토 · 읽기 전용</span></div></header>
<main class="wrap">
  <section class="hero">
    <div class="intro"><h1>{e(topic)}</h1>
      <h2>프로젝트 개요</h2><p>{e(OVERVIEW)}</p>
      <div class="work"><h2>작업 과정 요약</h2><ol>{process}</ol></div></div>
    <figure><img src="대표이미지.png" alt="{e(topic)} 주제로 생성한 대표 이미지">
      <figcaption>대표 이미지 · 1080 × 1080 <a href="대표이미지.png" download>PNG 받기 ↓</a></figcaption></figure>
  </section>
  <section class="section"><h2>플랫폼별 초안</h2><div class="platforms">{content}</div></section>
  {alt}
  <footer>텍스트 {e(model)} · 이미지 SDXL Turbo / MLX</footer>
</main>
''')


def save(directory, topic, primary, alternate, metadata):
    for platform in PLATFORMS:
        (directory / f"{platform}.md").write_text(markdown(platform, primary[platform]) + "\n")
    if alternate:
        comparison = ["# 말투 비교용 초안", f"주제 · {topic}", "A는 친근한 말투, B는 전문적인 말투입니다. 두 버전에 같은 대표 이미지를 적용할 수 있습니다."]
        for platform in PLATFORMS:
            comparison.extend((
                f'## {LABELS[platform]}', "### A · 친근한 말투", markdown(platform, primary[platform], 4),
                "### B · 전문적인 말투", markdown(platform, alternate[platform], 4),
            ))
        (directory / "톤비교.md").write_text("\n\n".join(comparison) + "\n")
    (directory / "협업도구페이지.html").write_text(review_page(topic, primary, alternate, metadata["text_model"]))
    (directory / "실행기록.json").write_text(json.dumps(
        {**metadata, "topic": topic, "friendly": primary, "professional": alternate},
        ensure_ascii=False, indent=2,
    ) + "\n")


def diagram():
    return page("워크플로우 구조 | 세미나 C", """
<header class="mast"><div class="wrap"><span>세미나 C</span><span>Ollama · MLX · Python</span></div></header>
<main class="wrap map">
<h1>소셜 미디어 콘텐츠 자동 생성</h1>
<p>입력된 주제 하나에서 세 채널의 초안과 공용 대표 이미지를 만듭니다.</p>
<div class="flow">
  <article class="step"><h2>주제 입력</h2><p>CLI에서 주제와 선택 옵션을 받으면 해당 작업을 시작합니다.</p><code>workflow.py run</code></article>
  <article class="step"><h2>텍스트 생성 및 검증</h2><p>같은 주제를 각 전용 프롬프트로 전달합니다.</p>
  <ul><li>인스타그램 · 캡션과 태그</li><li>블로그 · 제목과 소제목 본문</li><li>X · 가중 길이 검증</li><li>이미지 · 영어 시각 지시문</li></ul><code>generate.draft</code></article>
  <article class="step"><h2>대표 이미지 생성</h2><p>영어 시각 지시문을 SDXL Turbo에 전달해 정사각 PNG를 만듭니다.</p><code>generate.cover</code></article>
  <article class="step"><h2>결과 저장 및 열람</h2><p>글 세 편과 PNG를 작업별로 저장하고 브라우저에서 열람합니다. Notion 설정 시 하위 페이지에도 저장합니다.</p><code>review.save</code></article>
</div>
<section class="section"><h2>형식 오류가 발생하면</h2><p>실패한 글만 검증 사유와 함께 최대 두 번 다시 생성합니다. 모든 필수 결과가 생성되면 작업 폴더를 확정합니다.</p></section>
<footer>실행 진입점 · <code>python3 자동화/workflow.py run "주제"</code></footer>
</main>
""")
