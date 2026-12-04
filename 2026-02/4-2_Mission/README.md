# 세미나 B · 뉴스 요약 자동화

n8n이 매일 한국 표준시 오후 4시(16:00)에 AI·기술 뉴스 공개 RSS 피드 네 곳(The Verge AI, MIT Technology Review AI, AI타임스, ZDNet Korea)을 읽습니다. AI 키워드에 맞는 최신 기사 한 건의 중복을 확인한 뒤 Claude(구독 OAuth, Haiku)로 세 줄 이내 한국어 요약을 만들고, 제목·요약문·원문 링크·발행일시를 Notion 데이터베이스의 네 속성에 저장합니다. 보너스로 기사 논조를 긍정·부정·중립 태그(`감성`)로 분류하고, 기사 주제에 맞춰 Antigravity(`agy`, 구독 OAuth)가, 오류나 한도 초과일 때는 Codex CLI(ChatGPT 구독 OAuth)가 만든 썸네일 이미지를 페이지 커버와 `썸네일` 속성에 함께 저장합니다. 워크플로우는 n8n 기본 노드와 필드 표현식으로 구성했습니다.

| 산출물 | 파일 |
|---|---|
| 단계와 연결 구조 | [워크플로우설명.md](워크플로우설명.md) |
| 워크플로우 구조 스크린샷 | [워크플로우구조.png](워크플로우구조.png) |
| 재사용할 n8n 워크플로우 | [워크플로우내보내기.json](워크플로우내보내기.json) |
| Notion 저장 결과 캡처 | [노션DB저장결과.png](노션DB저장결과.png) |
| 미션 수행 보고서 | [세미나리포트.md](세미나리포트.md) |
| 코랩 세션 리포트 | [코랩세션리포트.md](코랩세션리포트.md) |

**사용 도구** · n8n, Docker Compose, Claude Code CLI(구독 OAuth, 요약) + Antigravity CLI `agy`(구독 OAuth, 썸네일 이미지 생성) + Codex CLI(구독 OAuth, `agy` 실패 시 썸네일 대체) + `claude-bridge.mjs`, n8n Data Tables(로컬 검증), Notion API(공유 운영 설정)

**Notion 보기 링크** · https://adorable-shrimp-e91.notion.site/42925e7b394981089c0fc66a65b801fd?v=42925e7b39498170a925000c7bb6e1f7

## 작업 과정

1. 수집 주제를 AI·기술 뉴스로 정하고, 제목·원문 링크·본문·발행일 데이터를 확인해 영문 The Verge AI·MIT Technology Review AI와 국문 AI타임스·ZDNet Korea의 RSS 피드를 선택했습니다. TechCrunch 피드는 요청을 403으로 거절해 제외했습니다. RSS를 제공하지 않는 사이트는 수집하지 않으며 크롤링하지 않습니다.
2. 스케줄과 수동 검증 트리거를 만들고, RSS 데이터를 정리해 주제 검사·발행일 정렬·한 건 선택을 연결했습니다.
3. 저장소에서 원문 링크를 먼저 확인해 중복을 건너뛰고, 새 기사만 Claude 요약 브리지에 전달했습니다.
4. 빈 요약을 실패로 처리하고, 최대 세 줄로 정리한 결과를 저장소의 네 필드에 대응시켰습니다.
5. 노션 저장 직전에 요약 호출 결과의 논조를 `감성` 태그로 넣고, 썸네일을 생성해 Notion 파일 업로드 API로 올린 뒤 페이지 커버와 `썸네일` 속성에 연결했습니다.
6. 실행 기록에 정상 저장, 중복, 기사 없음, 오류를 확인할 수 있는 경로를 구성했습니다.

## 주제 필터

