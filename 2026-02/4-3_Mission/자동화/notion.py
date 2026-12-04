"""Optional Notion destination. Publish one child page per completed run."""

import json
import os
import urllib.error
import urllib.request
import uuid

from generate import PLATFORMS
from review import LABELS, OVERVIEW, PROCESS, markdown


class NotionResponseError(RuntimeError):
    def __init__(self, resource, status, code):
        super().__init__(f"Notion {resource} 요청 실패 ({status}, {code}).")
        self.status = status


def configured():
    return bool(os.environ.get("NOTION_TOKEN") or os.environ.get("NOTION_PARENT_PAGE_ID"))


def configuration():
    token = os.environ.get("NOTION_TOKEN")
    raw_id = os.environ.get("NOTION_PARENT_PAGE_ID")
    if not token or not raw_id:
        raise ValueError("Notion 저장에는 NOTION_TOKEN과 NOTION_PARENT_PAGE_ID가 모두 필요합니다.")
    try:
        return token, str(uuid.UUID(raw_id))
    except ValueError:
        raise ValueError("NOTION_PARENT_PAGE_ID에는 URL 대신 페이지 UUID를 입력하세요.") from None


def request(token, path, data, content_type="application/json"):
    if content_type == "application/json":
        data = json.dumps(data, ensure_ascii=False).encode()
    req = urllib.request.Request(
        f"https://api.notion.com/v1/{path}", data,
        headers={
            "Content-Type": content_type,
            "Authorization": f"Bearer {token}",
            "Notion-Version": "2025-09-03",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=50) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        details = error.read()
        try:
            code = json.loads(details).get("code", "unknown")
        except ValueError:
            code = "unknown"
        raise NotionResponseError(path.split("/")[0], error.code, code) from None


def rich_text(value):
    # Stay under Notion's 2,000-character limit even for surrogate pairs.
    return [{"type": "text", "text": {"content": value[i:i+950]}} for i in range(0, len(value), 950)]


def block(kind, text):
    return {"object": "block", "type": kind, kind: {"rich_text": rich_text(text)}}


def platform_blocks(drafts, heading):
    blocks = [block("heading_2", heading)]
    for platform in PLATFORMS:
        blocks.append(block("heading_3", LABELS[platform]))
        for part in markdown(platform, drafts[platform]).split("\n\n"):
            if part.startswith(("# ", "## ")):
                blocks.append(block("paragraph", part.lstrip("# ")))
            elif part:
                blocks.append(block("paragraph", part))
    return blocks


def publish(directory):
    token, parent_id = configuration()
    receipt = directory / "notion.json"
    # Exclusive creation also prevents a second process from creating the same page.
    try:
        lock = receipt.open("x")
    except FileExistsError:
        try:
            result = json.loads(receipt.read_text())
        except ValueError:
            raise ValueError("이 실행의 Notion 저장이 진행 중이거나 결과 확인이 필요합니다.") from None
        return result["url"]

    page_requested = False
    try:
        with lock:
            data = json.loads((directory / "실행기록.json").read_text())
            image = (directory / "대표이미지.png").read_bytes()
            if len(image) > 20_000_000:
                raise ValueError("대표 이미지가 Notion의 단일 업로드 크기 한도를 초과했습니다.")
            file = request(token, "file_uploads", {"filename": "cover.png", "content_type": "image/png"})
            boundary = uuid.uuid4().hex
            multipart = (
                f'--{boundary}\r\nContent-Disposition: form-data; name="file"; filename="cover.png"\r\n'
                "Content-Type: image/png\r\n\r\n"
            ).encode() + image + f"\r\n--{boundary}--\r\n".encode()
            uploaded = request(token, f"file_uploads/{file['id']}/send", multipart, f"multipart/form-data; boundary={boundary}")
            if uploaded["status"] != "uploaded":
                raise RuntimeError("Notion 파일 업로드가 완료되지 않았습니다.")

            children = [block("heading_2", "프로젝트 개요"), block("paragraph", OVERVIEW),
                        block("heading_2", "작업 과정 요약")]
            children.extend(block("numbered_list_item", f"{title} · {detail}") for title, detail in PROCESS)
            children.append({"object": "block", "type": "image", "image": {
                "type": "file_upload", "file_upload": {"id": file["id"]},
                "caption": rich_text("대표 이미지 · SDXL Turbo"),
            }})
            children.extend(platform_blocks(data["friendly"], "플랫폼별 초안 · 친근한 말투"))
            if data["professional"]:
                children.extend(platform_blocks(data["professional"], "플랫폼별 초안 · 전문적인 말투"))
            page_requested = True
            result = request(token, "pages", {
                "parent": {"type": "page_id", "page_id": parent_id},
                "properties": {"title": {"type": "title", "title": rich_text(data["topic"])}},
                "children": children,
            })
            url = result.get("public_url") or result["url"]
            lock.write(json.dumps({"page_id": result["id"], "url": url}))
    except Exception as error:
        # A lost create response can hide a committed page. Retain the marker then.
        rejected = isinstance(error, NotionResponseError) and error.status in (400, 401, 403, 404, 429)
        if not page_requested or rejected:
            receipt.unlink()
        raise
    return url
