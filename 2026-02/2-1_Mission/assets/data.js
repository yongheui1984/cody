
window.DATA = {
brand:{ name:"주말결", one:"지금 쉬고 싶은 분위기를 고르면 주말 여행지 세 곳을 추천해 주는 웹 서비스.", slogan:"내 기분에 맞는 주말 여행지",
 tone:"옆에서 조용히 권하는 말투, 짧은 문장과 느긋한 목소리. 짙은 청록, 옥빛, 모래색 위에 자연광과 종이 질감을 사용한다.",
 target:"여행지를 찾는 데 긴 시간을 쓰기 어려운 국내 주말 여행자.",
 usp:"여행지 목록을 직접 훑는 부담을 줄이도록, 원하는 휴식 분위기에서 출발해 후보를 세 곳으로 좁혀 준다.",
 goal:"인지", msg:"국내 주말 여행자가 ‘기분을 고르면 여행지 세 곳을 추천하는 주말결’을 기억하게 한다." },

palette:[
 {n:"짙은 청록",h:"#10372f",u:"책상, 바다, 배경"},
 {n:"숲 청록",h:"#1f5a46",u:"로고 마크, 제목"},
 {n:"옥빛",h:"#6fd3b0",u:"선택점, 강조"},
 {n:"모래색",h:"#ecdcb8",u:"카드, 문구"},
 {n:"해 주황",h:"#c8623f",u:"로고의 해"}
],

total:9.792,
scenes:[
 {id:1,t0:0,t1:3.04,title:"검색 피로",range:"00.00-03.04초",len:"3.04초",
  msg:"주말 여행 후보가 많아 어디부터 골라야 할지 막막하다.",
  screen:"짙은 청록 책상 위 오른쪽에 흩어진 여행 사진이 천천히 움직이고 왼쪽에 빛줄기가 스친다. 왼쪽 두 줄 카피 ‘이번 주말 / 어디로 갈까’, 좌상단 작은 로고. 후반에 사진 사이에서 카드가 떠오르기 시작하며 씬 2로 이어진다.",
  copy:["이번 주말","어디로 갈까"], voice:"이번 주말, 어디로 갈까요?", voiceFile:"소재/s01_voice_v01.wav", voiceWin:[0.40,1.65], copyWin:[0,3.0],
  tools:["OpenAI Codex","OpenAI 이미지 생성","xAI Grok","Claude Code","Supertonic 3","FFmpeg"],
  why:"Codex는 짧은 질문과 자막을 다듬기 좋아 선택했다. 이미지 생성은 흩어진 사진과 종이 질감을 구성하기 좋아 골랐다. Grok은 정지 이미지에 움직임을 더해 v1의 밋밋함을 없애려고 썼다. Claude Code는 영상 생성 도구가 쓴 글자가 읽기 어려워 문구와 로고를 새로 렌더링하려고 썼다. Supertonic은 같은 목소리로 질문의 억양을 유지하려고 썼다. FFmpeg는 v3에서 이 씬의 구간을 잘라 10초 이내로 잇고 음성을 얹으려고 썼다.",
  result:"후보 사진이 오른쪽에 겹쳐 보이고 왼쪽이 어둡게 비어 제목을 얹을 수 있었다. Grok 영상에서는 사진 더미와 빛줄기가 천천히 움직였고 후반에 카드 세 장이 떠올랐다. 문구는 왼쪽에 두 줄로 또렷하게 놓였다.",
  files:["s01_image_v01.png","s01_voice_v01.wav","s00_copy_v01.txt","소재/grok-generate.mp4","광고_주말결_v4.mp4"],
  img:"assets/posters/s01_image_v01.jpg", frame:"assets/posters/v4_f1.jpg", seek:0.2},
 {id:2,t0:3.04,t1:6.29,title:"기분에 맞춘 추천",range:"03.04-06.29초",len:"3.25초",
  msg:"쉬고 싶은 분위기를 고르면 여행지 후보 세 곳으로 좁혀 준다.",
  screen:"왼쪽에 ‘기분을 고르면 / 여행지 세 곳’, 오른쪽에 바다, 숲, 마을 카드 세 장. 옥빛 점으로 해안 카드를 표시한다. 씬 3의 해안 풍경으로 바로 이어 붙인다.",
  copy:["기분을 고르면","여행지 세 곳"], voice:"기분을 고르면, 여행지 세 곳을 추천해요.", voiceFile:"소재/s02_voice_v01.wav", voiceWin:[3.64,5.76], copyWin:[3.09,6.29],
  tools:["OpenAI Codex","OpenAI 이미지 생성/편집","xAI Grok","Claude Code","Supertonic 3","FFmpeg"],
  why:"Codex는 추천 기준과 개수를 짧게 표현하기 좋아 골랐다. 이미지 편집은 카드 스타일을 유지하며 자막 여백을 확보할 수 있어 썼다. Grok은 정지 상태였던 카드 장면에 움직임을 더하려고 썼다. Supertonic은 씬 1과 같은 음색으로 추천 조건을 설명하기 위해 골랐다.",
  result:"1차는 카드가 화면 중앙을 차지했고 카메라, 컵, 꽃, 지도 등이 함께 나왔다. 2차는 카드 세 장을 오른쪽으로 모으고 소품을 제거했으며 해안 카드 아래에 점을 배치했다. 왼쪽 문구는 카드와 겹치지 않았다.",
  files:["s02_image_v01.png","s02_image_v02.png","s02_voice_v01.wav","s00_copy_v01.txt","소재/grok-generate.mp4","광고_주말결_v4.mp4"],
  img:"assets/posters/s02_image_v02.jpg", frame:"assets/posters/v4_f2.jpg", seek:3.3},
 {id:3,t0:6.29,t1:9.792,title:"해안 산책과 브랜드",range:"06.29-09.79초",len:"3.50초",
  msg:"추천받은 주말을 상상하게 하고 이름 ‘주말결’을 기억하게 한다.",
  screen:"오른쪽의 가상 해안길과 왼쪽의 청록 바다. 카메라가 천천히 움직이고 햇빛이 번진다. 왼쪽에 로고와 ‘주말결’, ‘내 기분에 맞는 주말 여행지’를 06.29초부터 영상 끝까지 표시한다.",
  copy:["주말결","내 기분에 맞는 주말 여행지"], voice:"이번 주말엔, 주말결.", voiceFile:"소재/s03_voice_v01.wav", voiceWin:[6.80,7.90], copyWin:[6.29,9.792],
  tools:["OpenAI Codex","OpenAI 이미지 생성","xAI Grok","Claude Code","LTX Video Fast (v1)","Supertonic 3","FFmpeg"],
  why:"Codex는 기억하기 쉬운 엔드카피를 다듬기 위해 골랐다. 이미지 생성은 팔레트와 영상 출발 구도를 잡기 좋아 썼다. v1에서는 LTX로 산책길에 움직임을 더했고, v3에서는 세 컷의 움직임을 같은 도구로 맞추려고 Grok을 썼다. Claude Code는 브랜드명과 슬로건을 정확한 글자로 렌더링하고 로고를 만들려고 썼다. Supertonic은 같은 음색으로 브랜드명을 들려주려고 썼다.",
  result:"LTX는 해안과 산책로를 유지한 채 화면이 조금씩 움직이는 896×512, 5.10초 클립을 냈다(v1). Grok 영상은 같은 해안 구도를 유지한 채 카메라가 조금씩 움직이고 햇빛이 번졌으며 1280×720으로 받았다. 왼쪽 로고와 슬로건은 영상 끝까지 선명하게 유지됐다.",
  files:["s03_image_v01.png","s03_motion_v01.mp4","s03_voice_v01.wav","s00_copy_v01.txt","소재/grok-generate.mp4","광고_주말결_v4.mp4"],
  img:"assets/posters/s03_image_v01.jpg", frame:"assets/posters/v4_f3.jpg", seek:6.4}
],

videos:[
 {id:"v1",group:"land",file:"광고_주말결v1.mp4",poster:"assets/posters/v1.jpg",ratio:"16:9",w:1920,h:1080,dur:10.000,fps:30,size:"3.84 MiB",audio:"AAC 있음",
  title:"v1 정지 이미지와 LTX 한 컷",how:"씬 1, 2는 정지 이미지, 씬 3만 LTX 이미지→영상. FFmpeg로 자막과 Supertonic 음성을 얹음.",
  review:"움직임이 씬 3에만 있어 화면이 밋밋했다.", verdict:"규격 충족, 움직임 부족", ok:true},
 {id:"v2",group:"land",file:"광고_주말결v2.mp4",poster:"assets/posters/v2.jpg",ratio:"16:9",w:1280,h:720,dur:15.042,fps:24,size:"16.11 MiB",audio:"AAC 있음",
  title:"v2 Grok 세 컷과 Grok 문구",how:"세 컷 모두 Grok 이미지→영상. 화면 문구도 Grok이 영상 안에 렌더링.",
  review:"세 컷의 영상은 좋았으나 문구가 작고 사진과 겹치며 컷마다 위치와 크기가 달라 읽기 어려웠다.", verdict:"10초 초과, 문구 가독성 문제", ok:false},
 {id:"v3",group:"land",file:"광고_주말결_v3.mp4",poster:"assets/posters/v3.jpg",ratio:"16:9",w:1280,h:720,dur:15.042,fps:24,size:"13.55 MiB",audio:"오디오 트랙 없음",
  title:"v3 문구 없는 Grok 영상과 새 문구",how:"Grok으로 v2에서 문구를 지운 영상만 다시 생성(소재/grok-generate.mp4). 문구와 로고는 Claude Code로 새로 렌더링.",
  review:"영상과 문구 렌더링은 안정적이었으나 15.042초라 10초 이내 규정을 넘고 오디오 트랙이 없어 최종본이 될 수 없었다.", verdict:"10초 초과, 오디오 없음", ok:false},
 {id:"v4",group:"land",file:"광고_주말결_v4.mp4",poster:"assets/posters/v4.jpg",ratio:"16:9",w:1280,h:720,dur:9.792,fps:24,size:"6.87 MiB",audio:"AAC 있음",final:true,
  title:"v4 최종본",how:"v3 영상에서 각 씬의 문구가 온전히 보이는 세 구간을 잘라 이어 붙이고 Supertonic 음성 세 개를 얹음.",
  review:"10초 이내, AI 생성 영상과 음성, 마지막 3.50초의 브랜드 노출을 모두 충족해 최종본으로 정했다.", verdict:"최종 제출본", ok:true},
 {id:"v1v",group:"port",file:"보너스/주말결v1_세로형_9x16.mp4",poster:"assets/posters/v1_9x16.jpg",ratio:"9:16",w:1080,h:1920,dur:10.000,fps:30,size:"1.46 MiB",audio:"AAC 있음",
  title:"v1 세로형",how:"v1의 16:9 완성본을 가운데만 9:16으로 잘라 보니 왼쪽 카피와 씬 2 오른쪽 마을 카드가 잘렸다. 영상을 가로 폭에 맞추고 청록색 여백을 더해 카드 세 장과 해안길을 유지했다.",
  review:"자막은 화면 위쪽 여백으로 이동했고 음성은 동일하다.", verdict:"보너스 세로형", ok:true},
 {id:"v3v",group:"port",file:"보너스/주말결v3_세로형_9x16_.mp4",poster:"assets/posters/v3_9x16.jpg",ratio:"9:16",w:1080,h:1920,dur:15.042,fps:24,size:"7.41 MiB",audio:"오디오 트랙 없음",
  title:"v3 세로형",how:"문구가 영상에 들어 있어 자막을 옮길 수 없으므로 영상 전체를 가로 폭에 맞추고 위아래를 청록색 여백으로 채워 모두 유지했다.",
  review:"가운데만 9:16으로 자르면 왼쪽 문구와 로고, 씬 2 오른쪽 카드가 잘린다.", verdict:"보너스 세로형", ok:true},
 {id:"v4v",group:"port",file:"보너스/주말결v4_세로형_9x16.mp4",poster:"assets/posters/v4_9x16.jpg",ratio:"9:16",w:1080,h:1920,dur:9.792,fps:24,size:"4.11 MiB",audio:"AAC 있음",
  title:"v4 세로형",how:"최종본 v4의 세로 버전. 영상 전체를 가로 폭에 맞추고 위아래를 청록색 여백으로 채워 1080×1920으로 내보냈다. 음성은 v4와 같다.",
  review:"문구가 영상에 들어 있어 자막을 옮길 수 없으므로 여백을 덧대는 방식을 택했다.", verdict:"보너스 세로형 최종", ok:true}
],

tools:[
 {k:"text",cat:"텍스트 생성",name:"OpenAI Codex",use:"서비스 소개, 씬별 화면 문구와 내레이션 문안",note:"목표 메시지와 한글 카피를 빠르게 짧게 다듬을 수 있다. 음성으로 읽었을 때 씬 안에 들어가는지는 별도로 검토했다.",
  terms:"OpenAI 이용약관은 적용 법률이 허용하는 범위에서 결과물 권리를 이용자에게 부여한다. 약관과 정책, 제3자 권리를 준수하는 범위에서 광고에 사용할 수 있다."},
 {k:"image",cat:"이미지 생성",name:"OpenAI 내장 이미지 생성",use:"씬별 시작 이미지 4건, 씬 2는 편집으로 2차 이미지",note:"종이의 질감과 통일된 청록 계열을 만들기 좋았다. 처음에는 배경을 꾸미는 소품까지 생성했으므로 자막 여백과 제거 대상은 다시 지정했다.",
  terms:"기존 세션의 내장 도구로 4건을 생성했고 추가 과금은 요청하지 않았다."},
 {k:"video",cat:"영상 생성",name:"xAI Grok 이미지→영상",use:"세 씬 이미지를 움직이는 컷으로 변환 (v2, v3)",note:"세 씬의 이미지를 모두 Grok으로 바꿔 세 컷 모두에 움직임을 넣었다. 문구까지 렌더링하게 하면 글자가 작고 겹쳐 읽기 어려워 영상만 다시 생성했다.",
  terms:"xAI 소비자 이용약관은 적용 법률이 허용하는 범위에서 결과물의 소유권을 이용자에게 둔다. 경쟁 모델 개발에 결과물을 쓰는 것 등은 금지된다."},
 {k:"video",cat:"영상 생성",name:"Lightricks LTX Video Fast",use:"v1의 씬 3 해안 산책로 클립 (896×512, 5.10초)",note:"정지 이미지는 카피 배치에, LTX는 시간에 따른 움직임에 적합했다. Hugging Face ZeroGPU 공개 데모의 비로그인 무료 구간에서 한 번 요청했고 대기를 거쳐 완료됐다.",
  terms:"0.X 오픈 웨이트 라이선스는 금지 용도를 제외한 사용을 허용하며 결과물 권리를 주장하지 않는다."},
 {k:"audio",cat:"오디오 생성",name:"Supertone Supertonic 3",use:"한국어 F2 음성으로 내레이션 세 문장",note:"같은 F2 프리셋으로 세 문장을 합성해 음색을 일정하게 유지했다. 데모의 속도는 기본값이므로 컷에 맞게 앞뒤 여백을 조정했다.",
  terms:"OpenRAIL-M §6은 라이선서가 출력에 권리를 주장하지 않는다고 명시한다. 금지 용도와 라이선스 조항을 준수하는 조건으로 사용한다."},
 {k:"edit",cat:"편집과 렌더링",name:"Claude Code",use:"화면 문구와 로고 렌더링",note:"Grok이 만든 문구 없는 영상 위에 화면 문구를 새로 렌더링하고 로고를 만들었다. 문구는 씬마다 페이드 인, 아웃으로 나타난다.",
  terms:"Anthropic 소비자 이용약관은 약관을 준수하는 조건으로 결과물에 대한 권리를 이용자에게 양도한다."},
 {k:"edit",cat:"편집과 렌더링",name:"FFmpeg",use:"컷 편집, 자막, 음성 레벨, 크기와 비율",note:"로컬에서 가입, 워터마크, 무료 출력 해상도 제한 없이 사용했다. 새 소재는 만들지 않았고 컷 길이, 화면 크기와 비율, 음량만 조정했다.",
  terms:"로컬 도구라 사용 조건의 제한이 없다."}
],

prompts:[
 {cat:"텍스트",scene:"공통",tool:"OpenAI Codex",title:"공통 미션 지시",text:"서비스 이름과 한 줄 소개, 톤앤매너를 정한 뒤 장면별 스토리보드를 기획합니다. 이를 바탕으로 텍스트, 이미지, 영상, 오디오를 생성하고 하나의 영상으로 통합합니다. 짧은 시간 안에 핵심을 전달할 수 있도록 무엇을 보여주고 무엇을 덜어낼지 판단하고, 그 이유도 기록합니다.",note:"씬 2와 씬 3은 이 지시를 그대로 적용해 자막과 내레이션, 엔드카피를 구성했다."},
 {cat:"이미지",scene:"씬 1",tool:"OpenAI 이미지 생성",title:"흩어진 여행 사진",text:"Create one landscape cinematic editorial travel photograph, an overhead view of many small unbranded overlapping paper travel snapshots scattered on a matte deep forest teal desk, with each picture depicting a different fictional Korean coastal getaway in muted sand and jade colors. The cards are the subject, concentrated in the center and right with soft natural morning shadows, as if a traveler is overwhelmed by choices. Keep the left third of the frame mostly clean deep teal for a title added later. Wide horizontal composition suitable for a 16:9 crop. Photorealistic tactile paper, subtle grain, calm premium travel advertising. No hands, no people, no text, no letters, no numerals, no logos, no watermark.",note:"왼쪽 3분의 1을 비워 제목 자리를 확보했다."},
 {cat:"이미지",scene:"씬 2 수정 전",tool:"OpenAI 이미지 생성",title:"카드 세 장 (1차)",text:"Create one wide 16:9 photorealistic editorial advertising image for a weekend destination recommendation service. On a dark matte forest-teal desktop, lay out three tactile cream travel cards in a row, with photographs of a fictional Korean coastline, a pine forest walk, and a hillside village. Include a simple small jade circular cue near the cards, suggesting selection. Use muted teal and warm sand, soft morning light and gentle shadows, overhead camera. No humans, no text, no letters, no logos, no watermark.",note:"결과: 카드가 화면 중앙을 차지했고 카메라, 컵, 꽃, 지도 등 소품이 왼쪽 자막 자리까지 들어왔다."},
 {cat:"이미지",scene:"씬 2 수정 후",tool:"OpenAI 이미지 편집",title:"카드 세 장 (2차, 참조 입력 s02_image_v01.png)",text:"Revise the attached 16:9 travel card image. Preserve its overhead photograph, muted forest-teal desk, soft daylight, three tactile pale-sand photo cards and their left-to-right order (Korean coastal walk, pine forest walk, hillside village). Move the three cards together into the right 65 percent of the image and make them equal in height with clean regular spacing. Keep the left 33 percent entirely empty and dark matte forest teal for separately typeset Korean copy. Remove all desk props including camera, mug, flowers, books, map and textiles. Place the single small jade selection marker directly beneath the coast card. No people, words, letters, logos, watermarks, or other objects.",note:"수정 이유: 자막이 이미지와 겹치지 않도록 왼쪽 33%의 여백을 지정했다. 소품 목록을 지정해 삭제하고 점의 위치를 명시해 마지막 해안 장면과의 연결을 만들었다."},
 {cat:"이미지",scene:"씬 3",tool:"OpenAI 이미지 생성",title:"해안 산책로 시작 프레임",text:"Create one wide landscape cinematic travel advertisement photograph. An inviting fictional Korean coastal walking path winds through low grasses toward a quiet cove, calm teal sea, distant rocky headland and soft warm sunlit sand, clean premium editorial photography with natural atmospheric perspective. The visual focal point is on the right third, the left half is a quiet stretch of dark forest teal water and soft headland shadows suitable for a white headline to be overlaid later. In a wide 16:9 crop keep the horizon and headland visible. Desaturated jade, forest teal and warm sand palette, a clear early morning. No people, buildings, signage, text, logos, or watermarks.",note:"영상의 출발 구도와 팔레트를 고정했다."},
 {cat:"영상",scene:"씬 1-3",tool:"xAI Grok",title:"이미지→영상 요청 요지",text:"입력 이미지 s01_image_v01.png, s02_image_v02.png, s03_image_v01.png를 시작 프레임으로 이미지→영상 변환. v2는 화면 문구(s00_copy_v01.txt)를 영상 안에 렌더링하도록, v3는 문구를 모두 제거하고 영상만 생성하도록 요청.",note:"문구 렌더링을 편집 단계로 옮긴 것이 v2에서 v3로 바뀐 핵심이다."},
 {cat:"영상",scene:"씬 3 (v1)",tool:"LTX Video Fast",title:"해안길 카메라 이동",text:"A locked-horizon cinematic shot of a quiet Korean coastal footpath in early morning, based on the first frame. The camera drifts forward very slowly along the curve of the path. Tall grasses move softly in the breeze and small ripples reach the shoreline. Preserve the original composition, dark teal sea on the left, and warm golden grasses and footpath on the right. Stable exposure and understated motion throughout. No people, signage, text, or logos.",note:"네거티브: jittery camera, warped horizon, flicker, fast movement, crowds, signs, text, logos, oversaturated color. 설정: 896×512, 5초, 시드 38, 랜덤 시드 끔, 가이던스 1, 텍스처 개선 켬."},
 {cat:"오디오",scene:"씬 1",tool:"Supertonic 3",title:"질문",text:"이번 주말, 어디로 갈까요?",note:"설정: Korean(ko), 음성 F2, 공개 데모의 기본 합성 설정. v1에서 생성해 v4에 재사용."},
 {cat:"오디오",scene:"씬 2",tool:"Supertonic 3",title:"추천",text:"기분을 고르면, 여행지 세 곳을 추천해요.",note:"설정은 씬 1과 같다. 같은 음색으로 추천 조건을 설명한다."},
 {cat:"오디오",scene:"씬 3",tool:"Supertonic 3",title:"브랜드",text:"이번 주말엔, 주말결.",note:"설정은 씬 1과 같다. 브랜드명을 같은 목소리로 들려준다."},
 {cat:"편집",scene:"씬 1-3",tool:"Claude Code",title:"문구와 로고 렌더링 요청 요지",text:"Grok이 만든 문구 없는 영상 위에 s00_copy_v01.txt의 화면 문구(씬 1 ‘이번 주말 / 어디로 갈까’, 씬 2 ‘기분을 고르면 / 여행지 세 곳’, 씬 3 ‘주말결 / 내 기분에 맞는 주말 여행지’)를 렌더링하고, 서비스 로고를 만들어 씬 1, 2는 좌상단에 작게, 씬 3은 ‘주말결’ 앞에 크게 배치.",note:"글자 모양, 크기, 위치, 등장 시점을 정할 수 있는 편집 단계에서 같은 서체와 위치로 렌더링했다."}
],

log:[
 {v:"기획",t:"서비스 정체성 정의",b:"주말 여행자의 선택 피로를 중심으로 이름, 한 줄 소개, 차별점과 청록, 모래색의 톤을 정했다."},
 {v:"기획",t:"사용 조건 확인",b:"내장 이미지 도구의 접근 여부, LTX 공개 데모의 무료 구간과 대기 우선순위, 생성 도구별 라이선스를 확인했다."},
 {v:"v1",t:"3씬 시간 배분",b:"질문 2.5초, 추천 방식 3.5초, 브랜드 4초로 가치 전달 흐름을 짰다."},
 {v:"v1",t:"문안 작성",b:"씬마다 질문, 조건과 추천 수, 브랜드가 들리도록 Codex에서 내레이션과 화면 문구를 작성했다."},
 {v:"v1",t:"씬 1 이미지 생성",b:"흩어진 사진을 화면 오른쪽에 집중시키고 질문 자막을 위한 청록색 공간을 확보했다."},
 {v:"v1",t:"씬 3 시작 이미지 생성",b:"왼쪽 물과 오른쪽 산책길이 보이는 가상의 해안 풍경을 제작했다."},
 {v:"v1",t:"씬 2 이미지 1차 생성",b:"카드 세 장을 생성한 뒤 중앙 배치와 주변 소품이 자막 영역을 침범하는 것을 확인했다.",fix:true},
 {v:"v1",t:"씬 2 이미지 재생성",b:"카드 순서를 유지하면서 오른쪽으로 옮기고 소품을 제거해 왼쪽 자막 공간을 확보했다.",fix:true},
 {v:"v1",t:"씬 3 영상 생성",b:"해안 이미지를 시작 프레임으로 사용해 LTX의 이미지→영상 대기열에서 클립을 받았다."},
 {v:"v1",t:"음성 생성",b:"Supertonic 3 공개 CPU 데모에서 한국어 F2 프리셋으로 씬별 문장 3개를 WAV로 생성했다."},
 {v:"v1",t:"영상 통합",b:"두 이미지와 해안 클립을 세 구간으로 연결하고 16:9로 맞췄으며, 씬별 자막과 한국어 음성을 배치했다."},
 {v:"v1",t:"세로형 재편집",b:"같은 씬과 음성을 유지하고 영상 폭을 1080픽셀로 맞춘 뒤, 9:16 여백과 자막 위치를 조정했다."},
 {v:"v1",t:"출력 및 검수",b:"MP4를 10.000초로 내보냈다. 스트림 규격과 마지막 4초의 브랜드 노출을 확인하고 3.84 MiB로 기록했다."},
 {v:"v1",t:"v1 검수",b:"씬 1, 2는 정지 이미지이고 씬 3만 움직여 화면이 밋밋하다고 판단해 세 컷 모두 영상으로 바꾸기로 했다.",fix:true},
 {v:"v2",t:"씬 1-3 이미지→영상 생성",b:"세 씬의 이미지를 각각 Grok 이미지→영상으로 변환해 세 컷 모두에 움직임을 넣었다."},
 {v:"v2",t:"문구 렌더링 요청",b:"Grok에 s00_copy_v01.txt의 화면 문구를 영상 안에 렌더링하게 해 광고_주말결v2.mp4를 저장했다."},
 {v:"v2",t:"v2 검수",b:"영상은 좋았으나 문구가 작고 사진과 겹치며 컷마다 위치가 달라 문구 렌더링만 다시 하기로 했다.",fix:true},
 {v:"v3",t:"문구 없는 영상 재생성",b:"v2에서 문구를 모두 제거하고 영상만 만들게 해 소재/grok-generate.mp4로 보관했다."},
 {v:"v3",t:"문구 렌더링",b:"문구 없는 영상 위에 씬별 화면 문구를 새로 렌더링했다. 씬 1은 00.25-03.25초, 씬 2는 05.25-09.00초, 씬 3은 10.00초부터 끝까지 페이드 인, 아웃으로 배치했다."},
 {v:"v3",t:"로고 제작",b:"능선과 물결, 해를 단순화한 마크와 ‘주말결’ 워드마크를 만들어 씬 1, 2 좌상단에는 작게, 씬 3에는 슬로건과 함께 크게 넣었다."},
 {v:"v3",t:"세로형 재편집",b:"문구와 로고가 영상에 들어 있어 자막을 옮길 수 없으므로, 영상 전체를 가로 폭 1080픽셀에 맞추고 위아래를 청록색 여백으로 채워 1080×1920으로 내보냈다."},
 {v:"v3",t:"출력 및 검수",b:"광고_주말결_v3.mp4로 내보냈다. 15.042초, 1280×720, 24 fps, H.264, 13.55 MiB를 확인하고 10.00초부터 끝까지 로고와 브랜드명, 슬로건이 보이는 것을 확인했다."},
 {v:"v3",t:"v3 검수",b:"15.042초라 5-10초 규정을 넘고 오디오 트랙이 없어 AI 청각 요소가 빠진 것을 확인했다. 새로 생성하지 않고 편집으로 고치기로 했다.",fix:true},
 {v:"v4",t:"10초 이내 구간 선정",b:"v3에서 문구가 온전히 보이는 세 구간(00.25-03.30초, 05.20-08.45초, 10.00-13.50초)을 골라 씬 길이를 3.04초, 3.25초, 3.50초로 정했다."},
 {v:"v4",t:"컷 편집과 음성 배치",b:"FFmpeg로 세 구간을 이어 붙이고 v1에서 생성한 Supertonic 음성을 00.00초, 03.04초, 06.39초에 놓은 뒤 음량을 맞췄다."},
 {v:"v4",t:"출력 및 검수",b:"광고_주말결_v4.mp4로 내보냈다. 9.792초, 1280×720, 24 fps, H.264 + AAC, 6.87 MiB를 확인하고 06.29초부터 끝까지 로고와 브랜드명, 슬로건이 보이며 음성이 들어 있는 것을 확인해 최종본으로 정했다."},
 {v:"v4",t:"세로형 재편집",b:"v4 영상 전체를 가로 폭 1080픽셀에 맞추고 위아래를 청록색 여백으로 채워 1080×1920으로 내보냈다. 음성은 그대로 두었다."},
 {v:"v4",t:"스토리보드 갱신",b:"최종본을 v4로 바꿔 파일 정보, 스토리라인 시간, 씬별 길이와 내레이션 위치, 버전 비교, 도구 목록, 작업 기록과 보너스 세로형 항목을 다시 정리했다."}
],

reqs:[
 {g:"서비스 정체성과 기획",t:"이름, 한 줄 소개, 톤앤매너를 [서비스 정체성] 블록으로 문서 맨 앞에 적었다. 대상 고객, 차별점, 인지 목표와 핵심 메시지도 함께 적었다.",p:1},
 {g:"스토리보드 문서화",t:"씬 3개 모두 10개 필드를 채웠고 스토리라인은 가치 전달 구조로 구성했다. 입력 UI, 이동 시간, 가격, 예약 단계를 덜어낸 기준도 적었다.",p:"1, 4-6"},
 {g:"멀티모달 생성 도구",t:"텍스트(Codex), 이미지(OpenAI), 영상(Grok, LTX), 오디오(Supertonic)를 각각 사용하고 씬마다 선정 이유를 적었다.",p:"4-6, 8-9"},
 {g:"프롬프트 기록과 수정",t:"씬 2 이미지의 수정 전후 프롬프트와 이유를 기록했다. 이미지, 영상, 오디오 카테고리로 프롬프트 3건 이상을 표시했다.",p:"5, 7"},
 {g:"영상 통합과 규격",t:"9.792초, 1280×720, AI 생성 영상과 음성, 마지막 3.50초의 로고와 슬로건. 파일명, 길이, 해상도를 문서에 적었다.",p:"1, 9"},
 {g:"도구 목록과 작업 기록",t:"도구별 이용 조건과 파일명 규칙을 적었고 작업 기록 28건을 한 건씩 나눠 남겼다.",p:"8-9, 11"},
 {g:"제약 사항",t:"실존 인물, 상표, 촬영물, 유료 스톡을 쓰지 않았다. 화면 속 풍경과 카드 사진은 생성한 가상의 장소다.",p:12}
],

checks:[
 {q:"기획, 생성, 편집/통합 순서",a:"기획(이름, 소개, 톤, 목표, 씬 3개의 시간 배분), 문안, 씬별 이미지, 이미지→영상, 음성, 편집과 통합, 규격 검수 순서다. 이미지를 먼저 만들어 구도와 자막 여백을 고정한 뒤 움직임을 더했다.",p:10},
 {q:"크레딧과 대기열을 고려한 설계",a:"무료 사용 구간과 대기열을 먼저 확인해 씬을 3개로 제한했다. 이미지는 내장 도구 4건, LTX는 씬 3만 1회, 음성은 3문장만 생성했다. 영상 크레딧이 부족해지면 영상 생성을 한 컷으로 줄이고 나머지는 정지 이미지를 컷 편집으로 잇는다.",p:10},
 {q:"에셋 규격 표준화",a:"모든 이미지 프롬프트에 16:9, 청록, 옥빛, 모래 팔레트, 문구 없음, 문구용 왼쪽 여백을 공통으로 넣었다. 영상은 1280×720, 24 fps로 유지했고 LTX 클립(896×512)은 16:9로 크롭했다.",p:10},
 {q:"톤앤매너의 근거",a:"한 줄 소개가 ‘지금 쉬고 싶은 분위기를 고르면’이므로 말투를 조용한 권유형으로, 색을 짙은 청록과 모래색으로, 카메라 움직임을 느리게 정했다. 쉬고 싶은 사람에게 서두르는 화면이나 큰 소리는 맞지 않는다고 판단했다.",p:10},
 {q:"목표와 핵심 메시지의 씬 반영",a:"인지 목표라서 입력 UI, 가격, 예약은 빼고 씬마다 메시지를 하나로 했다. 씬 1은 후보가 많아 막막함, 씬 2는 기분을 고르면 세 곳, 씬 3은 이름 ‘주말결’이다.",p:10},
 {q:"텍스트→이미지와 이미지→영상",a:"텍스트→이미지는 구도, 여백, 팔레트를 정하는 데, 이미지→영상은 확정한 첫 프레임을 유지한 채 움직임만 더하는 데 썼다. 글만으로 영상을 만들면 문구 자리와 카드 순서를 통제하기 어려워 이미지를 먼저 확정했다.",p:10},
 {q:"도구 선택 우선순위",a:"제어를 가장 먼저 봤다(자막 여백, 카드 순서). 비용은 무료 구간과 추가 과금이 없는 범위로 제한했다. 품질은 v1 검수에서 움직임 부족이 드러나자 Grok 이미지→영상으로 올렸다.",p:10},
 {q:"스타일 일관성 제어",a:"수정본 이미지는 1차 이미지를 참조 입력으로 넣어 카드 스타일과 순서를 유지했다. 세 컷 영상은 같은 도구(Grok)로 통일했고, 문구와 로고는 편집 단계에서 같은 서체와 위치로 렌더링했다.",p:10},
 {q:"통합 시 불일치 보정",a:"도구별 해상도는 16:9로 맞추고 팔레트는 프롬프트에서 통일했다. 영상 도구가 쓴 한글의 크기와 위치가 컷마다 달랐던 문제(v2)는 문구를 편집 단계로 옮겨 해결했다(v3).",p:10},
 {q:"이름과 소개가 드러나는 곳",a:"서비스 이름은 씬 3(06.29-09.79초)의 로고, 문구와 내레이션 “이번 주말엔, 주말결.”에서 드러난다. 한 줄 소개의 핵심은 씬 2의 문구와 내레이션에 있다. 톤은 색과 내레이션에 적용했고 배경음악은 쓰지 않았다.",p:10},
 {q:"실제로 만들 때 가장 어려운 점",a:"광고가 약속한 ‘기분에 맞는 세 곳’의 근거다. 기분별로 여행지를 고르려면 장소마다 분위기 정보가 필요하고, 광고의 가상 풍경은 실제 장소 데이터와 사진으로 바꿔야 한다.",p:10}
],

bonus:[
 {n:"인물이 말하는 장면과 입모양 맞춤",st:"진행하지 않음",ok:false,t:"인물이 등장하지 않는 광고라 이 과제는 수행하지 않았다."},
 {n:"같은 씬을 다른 도구로 다시 만들기",st:"별도 기록 없음",ok:false,t:"씬 3은 v1의 LTX에서 v3의 Grok으로 도구가 바뀌었지만, 같은 프롬프트로 비교한 기록은 아니어서 과제로 세지 않았다."},
 {n:"화면 비율 버전 2개 이상",st:"수행",ok:true,t:"v1, v3, v4의 9:16 세로형 3종을 만들고 잘려 나가는 요소를 기록했다."},
 {n:"Google Apps Script로 생성 API 호출",st:"수행",ok:true,t:"OpenAI Responses API에 인증 없이 요청해 HTTP 401 응답을 받고 요청과 응답을 기록했다."}
],

gas:{
 code:"function testWithoutApiKey() {\n  const url = 'https://api.openai.com/v1/responses';\n  const payload = {\n    model: 'gpt-4.1-mini',\n    input: '주말 여행지 추천 서비스 주말결을 소개하는 짧은 광고 문구를 한 문장으로 작성해 주세요.'\n  };\n\n  const response = UrlFetchApp.fetch(url, {\n    method: 'post',\n    contentType: 'application/json',\n    payload: JSON.stringify(payload),\n    muteHttpExceptions: true\n  });\n\n  console.log('HTTP 상태: ' + response.getResponseCode());\n  console.log('응답 본문: ' + response.getContentText());\n}",
 log:[["9:32:34 PM","Notice","Execution started"],["9:32:34 PM","Info","HTTP 상태: 401"],["9:32:34 PM","Info","응답 본문: {"],["","","  \"error\": {"],["","","    \"code\": null,"],["","","    \"message\": \"Missing bearer or basic authentication in header\","],["","","    \"param\": null,"],["","","    \"type\": \"invalid_request_error\""],["","","  }"],["","","}"]]
},

sbPages:[
 {n:1,t:"서비스 정체성"},{n:2,t:"제작 버전 변천"},{n:3,t:"화면 비교와 수정 전후"},{n:4,t:"씬 1"},{n:5,t:"씬 2"},{n:6,t:"씬 3"},
 {n:7,t:"추천 카드 수정 결과"},{n:8,t:"도구와 소재 관리"},{n:9,t:"편집과 파일명 규칙"},{n:10,t:"설계 기준"},{n:11,t:"작업 기록"},{n:12,t:"제작 범위와 보너스"}
],
sbToc:[["서비스 정체성",1],["제작 버전",2],["씬 1",4],["씬 2",5],["씬 3",6],["도구",8],["설계 기준",10],["작업 기록",11],["보너스",12]]
};