[The Verge AI](https://www.theverge.com/rss/ai-artificial-intelligence/index.xml), [MIT Technology Review AI](https://www.technologyreview.com/topic/artificial-intelligence/feed), [AI타임스](https://www.aitimes.com/rss/allArticle.xml), [ZDNet Korea](https://feeds.feedburner.com/zdkorea)의 공개 피드에서 제목·분류·본문을 합쳐 대소문자 구분 없이 영문 `ai`, `artificial intelligence`, `llm`, `openai`, `anthropic`, `chatgpt`, `claude`, `gemini`, `copilot`, `machine learning`, `deep learning`, `neural network`, `generative`, `agentic`와 국문 `인공지능`, `생성형`, `챗GPT`, `챗봇`, `오픈AI`, `앤트로픽`, `거대언어모델`, `대규모언어모델`, `머신러닝`, `딥러닝`, `에이전트`, `파운데이션 모델`, `신경망`를 검사합니다. 영문 키워드는 알파벳 경계를 검사해 `ai`가 `rain` 같은 낱말의 일부에 걸리지 않습니다. 2026-12-04 17:34 KST 실행에서는 100건 중 81건이 통과했습니다(The Verge AI 10/10, MIT Technology Review AI 10/10, AI타임스 47/50, ZDNet Korea 14/30).

### 필터 기준을 이렇게 정한 이유

- **피드**: 네 곳 모두 로그인 없이 읽을 수 있는 공개 RSS이고 항목마다 제목·원문 링크·발행일·본문 발췌가 들어 있어 원문 페이지를 따로 가져올 필요가 없습니다. AI 전문 매체 세 곳에 종합 IT 매체 한 곳을 더했고, 영문과 국문을 섞어 두 언어의 키워드 검사와 한국어 요약을 모두 확인합니다.
- **키워드**: AI 분야 기사에 직접 쓰이는 낱말과 주요 모델·회사 이름을 골랐습니다. AI 전문 피드는 대부분 통과하고, 종합 IT 피드에서는 AI와 관련 없는 기사를 걸러냅니다.
- **한 건 선택**: 통과한 기사 중 발행일이 가장 최근인 한 건만 고릅니다. 하루 한 번 실행에서 요약 호출을 기사 1건으로 제한하는 미션 조건에 맞습니다. 제목, HTTP(S) 링크, 발행일시, 본문이 있는 기사만 통과합니다. 가장 최근 기사가 이미 저장돼 있으면 모델 호출 없이 실행을 종료합니다. 따라서 Notion에는 하루에 최대 한 행이 늘어납니다.

## 오류 및 비용 정책

| 상황 | 동작과 이유 |
|---|---|
| RSS 0건 또는 필터 통과 0건 | `skipped_no_match`로 정상 종료합니다. 요약과 저장 호출을 생략합니다. |
| 원문 링크 일치 | `skipped_duplicate`로 정상 종료합니다. 로컬에서는 원문 링크를, Notion에서는 원문 링크의 SHA-256을 비교합니다. |
| RSS·Notion 조회·요약 요청 실패 | 3초 간격으로 최대 2회 재시도합니다. 최초 호출을 합해 해당 노드의 시도는 최대 3회입니다. |
| 빈 요약 또는 해석할 수 없는 응답 | 실패로 기록하고 저장을 중단합니다. |
| 저장 호출 실패 | 실행에 실패를 기록합니다. 쓰기 응답이 유실됐을 때 동일한 요청을 즉시 재전송하면 중복 행이 생길 수 있어 자동 재시도 횟수를 0회로 설정했습니다. 재실행할 때는 원문 링크부터 다시 확인합니다. |
| 썸네일 생성·업로드 실패 | 요약 저장은 막지 않습니다. 브리지는 `agy`가 오류, 한도 초과, 파일 미생성으로 실패하면 Codex CLI로 한 번 더 생성합니다. 둘 다 실패하거나 업로드된 이미지가 비어 있으면 커버와 `썸네일` 속성을 붙이지 않고 행만 만듭니다. 이미지는 부가 정보라서 본문 저장보다 우선하지 않고, 빈 파일을 붙이면 Notion에서 이미지가 깨져 보이기 때문입니다. |
| 관측 | n8n의 **Executions**에서 상태와 실패 노드를 확인합니다. 별도 알림 서비스 없이 실행 로그를 사용합니다. |

## 재현

1. Docker를 실행하고, Claude Code CLI에 구독 계정(claude.ai OAuth)으로 로그인해 둡니다(`claude auth status`). 썸네일용으로 Antigravity CLI(`agy`)도 구독 계정으로 로그인해 둡니다(`agy usage`로 확인). `node claude-bridge.mjs`로 요약·썸네일 브리지를 실행합니다. 상시 실행하려면 `~/Library/Application Support/claude-bridge/`에 이 파일을 복사하고 `~/Library/LaunchAgents/com.codyssey.claude-bridge.plist`(KeepAlive)로 등록합니다. macOS가 launchd 프로세스의 `~/Documents` 접근을 막으므로 복사본을 씁니다. 브리지는 `127.0.0.1:11435`에서 요약은 `claude -p`로, 썸네일은 `agy`(샌드박스 모드, 이미지 생성 도구)로 호출합니다. `agy`는 `~/.local/bin/agy`를 기본 경로로 쓰고 다른 경로는 `AGY_PATH`로 지정합니다. 썸네일 단계는 수십 초에서 3분가량 걸립니다. `agy`는 75초, 대체 호출(`codex exec`, `CODEX_PATH`로 경로 지정, `codex login status`로 확인)은 70초에서 중단해 n8n 노드 제한 150초 안에 끝납니다. API 키 환경 변수(`ANTHROPIC_*`, `GEMINI_*`, `GOOGLE_*`)는 자식 프로세스에 넘기지 않습니다. 워크플로우의 기본 주소는 `http://host.docker.internal:11435/summarize`이고, 다른 주소는 `.env`의 `NEWS_SUMMARY_URL`에 설정합니다.
2. 이 디렉터리에서 `docker compose -p seminar-b-news up -d`를 실행하고 `http://127.0.0.1:5682`에서 n8n 소유자 계정을 설정합니다.
3. n8n **Data tables**에서 `ai_news_digest`를 생성하고 `title`, `summary`, `url`은 String으로, `published`는 Date로 추가합니다.
4. n8n 편집기에서 **Import from File**로 워크플로우 JSON을 불러옵니다. **수동 검증** 트리거로 한 번 실행한 뒤 저장 행을 확인합니다. 다음 실행에서 같은 링크가 선택되면 중복 경로로 종료하는지 확인합니다.
5. 워크플로우를 **Publish**하면 Asia/Seoul 오후 4시 스케줄이 등록됩니다. 시각은 `매일 예약 실행` 노드의 `triggerAtHour`에서 바꿉니다. 예약 실행 동안 n8n과 요약 브리지가 켜져 있어야 합니다. 운영 스케줄과 수동 검증을 겹쳐 시작하지 않습니다. [n8n Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/)

## 검증 결과

- 새 기사 저장: 2026-12-04 17:34 KST 실행(#179)에서 100건을 읽어 81건이 필터를 통과했고, AI타임스 기사 한 건이 `제목`·`요약문`(세 줄)·`원문 링크`·`발행일시`·`기사 키`·`감성`(중립)·`썸네일`과 페이지 커버까지 채워 저장됐습니다(약 184초). [Notion 저장 결과 캡처](노션DB저장결과.png)
- 중복 차단: 바로 이어 다시 실행(#180)하자 `skipped_duplicate`로 끝났고 요약 노드는 실행되지 않았습니다.
- 오류 처리: 한 피드가 403을 돌려준 실행(#177, #178)은 `공개 RSS 읽기`에서 실패로 기록됐습니다. 빈 피드는 `skipped_no_match`로 정상 종료하는 것을 확인했습니다.
- 예약 실행: 2026-12-04 16:00:12 KST에 예약 트리거가 실행(#168)되어 `success`로 끝났습니다. 이 실행은 수집 주제를 AI·기술 뉴스로 바꾸기 전의 것이며 트리거 설정은 같습니다.
- 데이터베이스에는 수집 주제를 바꾸기 전에 저장한 행도 함께 남아 있습니다.

## Notion 공유 운영 설정

1. Notion에서 데이터베이스를 만들고 `제목`(Title), `요약문`(Text), `원문 링크`(URL), `발행일시`(Date), 중복 조회용 `기사 키`(Text), `감성`(Select), `썸네일`(Files & media) 속성을 추가합니다.
2. 데이터베이스에 읽기·쓰기 권한이 있는 내부 통합을 연결합니다. **Manage data sources**에서 대상 데이터 소스 ID를 복사합니다.
3. `.env`가 없다면 `.env.example`을 복사하고 `NEWS_STORAGE_MODE=notion`, `NEWS_NOTION_DATA_SOURCE_ID`, `NEWS_NOTION_TOKEN`을 설정합니다. `docker compose -p seminar-b-news up -d --force-recreate`로 적용합니다. 제공된 Compose는 환경 변수 기반 인증을 위해 로컬 전용 포트에서 신뢰할 수 있는 워크플로우 편집자만 사용하는 구성을 가정합니다. [Notion 데이터 소스 조회](https://developers.notion.com/reference/query-a-data-source)
4. 수동 실행으로 저장 속성과 중복 종료를 확인한 뒤 Share → Publish로 보기 전용 게시를 합니다. 수신자 관점에서 보기 링크가 열리는지 확인하고 결과 화면을 캡처합니다.
