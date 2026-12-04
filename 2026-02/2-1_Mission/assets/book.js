
(function(){
const D=window.DATA, U=window.__ui, $=U.$, $$=U.$$, enc=U.enc;
const ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const rows=a=>a.map(r=>'<div class="row"><b>'+r[0]+'</b><span>'+r[1]+'</span></div>').join('');
const tags=(a,c)=>'<div class="tags">'+a.map(x=>'<span class="tg '+(c||'')+'">'+x+'</span>').join('')+'</div>';
const foot=(t,n)=>'<div class="foot"><span>'+t+'</span><span>'+n+'</span></div>';
const P=(cls,inner,t,n)=>'<div class="pi '+cls+'">'+inner+(t?foot(t,n):'')+'</div>';
const H=(t,s)=>'<h2>'+t+(s?'<small>'+s+'</small>':'')+'</h2>';
const img=(s,c)=>'<img class="pimg '+(c||'')+'" src="'+s+'" alt="">';
const F='assets/posters/';
const endPage=(t)=>'<div class="pi end"><img src="assets/logo.png" alt=""><b>주말결</b><p>'+t+'</p></div>';

/* ---------- 미션 내용 ---------- */
const MT='미션 내용';
const mission=[
 '<div class="pi cover"><div class="cimg"><img src="'+F+'s01_image_v01.jpg" alt=""></div><h2><small>Codyssey 2-1 Mission</small>AI로 글·그림·영상 만들어<br>나만의 광고 만들기</h2><p>10초 광고를 만드는 생성 도구 실습<br>문제 기술서</p></div>',
 P('',H('1. 미션 소개')+'<p>새로운 서비스를 알릴 때는 어떤 서비스인지, 왜 써 볼 만한지를 짧은 시간 안에 전달해야 합니다. 각각의 결과물이 좋아도 메시지와 분위기가 어우러지지 않으면 하나의 광고로 전달되기 어렵습니다.</p><p>이번 미션에서는 다음 단계에서 만들 서비스를 구상하고, 그 서비스를 소개하는 10초 광고를 생성 도구로 제작합니다. 서비스 이름, 한 줄 소개, 톤앤매너를 정한 뒤 장면별 스토리보드를 기획하고 텍스트, 이미지, 영상, 오디오를 생성해 하나의 영상으로 통합합니다.</p><h3>이 미션에서 다루는 것</h3>'+tags(['서비스 정체성 정의','장면별 스토리보드 기획','생성 도구 비교','프롬프트 작성과 수정 기록','해상도, 비율, 톤 통합','마무리 장면 구성','작업 단위 기록'])+'<div class="box"><p>여기서 정한 서비스 이름, 톤앤매너, 프롬프트와 작업 기록은 다음 단계에서 서비스를 구현할 때 이어서 활용합니다.</p></div>',MT,'1'),
 P('',H('3. 과제 목표')+'<p class="mut">이 과제를 마친 후 학습자가 스스로 설명할 수 있어야 하는 것</p>'+ul(['텍스트, 이미지, 비디오, 오디오 생성 도구의 <b>강점과 약점</b>을 구분할 수 있다.','기획 의도에 맞는 결과를 얻기 위해 <b>프롬프트를 어떻게 설계하고 고쳤는지</b> 설명할 수 있다.','같은 요구를 여러 도구로 시도한 결과를 비교하고 <b>도구를 선택한 이유</b>를 설명할 수 있다.','미디어를 해상도, 비율, 톤앤매너 관점에서 정리해 <b>하나의 영상으로 통합한 기준</b>을 설명할 수 있다.','정한 이름, 한 줄 소개, 톤앤매너가 <b>광고에 어떻게 반영되었는지</b> 설명할 수 있다.']),MT,'2'),
 P('',H('최종 결과물 1','스토리보드 기획 문서')+'<p>브랜드 아이덴티티, 캠페인 목표, 씬 구성, 사용 도구, 입력 프롬프트를 한 문서에 정리한 PDF 한 건.</p>'+ul(['모든 씬의 <b>10개 필드</b>: 번호, 길이, 목표 메시지, 화면 구성, 내레이션, 사용 도구, 사용 목적, 입력 프롬프트 원문, 출력 결과 요약, 생성 결과 파일명','스토리라인이 기승전결인지 가치 전달인지 표기','의도와 다른 씬의 수정 전후 프롬프트, 수정 후 결과, 변경 이유','카테고리를 표시한 프롬프트 3건 이상','텍스트, 이미지, 영상, 오디오 도구를 각각 1종 이상 담은 도구 목록','파일명 규칙 설명, 완성 영상의 파일명, 길이, 해상도','작업 하나를 한 항목으로 적은 작업 기록']),MT,'3'),
 P('',H('최종 결과물 2, 3','광고 영상과 서비스 정체성')+'<h3>광고 영상</h3>'+ul(['5초 이상 10초 이내, 짧은 변 720픽셀 이상의 <b>MP4 한 건</b>','AI로 생성한 시각 요소와 청각 요소','마지막 3~5초에 로고, 브랜드명, 슬로건, 행동 유도 문구 중 하나 이상'])+'<h3>서비스 정체성 정의</h3><p>스토리보드 문서 앞에 [서비스 정체성] 머리말을 붙인 블록. 서비스 이름, 한 줄 소개, 톤앤매너를 적는다.</p><div class="box dk"><h4>제출 폴더 구조</h4><p class="mono" style="color:#eef2ea;font-size:2.76cqw;line-height:1.7">스토리보드_&lt;서비스 이름&gt;.pdf<br>광고_&lt;서비스 이름&gt;.mp4</p><p style="font-size:2.52cqw;margin-top:1cqw">MP4는 GitHub 웹 업로드 25MB, Git 명령 100MB 제한을 확인한다.</p></div>',MT,'4'),
 P('',H('기능 요구 사항 1','서비스 정체성, 스토리보드')+'<h3>서비스 정체성과 기획</h3>'+ul(['광고 대상은 통합 미션에서 만들 <b>여행지 추천 웹 서비스</b>. 이름, 한 줄 소개, 톤앤매너를 정한다.','[서비스 정체성] 블록으로 문서 앞에 적고, 브랜드 아이덴티티에 대상 고객과 차별점(USP)을 함께 적는다.','캠페인 목표(인지, 전환, 리텐션 중 하나)와 핵심 메시지를 한 문장으로 정의한다.'])+'<h3>스토리보드 문서화</h3>'+ul(['씬마다 10개 필드를 채우고 [씬 N] 머리말로 시작한다.','기승전결 또는 가치 전달 구조 중 하나로 스토리라인을 구성하고 적는다. 단순한 컷 나열은 충족하지 않는다.']),MT,'5'),
 P('',H('기능 요구 사항 2','생성 도구, 프롬프트')+'<h3>멀티모달 생성 도구 사용</h3>'+ul(['텍스트, 이미지, 영상, 오디오 생성 도구를 <b>각각 1종 이상</b> 사용해 씬 소재를 만든다.','씬마다 어느 도구를 어떤 목적에 사용했는지 적는다. 무료 사용 구간과 대기열을 먼저 확인한다.'])+'<h3>프롬프트 기록과 수정</h3>'+ul(['씬마다 입력 프롬프트 원문과 출력 결과 요약을 기록한다.','의도한 결과가 나오지 않은 씬 하나 이상에 <b>수정 전후 프롬프트와 이유</b>를 적는다.','완성한 프롬프트 3건 이상에 카테고리(이미지, 영상, 오디오)를 표시한다.']),MT,'6'),
 P('',H('기능 요구 사항 3','영상 통합, 도구 목록')+'<h3>영상 통합과 규격</h3>'+ul(['해상도, 비율, 톤을 맞춰 5초 이상 10초 이내 영상 하나로 통합한다. 짧은 변은 720 이상.','AI 생성 시각 요소와 청각 요소(음성, 효과음, 배경음악 중 하나 이상)를 모두 넣는다.','마지막 3~5초에 로고, 브랜드명, 슬로건, 행동 유도 문구 중 하나 이상이 보이게 한다.','완성한 영상의 파일명, 길이, 해상도를 문서에 적는다.'])+'<h3>도구 목록과 작업 기록</h3>'+ul(['도구 목록, 결과 파일명, 파일명 규칙을 적는다.','작업 하나를 한 항목으로, 무엇을 어떻게 했는지 드러나게 기록한다.']),MT,'7'),
 P('',H('5. 보너스 과제')+rows([['1','인물이 말하는 장면을 더하고 입모양과 대사를 맞춘다. 입모양 기능이 있는 도구를 하나 더해도 된다.'],['2','이미지나 영상 생성을 다른 도구로 바꿔 같은 씬 한둘을 다시 만들고, 프롬프트는 그대로 둔 채 달라진 결과를 기록한다.'],['3','같은 스토리보드로 화면 비율 버전을 둘 이상 만들고, 비율이 달라질 때 잘려 나가는 요소를 기록한다.'],['4','생성 도구 하나를 Google Apps Script에서 API로 연결해 요청과 응답을 기록한다. 키 발급 실패나 오류 응답도 충족한다.']]),MT,'8'),
 P('',H('개발 환경과 제약 사항','6, 7번 항목')+'<h3>개발 환경</h3>'+ul(['생성 도구는 지금 접근할 수 있는 것을 직접 고른다. 무료 구간, 크레딧, 대기열을 먼저 확인한다.','영상 편집 도구는 워터마크와 해상도 제한을 먼저 확인한다.','보너스 4에서만 Google Apps Script를 쓴다.'])+'<h3>제약 사항</h3>'+ul(['소재의 출처와 사용 도구를 씬마다 표기한다.','실존 인물이나 상표를 생성 대상으로 쓰지 않는다.','결과물의 상업적 이용 가능 여부를 이용 약관에서 확인한다.','딥페이크, 혐오, 선정성, 폭력 콘텐츠를 만들지 않는다.','광고 대상은 통합 미션의 서비스로 고정한다.','직접 촬영 소재와 유료 스톡은 쓰지 않는다. 편집 도구는 컷, 자막, 색보정, 오디오 레벨, 크기와 비율 조정 범위에서만 쓴다.']),MT,'9'),
 P('',H('8. 결과 예시')+'<p class="mut">형태를 보여 주는 참고 예시이며 값은 기획마다 다르다.</p><div class="box"><h4>[최종 영상 파일 정보]</h4><p class="mono">파일명 travel_pick_ad_v3.mp4<br>길이 9초 / 해상도 1280x720 / 30fps</p></div><div class="box"><h4>[서비스 정체성]</h4><p>서비스 이름: 길눈<br>한 줄 소개: 처음 가는 동네에서 오늘 뭘 할지 3개만 골라 주는 서비스<br>톤앤매너: 친구가 옆에서 알려 주는 말투, 권유형으로 끝냄</p></div><div class="box"><h4>[작업 기록]</h4><p class="mono" style="font-size:2.40cqw">09-14 10:20 씬 3 카드 이미지 1차 생성. 손 크기가 커서 다시 생성하기로 함<br>09-14 10:40 프롬프트에 “손은 화면의 5분의 1 이내”를 더해 2차 생성</p></div>',MT,'10'),
 P('',H('평가 기준 1','기능 동작 검증')+ul(['브랜드 아이덴티티와 핵심 메시지가 스토리보드에 정의되어 있는가','씬별로 10개 필수 필드가 모두 포함되어 있는가','최소 1개 씬에 프롬프트 수정 전, 후, 이유가 있는가','텍스트, 이미지, 비디오, 오디오 도구가 각각 1종 이상 쓰였는가','최종 영상 길이가 5초 이상 10초 이내인가','AI 생성 시각 요소와 청각 요소가 모두 있는가','직접 촬영과 유료 스톡을 쓰지 않았음을 설명할 수 있는가','이름, 한 줄 소개, 톤앤매너가 스토리보드 앞에 있는가','작업 기록이 구체적이고 프롬프트 3건 이상에 카테고리가 있는가','스토리라인 구조가 적혀 있고 마지막 3~5초에 브랜드 요소가 있는가']),MT,'11'),
 P('',H('평가 기준 2','동작 구조 설계, 핵심 기술 원리')+'<h4>동작 구조 설계</h4>'+ul(['기획, 생성, 편집과 통합 파이프라인의 순서','크레딧과 대기열을 고려한 씬 수, 생성 횟수, 대체 도구','에셋 규격과 생성 파라미터의 표준화','결과 파일의 네이밍과 정리 규칙','톤앤매너를 한 줄 소개에 근거해 설명','캠페인 목표와 핵심 메시지가 씬으로 옮겨진 방식'])+'<h4 style="margin-top:1cqw">핵심 기술 원리 적용</h4>'+ul(['텍스트→이미지와 이미지→영상의 차이와 선택 기준','품질, 제어, 속도, 비용 중 우선한 것','프롬프트 A→B의 결과 변화와 원인','캐릭터와 스타일 일관성 제어 방법','의도와 다른 씬에 대응한 방식']),MT,'12'),
 P('',H('평가 기준 3','심층 인터뷰')+ul(['서로 다른 도구 결과물의 불일치를 어떤 기준과 절차로 보정했는가','같은 스토리보드를 다른 도구로 만들면 무엇이 가장 달라질까','영상 생성 크레딧이 부족해지면 씬 구성, 도구, 편집 전략을 어떻게 바꿀까','10초 안에 넣지 못해 제외한 장면과 그 기준은 무엇인가','이름과 한 줄 소개가 어느 씬에서 드러나고 톤은 색, 음악, 내레이션 중 어디에 적용되었는가','이 서비스를 실제로 만든다면 광고가 약속한 것 가운데 무엇이 가장 어려운가'])+'<div class="box dk"><p>보너스 문제 해결에 따른 크레딧을 부여한다.</p></div>',MT,'13'),
 endPage('미션 내용 끝')
];
const missionToc=[['미션 소개',1],['과제 목표',2],['결과물',3],['요구 사항',5],['보너스',8],['제약',9],['예시',10],['평가 기준',11]];

/* ---------- 미션 결과물 ---------- */
const RT='미션 결과물';
const sc=D.scenes;
const scenePage=(s,n)=>P('sm',H('씬 '+s.id,s.range+', '+s.title)+img(s.frame,'wide')+rows([['목표 메시지',s.msg],['내레이션','“'+s.voice+'”'],['사용 도구',tags(s.tools)],['결과 요약',s.result]])+'<p class="mut" style="font-size:2.52cqw">10개 필드 전체와 프롬프트 원문은 스토리보드 '+(s.id+3)+'쪽에 있다.</p>',RT,n);
const half=Math.ceil(D.checks.length/2);
const chkPage=(a,t,n)=>P('sm xs',H('설계 기준',t)+rows(a.map(c=>[c.q,c.a])),RT,n);
const cnt={};D.log.forEach(x=>cnt[x.v]=(cnt[x.v]||0)+1);
const result=[
 '<div class="pi cover"><div class="cimg"><img src="'+F+'v4_f3.jpg" alt=""></div><div class="lg"><img src="assets/logo.png" alt=""><b>주말결</b></div><h2><small>미션 결과물</small>기분을 고르면,<br>여행지 세 곳.</h2><p>9.792초 광고, 12쪽 스토리보드, 영상 7종</p></div>',
 P('sm',H('산출물 현황','')+rows([['스토리보드','스토리보드_주말결.pdf, 12쪽. 맨 앞에 [서비스 정체성] 블록, 이어서 버전 변천, 씬 3개, 도구와 소재 관리, 설계 기준, 작업 기록 28건.'],['광고 영상','광고_주말결_v4.mp4, 9.792초, 1280×720, 24 fps, H.264 + AAC. 마지막 3.50초에 로고와 슬로건.'],['서비스 정체성','주말결. 한 줄 소개와 톤앤매너를 문서 앞에 적었다.'],['보너스','9:16 세로형 3종과 Apps Script API 호출 기록.']])+'<div class="box dk"><p>제출본은 <b>스토리보드_주말결.pdf</b>와 <b>광고_주말결_v4.mp4</b> 두 파일입니다.</p></div>',RT,'1'),
 P('sm',H('최종 영상 파일 정보','광고_주말결_v4.mp4')+rows([['길이, 규격','9.792초, 1280×720, 16:9, 24 fps, H.264 + AAC, 6.87 MiB'],['청각 요소','Supertonic 3 한국어 음성 세 문장을 씬 시작에 맞춰 배치'],['브랜드 노출','06.29-09.79초, 3.50초 동안 로고, ‘주말결’, 슬로건']])+'<div class="g3">'+img(F+'v4_f1.jpg')+img(F+'v4_f2.jpg')+img(F+'v4_f3.jpg')+'</div>',RT,'2'),
 P('',H('[서비스 정체성]','주말결')+rows([['서비스 이름',D.brand.name],['한 줄 소개',D.brand.one],['톤앤매너',D.brand.tone],['대상 고객',D.brand.target],['차별점',D.brand.usp],['목표와 메시지','인지. '+D.brand.msg]])+tags(['스토리라인: 가치 전달 구조'],'sd'),RT,'3'),
 scenePage(sc[0],'4'),scenePage(sc[1],'5'),scenePage(sc[2],'6'),
 P('sm',H('수정 전후','3가지 고침')+'<div class="g2">'+img(F+'s02_image_v01.jpg')+img(F+'s02_image_v02.jpg')+'</div>'+rows([['씬 2 이미지','1차는 카드가 중앙에 있고 소품이 자막 자리까지 들어왔다. 2차는 카드를 오른쪽으로 모으고 왼쪽 33%를 비웠으며 소품을 지웠다.'],['문구 렌더링','v2는 Grok이 쓴 글자가 컷마다 달랐다. v3는 편집 단계에서 같은 서체와 위치로 렌더링했다.'],['길이, 오디오','v3는 15.042초, 음성 없음. v4는 세 구간만 남겨 9.792초로 줄이고 음성을 얹었다.']]),RT,'7'),
 P('sm',H('도구 목록','네 종류 생성 도구와 편집')+rows(D.tools.map(t=>[t.name,t.cat+'. '+t.use]))+'<div class="box"><h4>파일명 규칙</h4><p>소재 폴더의 sNN_유형_vNN.확장자에서 첫 숫자는 씬, 마지막 숫자는 버전이다. s00은 공통 문안, image, motion, voice는 각각 이미지, 영상, 음성이다. 광고 영상은 버전 번호를 붙여 v1부터 v4까지 보관했다.</p></div>',RT,'8'),
 chkPage(D.checks.slice(0,half),'1',String(9)),
 chkPage(D.checks.slice(half),'2',String(10)),
 P('sm',H('요구사항 점검','6개 영역과 제약')+rows(D.reqs.map(r=>[r.g,r.t+' <span class="mono">p.'+r.p+'</span>'])),RT,'11'),
 P('',H('보너스 결과','4개 중 2개 수행')+rows(D.bonus.map(b=>[b.n,'<span class="'+(b.ok?'ok':'no')+'">'+b.st+'</span> '+b.t]))+'<div class="box"><p>API 요청: OpenAI Responses API에 인증 헤더 없이 보내 HTTP 401, “Missing bearer or basic authentication in header” 응답을 받았다.</p></div>',RT,'12'),
 P('',H('작업 기록과 제작 범위','28건')+'<div class="tags">'+Object.keys(cnt).map(k=>'<span class="tg">'+k+' '+cnt[k]+'건</span>').join('')+'</div><p>기획과 사용 조건 확인에서 시작해 v1 제작과 검수, v2 Grok 전환, v3 문구 분리, v4 10초 이내 편집까지 작업 하나를 한 건으로 남겼습니다. 막혔을 때의 판단은 수정 표시로 구분했습니다.</p><h3>제작 범위</h3>'+ul(['실존 인물, 실존 상표, 직접 촬영물, 유료 스톡을 쓰지 않았다.','화면의 풍경과 카드 사진은 생성한 가상의 장소다.','도구별 이용 조건을 확인하고 준수했다. 로고는 편집 단계에서 만든 그래픽이다.','학습과 연구용 비상업적 테스트로 공개 매체는 정하지 않았다.']),RT,'13'),
 endPage('미션 결과물 끝')
];
const resultToc=[['산출물',1],['영상 정보',2],['정체성',3],['씬',4],['수정 전후',7],['도구',8],['설계 기준',9],['요구사항',11],['보너스',12],['기록',13]];

/* ---------- 스토리보드 PDF ---------- */
const sb=D.sbPages.map(p=>'<img class="scan" src="assets/pages/p-'+String(p.n).padStart(2,'0')+'.jpg" alt="스토리보드 '+p.n+'쪽 '+p.t+'" draggable="false">');

const BOOKS={
 mission:{label:'미션 내용',title:'미션 내용',sub:'문제 기술서의 미션 내용을 책으로 정리했습니다',pages:mission,cover:true,toc:missionToc,thumbs:['표지'].concat(mission.slice(1,-1).map((x,i)=>'p.'+(i+1))).concat(['끝'])},
 result:{label:'미션 결과물',title:'미션 결과물',sub:'주말결 제출물과 점검 결과',pages:result,cover:true,toc:resultToc,thumbs:['표지'].concat(result.slice(1,-1).map((x,i)=>'p.'+(i+1))).concat(['끝'])},
 sb:{label:'스토리보드 PDF',title:'스토리보드_주말결.pdf',sub:'A4 12쪽 원본 그대로',pages:sb,cover:false,toc:D.sbToc,thumbs:null}
};

/* ---------- reader ---------- */
const root=$('#reader'); let key='mission', idx=0, single=matchMedia('(max-width:820px)').matches, anim=false, S=[];
const st={mission:0,result:0,sb:0};
root.innerHTML='<div class="rd-top"><div class="seg" id="bkSeg">'+Object.keys(BOOKS).map(k=>'<button data-k="'+k+'">'+BOOKS[k].label+'</button>').join('')+'</div><div class="rd-title" id="rdTitle"></div><div class="sp"><a class="btn sm" id="pdfLink" href="스토리보드_주말결.pdf" target="_blank" rel="noopener">PDF 원본 열기</a><button class="iconb" id="thBtn" title="쪽 목록" aria-label="쪽 목록">▦</button><button class="iconb" id="fsBtn" title="전체 화면" aria-label="전체 화면">⛶</button></div></div>'+
'<div class="deskwrap"><button class="iconb pv" id="pv" aria-label="이전 쪽">◀</button><div class="viewport" id="vp"><div class="book" id="bk"></div></div><button class="iconb nx" id="nx" aria-label="다음 쪽">▶</button></div>'+
'<div class="rd-bot"><span class="rd-count" id="cnt"></span><input type="range" class="rd-range" id="rg" min="0" value="0" aria-label="쪽 이동"><span class="mob" style="display:none;gap:8px"><button class="iconb" id="pv2" aria-label="이전 쪽">◀</button><button class="iconb" id="nx2" aria-label="다음 쪽">▶</button></span></div>'+
'<div class="toc" id="toc"></div><div class="thumbs" id="thumbs"></div>';
const bk=$('#bk'), vp=$('#vp'), rg=$('#rg');

function spreads(n){ if(single) return Array.from({length:n},(_,i)=>[null,i]); const a=[[null,0]]; for(let i=1;i<n;i+=2) a.push([i,i+1<n?i+1:null]); return a; }
function spreadOf(pi){ return single?pi:(pi===0?0:Math.floor((pi-1)/2)+1); }
const B=()=>BOOKS[key];
function pageEl(i,face){ const p=i==null?null:B().pages[i]; if(!p) return '<div class="pg empty"></div>'; return '<div class="pg" data-p="'+i+'">'+p+(face?'':'<button class="zoomb" data-z="'+i+'" aria-label="크게 보기">⤢</button>')+'</div>'; }
const slot=(s,i)=>'<div class="slot '+s+'">'+pageEl(i)+'</div>';
function setState(sp,t){ bk.classList.toggle('single',single); bk.classList.toggle('cover',!single&&sp[0]==null); bk.classList.toggle('back',!single&&sp[1]==null&&t>0); }
function num(i){ return B().cover?i:i+1 }
function label(){
 const b=B(), n=b.pages.length, total=b.cover?n-2:n, sp=S[idx];
 const nm=i=>b.cover?(i===0?'표지':i===n-1?'끝':'p.'+i):'p.'+(i+1);
 const vals=sp.filter(x=>x!=null); let t;
 if(vals.length===1) t=nm(vals[0]);
 else { const a=vals[0], c=vals[1]; t=(b.cover&&(a===0||c===n-1))?nm(a)+' / '+nm(c):'p.'+(b.cover?a:a+1)+'-'+(b.cover?c:c+1); }
 return t+'  /  '+total;
}
function render(){
 const sp=S[idx]; bk.innerHTML=slot('L',sp[0])+slot('R',sp[1]); setState(sp,idx); ui();
}
function ui(){
 $('#cnt').textContent=label(); rg.max=S.length-1; rg.value=idx;
 $('#pv').disabled=$('#pv2').disabled=idx===0; $('#nx').disabled=$('#nx2').disabled=idx===S.length-1;
 const sp=S[idx], cur=Math.max(sp[0]==null?0:sp[0], sp[1]==null?0:sp[1]);
 const tb=$$('#toc button'); let on=-1; B().toc.forEach((t,i)=>{ const pi=B().cover?t[1]:t[1]-1; if(pi<=cur) on=i; }); tb.forEach((x,i)=>x.classList.toggle('on',i===on));
 $$('#thumbs button').forEach(b=>b.classList.toggle('on',(+b.dataset.p===sp[0])||(+b.dataset.p===sp[1])));
 st[key]=idx;
}
function build(){
 S=spreads(B().pages.length);
 $$('#bkSeg button').forEach(b=>b.classList.toggle('on',b.dataset.k===key));
 $('#rdTitle').innerHTML=B().title+'<small>'+B().sub+'</small>';
 $('#pdfLink').style.display=key==='sb'?'':'none';
 $('#toc').innerHTML=B().toc.map(t=>'<button data-pg="'+t[1]+'">'+t[0]+'</button>').join('');
 const b=B(); $('#thumbs').innerHTML=b.pages.map((p,i)=>'<button data-p="'+i+'" aria-label="'+(i+1)+'쪽">'+(key==='sb'?'<img src="assets/pages/p-'+String(i+1).padStart(2,'0')+'.jpg" alt="" loading="lazy">':'<div class="tp">'+b.thumbs[i]+'</div>')+'<span>'+(i+1)+'</span></button>').join('');
 idx=Math.min(st[key],S.length-1); render();
}
function goPageIdx(pi){ idx=spreadOf(Math.max(0,Math.min(B().pages.length-1,pi))); render(); }
function flip(dir){
 if(anim) return; const t=idx+dir; if(t<0||t>=S.length) return;
 if(single){ idx=t; render(); if(bk.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches) bk.animate([{opacity:.2,transform:'translateX('+(dir*40)+'px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'}); return }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){ idx=t; render(); return }
 anim=true; const cur=S[idx], nx=S[t]; const leaf=document.createElement('div');
 const face=(c,i)=>'<div class="face '+c+'">'+pageEl(i,true)+'</div>';
 if(dir>0){ leaf.className='leaf fwd'; leaf.innerHTML=face('fr',cur[1])+face('bk',nx[0]); $('.slot.R',bk).innerHTML=pageEl(nx[1]); }
 else { leaf.className='leaf bwd'; leaf.innerHTML=face('fr',cur[0])+face('bk',nx[1]); $('.slot.L',bk).innerHTML=pageEl(nx[0]); }
 bk.appendChild(leaf); setState(nx,t); leaf.getBoundingClientRect(); requestAnimationFrame(()=>requestAnimationFrame(()=>leaf.classList.add('go')));
 setTimeout(()=>{ idx=t; anim=false; render(); },1000);
}
function zoom(i){ const p=B().pages[i]; if(!p) return; const cap=B().label+' '+(B().cover?(i===0?'표지':i===B().pages.length-1?'끝':'p.'+i):'p.'+(i+1));
 if(key==='sb'){ window.__lb('assets/pages/p-'+String(i+1).padStart(2,'0')+'.jpg',cap); return }
 const w=document.createElement('div'); w.style.cssText='width:min(760px,92vw,calc((100vh - 90px)*.7071));aspect-ratio:595/842;position:relative;background:#f6f1e3;border-radius:6px;overflow:hidden;container-type:inline-size'; w.innerHTML=p; window.__lbNode(w,cap); }

/* events */
let dragX=null, moved=false;
vp.addEventListener('pointerdown',e=>{ dragX=e.clientX; moved=false });
vp.addEventListener('pointerup',e=>{ if(dragX==null) return; const dx=e.clientX-dragX; dragX=null; if(Math.abs(dx)>60){ moved=true; flip(dx<0?1:-1) } });
vp.addEventListener('click',e=>{
 if(moved){ moved=false; return }
 const z=e.target.closest('.zoomb'); if(z){ zoom(+z.dataset.z); return }
 const pg=e.target.closest('.slot .pg'); if(!pg||pg.classList.contains('empty')) return;
 flip(pg.parentElement.classList.contains('L')?-1:1);
});
$('#pv').onclick=$('#pv2').onclick=()=>flip(-1); $('#nx').onclick=$('#nx2').onclick=()=>flip(1);
rg.addEventListener('input',()=>{ const v=+rg.value, d=v-idx; if(Math.abs(d)===1) flip(d); else if(d!==0&&!anim){ idx=v; render(); } });
$('#bkSeg').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||b.dataset.k===key) return; st[key]=idx; key=b.dataset.k; build(); });
$('#toc').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; goPageIdx(B().cover?+b.dataset.pg:+b.dataset.pg-1); });
$('#thumbs').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) goPageIdx(+b.dataset.p) });
$('#thBtn').onclick=()=>$('#thumbs').classList.toggle('open');
$('#fsBtn').onclick=()=>{ if(document.fullscreenElement) document.exitFullscreen(); else if(root.requestFullscreen) root.requestFullscreen(); };
matchMedia('(max-width:820px)').addEventListener('change',m=>{ const cur=S[idx], pi=Math.max(cur[0]==null?0:cur[0],cur[1]==null?0:cur[1]); single=m.matches; S=spreads(B().pages.length); idx=spreadOf(single?pi:(cur[0]!=null?cur[0]:pi)); render(); });

let vis=false; new IntersectionObserver(es=>es.forEach(e=>vis=e.intersectionRatio>.35),{threshold:[0,.35,.6]}).observe(root);
window.Book={ flip, visible:()=>vis||document.fullscreenElement===root,
 open(k,page){ if(k!==key){ st[key]=idx; key=k; build(); } goPageIdx(B().cover?page:page-1); $('#book').scrollIntoView({behavior:'smooth'}); } };
document.addEventListener('click',e=>{ const a=e.target.closest('[data-book]'); if(!a) return; e.preventDefault(); window.Book.open(a.dataset.book,+(a.dataset.page||1)); });
build();
})();
