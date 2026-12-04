
(function(){
const D = window.DATA;
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const enc = p => p.split('/').map(encodeURIComponent).join('/');
const pad = n => String(Math.floor(n)).padStart(2,'0');
const fmt = t => pad(t)+'.'+String(Math.floor((t%1)*100)).padStart(2,'0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('on'),1800)}
function copy(text,msg){ (navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).catch(()=>{const a=document.createElement('textarea');a.value=text;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}).finally(()=>toast(msg||'복사했습니다')) }
window.__ui = {toast,copy,fmt,enc,$,$$};

/* one media at a time */
window.__aud=[]; document.addEventListener('play',e=>{ $('video,audio').concat(window.__aud).forEach(m=>{ if(m!==e.target) m.pause() }) },true);
const _A=window.Audio; window.Audio=function(){ const x=new _A(); window.__aud.push(x); x.addEventListener('play',()=>{ $('video').forEach(v=>v.pause()); window.__aud.forEach(o=>{ if(o!==x) o.pause() }) }); return x };

/* intro */
const intro=$('#intro');
const hideIntro=()=>intro.classList.add('gone');
addEventListener('load',()=>setTimeout(hideIntro,reduced?0:1500));
setTimeout(hideIntro,2600);

/* reveal + scrollspy + count-up */
const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(el=>io.observe(el));
function countUp(el){
 const to=+el.dataset.to, dec=+(el.dataset.dec||0); const small=el.querySelector('small'); const sm=small?small.outerHTML:'';
 if(reduced){el.innerHTML=to.toFixed(dec)+sm;return}
 const t0=performance.now(), dur=1400;
 (function step(t){const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3);el.innerHTML=(to*e).toFixed(dec)+sm; if(k<1)requestAnimationFrame(step)})(t0);
}
const cio=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ $$('[data-to]',e.target).forEach(countUp); cio.disconnect(); } }),{threshold:.4});
cio.observe($('#stats'));
const secs=['demo','mission','identity','story','versions','making','log','bonus','book'].map(id=>$('#'+id));
const spy=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ $$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)); window.__cur=e.target.id; } }),{rootMargin:'-40% 0px -55% 0px'});
secs.forEach(s=>spy.observe(s));
let ticking=false; const prog=$('#prog');
addEventListener('scroll',()=>{ if(ticking)return; ticking=true; requestAnimationFrame(()=>{ const h=document.documentElement; prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'; ticking=false }) },{passive:true});

/* hero */
const hs=$('#hstage');
if(!reduced){ hs.addEventListener('pointermove',e=>{ const r=hs.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
  $('.hc3').style.transform='rotateY('+(x*14)+'deg) rotateX('+(-y*10)+'deg) translateZ(30px)';
  $('.hc1').style.transform='rotate(-6deg) translate('+(x*-26)+'px,'+(y*-18)+'px)';
  $('.hc2').style.transform='rotate(5deg) translate('+(x*30)+'px,'+(y*22)+'px)'; });
 hs.addEventListener('pointerleave',()=>{ $('.hc3').style.transform='';$('.hc1').style.transform='';$('.hc2').style.transform=''; }); }
function playMain(){ $('#demo').scrollIntoView({behavior:reduced?'auto':'smooth'}); const v=$('#mainVideo'); setTimeout(()=>{v.currentTime=0;v.play().catch(()=>{})},reduced?0:700); }
$('#heroPlay').onclick=playMain; $('#hcPlay').onclick=playMain; $('#hcPlay').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();playMain()}};

/* demo timeline */
(function(){
 const T=D.total, v=$('#mainVideo'), lanes=$('#lanes');
 const pct=(a,b)=>'left:'+(a/T*100)+'%;width:'+((b-a)/T*100)+'%';
 const cls=['s-a','s-b','s-c'];
 let h='<b>장면</b><div class="lane" data-l="0">'+D.scenes.map((s,i)=>'<div class="seg-b '+cls[i]+'" data-s="'+s.id+'" style="'+pct(s.t0,s.t1)+'">씬 '+s.id+' '+s.title+'</div>').join('')+'</div>';
 h+='<b>화면 문구</b><div class="lane">'+D.scenes.map(s=>'<div class="seg-b txt" style="'+pct(s.copyWin[0],s.copyWin[1])+'">'+(s.id<3?s.copy.join(' '):'주말결')+'</div>').join('')+'</div>';
 h+='<b>내레이션</b><div class="lane">'+D.scenes.map(s=>'<div class="seg-b vo" data-v="'+s.id+'" style="'+pct(s.voiceWin[0],s.voiceWin[1])+'">음성 '+s.id+'</div>').join('')+'</div>';
 h+='<b>로고</b><div class="lane"><div class="seg-b mini" style="'+pct(0,6.29)+'">작은 로고</div><div class="seg-b brand" style="'+pct(6.29,T)+'">로고 + 슬로건 3.50초</div></div>';
 h+='<div class="ruler">'+[0,2,4,6,8,'9.79'].map(x=>'<span>'+x+'초</span>').join('')+'</div><div class="ph"><i id="ph"></i></div>';
 lanes.innerHTML=h;
 $$('.lane',lanes).forEach(l=>l.addEventListener('click',e=>{ const r=l.getBoundingClientRect(); v.currentTime=Math.max(0,Math.min(T-.02,(e.clientX-r.left)/r.width*T)); }));
 const now=$('#now');
 now.innerHTML='<div class="big" id="nBig"></div><h3 id="nTitle"></h3><p class="msg" id="nMsg"></p><div class="say" id="nSay"><small>내레이션</small><span id="nSayT"></span></div><div class="chips" id="nTools"></div><div class="flags"><span class="flag" id="fScene">씬</span><span class="flag" id="fCopy">화면 문구</span><span class="flag" id="fVoice">음성</span><span class="flag" id="fBrand">브랜드 노출</span></div><div class="demo-tools">'+D.scenes.map(s=>'<button class="btn sm" data-jump="'+s.t0+'">씬 '+s.id+'로 이동</button>').join('')+'</div>';
 now.addEventListener('click',e=>{ const b=e.target.closest('[data-jump]'); if(b){ v.currentTime=+b.dataset.jump+.05; v.play().catch(()=>{}); } });
 $$('[data-rate]',$('#tl')).forEach(b=>b.onclick=()=>{ v.playbackRate=+b.dataset.rate; $$('[data-rate]').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
 let cur=-1;
 function setScene(i){ cur=i; const s=D.scenes[i]; $('#nBig').textContent='씬 '+s.id+' / '+s.range; $('#nTitle').textContent=s.title; $('#nMsg').textContent=s.msg; $('#nSayT').textContent='“'+s.voice+'”'; $('#nTools').innerHTML=s.tools.map(t=>'<span class="chip">'+t+'</span>').join(''); $('#tlScene').textContent='씬 '+s.id+' '+s.title; $$('.seg-b[data-s]',lanes).forEach(b=>b.classList.toggle('act',+b.dataset.s===s.id)); }
 function upd(){
  const t=v.currentTime||0; $('#tlTime').textContent=fmt(t); $('#ph').style.left=(t/T*100)+'%';
  const i=t>=D.scenes[2].t0?2:t>=D.scenes[1].t0?1:0; if(i!==cur) setScene(i);
  const s=D.scenes[i], vo=t>=s.voiceWin[0]&&t<=s.voiceWin[1], cp=t>=s.copyWin[0]&&t<=s.copyWin[1];
  $('#nSay').classList.toggle('on',vo&&!v.paused); $('#fVoice').classList.toggle('on',vo&&!v.paused); $('#fCopy').classList.toggle('on',cp); $('#fBrand').classList.toggle('on',t>=6.29); $('#fScene').classList.add('on'); $('#fScene').textContent='씬 '+s.id;
  $$('.seg-b[data-v]',lanes).forEach(b=>{ const x=D.scenes[b.dataset.v-1]; b.classList.toggle('act',t>=x.voiceWin[0]&&t<=x.voiceWin[1]); });
 }
 let raf=0; const loop=()=>{upd(); if(!v.paused&&!v.ended) raf=requestAnimationFrame(loop)};
 v.addEventListener('play',()=>{cancelAnimationFrame(raf);loop()}); ['pause','seeked','timeupdate','ended','loadedmetadata'].forEach(ev=>v.addEventListener(ev,upd));
 setScene(0); upd();
})();

/* mission matrix */
(function(){
 const list=$('#mxList'), det=$('#mxDetail');
 list.innerHTML=D.reqs.map((r,i)=>'<button class="mx rv" style="--d:'+i+'" data-i="'+i+'"><span class="ck">✓</span><b>'+r.g+'</b><small>p.'+r.p+'</small></button>').join('');
 function show(i){ const r=D.reqs[i]; $$('.mx',list).forEach((b,j)=>b.classList.toggle('on',i===j));
  const pages=String(r.p).split(',').map(x=>x.trim());
  det.innerHTML='<h3>'+r.g+'</h3><p>'+r.t+'</p><div class="pgs">'+pages.map(x=>{ const a=+x.split('-')[0]; return '<a class="pgl" href="#book" data-book="sb" data-page="'+a+'">스토리보드 '+x+'쪽 보기</a>'}).join('')+'</div>'; }
 list.addEventListener('click',e=>{ const b=e.target.closest('.mx'); if(b) show(+b.dataset.i) }); show(0);
})();

/* identity board */
(function(){
 const b=D.brand, pal=D.palette;
 const lum=h=>{const n=parseInt(h.slice(1),16);return ((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000};
 $('#bboard').innerHTML=
 '<div class="bb bb-hero rv"><img class="bgimg" src="assets/posters/s03_image_v01.jpg" alt=""><div class="lg"><img class="logo" src="assets/logo.png" alt=""><b>'+b.name+'</b></div><p>'+b.one+'</p><p class="sl">'+b.slogan+'</p></div>'+
 '<div class="bb bb-pal rv" style="--d:1">'+pal.map(c=>'<button class="sw" style="background:'+c.h+';color:'+(lum(c.h)>140?'#10372f':'#eef2ea')+'" data-h="'+c.h+'"><b>'+c.n+'</b><span style="font-size:12.5px;opacity:.85">'+c.u+'</span><small>'+c.h+'</small></button>').join('')+'</div>'+
 '<div class="bb bb-tone rv"><h3>톤앤매너</h3><p>'+b.tone+'</p></div>'+
 '<div class="bb bb-m rv" style="--d:1"><div><h3>대상 고객</h3><p>'+b.target+'</p></div><div><h3>차별점 USP</h3><p>'+b.usp+'</p></div><div><h3>캠페인 목표</h3><h4>'+b.goal+'</h4><p>'+b.msg+'</p></div></div>'+
 '<div class="bb-t"><div class="tn rv"><h4>색</h4><p>짙은 청록 책상과 바다, 옥빛 선택점, 모래색 카드와 문구. 프롬프트마다 같은 팔레트를 넣었습니다.</p><div class="ex">청록, 옥빛, 모래</div></div><div class="tn rv" style="--d:1"><h4>내레이션</h4><p>짧고 느긋한 한국어 여성 음성 한 가지로 세 문장을 읽고 끝을 권유형으로 맺습니다.</p><div class="ex">“추천해요”</div></div><div class="tn rv" style="--d:2"><h4>카메라</h4><p>쉬고 싶은 사람에게 서두르는 화면은 맞지 않아 모든 컷의 움직임을 느리게 정했습니다.</p><div class="ex">천천히, 자연광</div></div></div>';
 $('#bboard').addEventListener('click',e=>{ const s=e.target.closest('.sw'); if(s) copy(s.dataset.h,s.dataset.h+' 복사') });
})();

/* story */
(function(){
 const tabs=$('#scTabs'), body=$('#storyBody'); let cur=0, mode='frame';
 tabs.innerHTML=D.scenes.map((s,i)=>'<button class="sc-tab" data-i="'+i+'"><small>'+s.range+'</small><b>씬 '+s.id+' '+s.title+'</b></button>').join('');
 const au=new Audio(); au.preload='none';
 function render(){
  const s=D.scenes[cur]; $$('.sc-tab',tabs).forEach((b,i)=>b.classList.toggle('on',i===cur));
  const ps=D.prompts.filter(p=>p.scene.indexOf('씬 '+s.id)===0||p.scene==='씬 1-3'||(s.id===1&&p.scene==='공통'));
  body.innerHTML=
  '<div><div class="sc-media"><img id="scImg" src="'+(mode==='frame'?s.frame:s.img)+'" alt="씬 '+s.id+'"><div class="toggle"><button data-m="frame" class="'+(mode==='frame'?'on':'')+'">광고 화면</button><button data-m="img" class="'+(mode==='img'?'on':'')+'">시작 이미지</button></div></div>'+
  '<div class="voice panel" id="voiceBox" style="margin-top:16px"><button class="vbtn" id="vBtn" aria-label="내레이션 재생">▶</button><q>'+s.voice+'</q><span class="wave">'+'<i></i>'.repeat(14)+'</span></div>'+
  '<div style="margin-top:14px" class="chips">'+s.files.map(f=>'<span class="chip mono">'+f+'</span>').join('')+'</div></div>'+
  '<div class="sc-info panel"><h3>씬 '+s.id+' '+s.title+'</h3><div class="rg">'+s.range+' (길이 '+s.len+')</div><dl class="kv"><div><dt>목표 메시지</dt><dd>'+s.msg+'</dd></div><div><dt>화면 구성</dt><dd>'+s.screen+'</dd></div><div><dt>사용 도구</dt><dd><span class="chips">'+s.tools.map(t=>'<span class="chip">'+t+'</span>').join('')+'</span></dd></div><div><dt>사용 목적</dt><dd>'+s.why+'</dd></div><div><dt>출력 결과 요약</dt><dd>'+s.result+'</dd></div></dl>'+
  '<div style="margin-top:14px">'+ps.map(p=>'<details class="pr"><summary>['+p.cat+'] '+p.title+'</summary><pre>'+p.text.replace(/</g,'&lt;')+'</pre></details>').join('')+'</div></div>';
  $('#vBtn').onclick=()=>{ if(au.paused||au.src.indexOf(encodeURIComponent(s.voiceFile.split('/').pop()))<0){ au.src=enc(s.voiceFile); au.play().catch(()=>{}); } else au.pause(); };
  au.onplay=()=>{$('#voiceBox')&&$('#voiceBox').classList.add('playing'); $('#vBtn')&&($('#vBtn').textContent='■')}; au.onpause=au.onended=()=>{$('#voiceBox')&&$('#voiceBox').classList.remove('playing'); $('#vBtn')&&($('#vBtn').textContent='▶')};
  $$('.toggle button',body).forEach(b=>b.onclick=()=>{mode=b.dataset.m;render()});
 }
 tabs.addEventListener('click',e=>{ const b=e.target.closest('.sc-tab'); if(b){ au.pause(); cur=+b.dataset.i; render(); } });
 render();
})();

/* versions */
(function(){
 const vids=D.videos, vv=$('#verVideo'), fr=$('#vframe'), info=$('#vsInfo'); let cur='v4';
 const card=v=>'<button class="vc'+(v.group==='port'?' port':'')+'" data-id="'+v.id+'"><div class="th"><img src="'+v.poster+'" alt=""></div>'+(v.final?'<span class="fin">최종본</span>':'')+'<div class="tx"><b>'+v.title+'</b><small>'+v.dur.toFixed(2)+'초, '+v.ratio+'</small></div></button>';
 $('#vcLand').innerHTML=vids.filter(v=>v.group==='land').map(card).join('');
 $('#vcPort').innerHTML=vids.filter(v=>v.group==='port').map(card).join('');
 function select(id,play){
  cur=id; const v=vids.find(x=>x.id===id); $$('.vc').forEach(c=>c.classList.toggle('on',c.dataset.id===id));
  const port=v.group==='port'; fr.classList.toggle('port',port); fr.style.aspectRatio=port?'9/16':'16/9';
  vv.pause(); vv.src=enc(v.file); vv.poster=v.poster; vv.load(); if(play) vv.play().catch(()=>{});
  info.innerHTML='<h3>'+v.title+'</h3><span class="vd '+(v.ok?'ok':'no')+'">'+v.verdict+'</span><p style="color:var(--muted)">'+v.how+'</p><dl class="spec"><div><dt>파일명</dt><dd style="font-size:13px;word-break:break-all">'+v.file.split('/').pop()+'</dd></div><div><dt>길이</dt><dd>'+v.dur.toFixed(3)+'초</dd></div><div><dt>해상도</dt><dd>'+v.w+' × '+v.h+' ('+v.ratio+')</dd></div><div><dt>프레임레이트</dt><dd>'+v.fps+' fps</dd></div><div><dt>오디오</dt><dd>'+v.audio+'</dd></div><div><dt>용량</dt><dd>'+v.size+'</dd></div></dl><h4 style="font-size:13px;color:var(--dim);margin-bottom:4px">검수 결과</h4><p>'+v.review+'</p>';
 }
 $('#versions').addEventListener('click',e=>{ const c=e.target.closest('.vc'); if(c){ select(c.dataset.id,true); $('.vs-stage').scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'}); } });
 select('v4',false);
 /* duration bars */
 const bars=$('#bars'), land=vids.filter(v=>v.group==='land'), max=15;
 bars.innerHTML=land.map(v=>'<div class="br '+(v.dur>10?'over':'')+(v.final?' fin':'')+'"><b>'+v.id+'</b><div class="b"><i data-w="'+(v.dur/15*100)+'"></i></div><span>'+v.dur.toFixed(2)+'초</span></div>').join('')+'<div class="lim"><em>10초 한도</em></div>';
 const bio=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ $$('i[data-w]',bars).forEach(i=>i.style.width=i.dataset.w+'%'); bio.disconnect(); } }),{threshold:.4}); bio.observe(bars);
 /* crop */
 const note={letter:'영상을 가로 폭 1080px에 맞추고 위아래를 청록색으로 채워 문구와 카드를 모두 남겼습니다.',crop:'가운데만 9:16으로 자르면 왼쪽 문구와 로고, 씬 2 오른쪽 카드가 잘려 나갑니다. 문구가 영상에 들어 있어 자막을 옮길 수도 없습니다.'};
 $('#cropSeg').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; $$('#cropSeg button').forEach(x=>x.classList.toggle('on',x===b)); const img=$('#cropImg'); if(b.dataset.m==='crop'){ img.src='assets/posters/v4_f2.jpg'; img.style.objectFit='cover'; } else { img.src='assets/posters/v4_9x16.jpg'; img.style.objectFit='cover'; } $('#cropNote').textContent=note[b.dataset.m]; });
})();

/* making */
(function(){
 const flow=[['기획','이름, 소개, 톤, 목표, 씬 3개','Codex'],['문안','질문, 조건과 수, 브랜드 문장','Codex'],['이미지','구도와 자막 여백 고정','OpenAI 이미지'],['이미지→영상','첫 프레임 유지, 움직임 추가','Grok, LTX'],['음성','한국어 F2 세 문장','Supertonic 3'],['편집과 통합','컷, 문구, 로고, 음량','Claude Code, FFmpeg'],['규격 검수','길이, 해상도, 브랜드 노출','FFmpeg']];
 $('#flow').innerHTML=flow.map((f,i)=>'<div class="fl rv" style="--d:'+i+'"><h4>'+f[0]+'</h4><p>'+f[1]+'</p><div class="tl-name">'+f[2]+'</div></div>').join('');
 const tl=$('#toolList');
 tl.innerHTML=D.tools.map((t,i)=>'<div class="tl-i rv'+(i===0?' open':'')+'" style="--d:'+(i%3)+'"><button aria-expanded="'+(i===0)+'"><span class="ct k-'+t.k+'">'+t.cat+'</span><b>'+t.name+'<small>'+t.use+'</small></b><span class="pl">+</span></button><div class="bd"><p>'+t.note+'</p><p class="tm">'+t.terms+'</p></div></div>').join('');
 tl.addEventListener('click',e=>{ const b=e.target.closest('.tl-i button'); if(!b) return; const it=b.parentElement; it.classList.toggle('open'); b.setAttribute('aria-expanded',it.classList.contains('open')); });
 /* prompt lab */
 const cats=['전체','텍스트','이미지','영상','오디오','편집']; let cat='전체', sel=0;
 const lab=$('#lab');
 function renderLab(){
  const list=D.prompts.filter(p=>cat==='전체'||p.cat===cat); if(sel>=list.length) sel=0; const p=list[sel];
  lab.innerHTML='<div class="lab-h">'+cats.map(c=>'<button class="chip'+(c===cat?' on':'')+'" data-c="'+c+'" style="background:'+(c===cat?'':'transparent')+'">'+c+'</button>').join('')+'</div><div class="lab-b"><div class="lab-l">'+list.map((x,i)=>'<button class="'+(i===sel?'on':'')+'" data-i="'+i+'">'+x.title+'<small>'+x.cat+' / '+x.scene+'</small></button>').join('')+'</div><div class="lab-r"><div class="chips"><span class="chip on">'+p.cat+' 생성</span><span class="chip">'+p.scene+'</span><span class="chip">'+p.tool+'</span></div><h4>'+p.title+'</h4><pre id="prTxt"></pre><p class="nt">'+p.note+'</p><div><button class="btn sm" id="prCopy">프롬프트 복사</button></div></div></div>';
  $('#prTxt').textContent=p.text; $('#prCopy').onclick=()=>copy(p.text,'프롬프트를 복사했습니다');
 }
 lab.addEventListener('click',e=>{ const c=e.target.closest('[data-c]'); if(c){cat=c.dataset.c;sel=0;renderLab();return} const i=e.target.closest('.lab-l button'); if(i){sel=+i.dataset.i;renderLab()} });
 renderLab();
 /* compare slider */
 const cmp=$('#cmp'), rng=$('input',cmp); rng.addEventListener('input',()=>cmp.style.setProperty('--p',rng.value+'%'));
 /* gallery */
 const g=$('#gal'); const P='assets/posters/';
 const gi=(c,src,cap)=>'<button class="gi '+c+' rv" data-src="'+src+'" data-cap="'+cap+'"><img src="'+src+'" alt="'+cap+'" loading="lazy"><small>'+cap+'</small></button>';
 const au=(s,i)=>'<div class="ga panel"><h4>'+s.voice+'</h4><div class="voice" data-f="'+s.voiceFile+'"><button class="vbtn" aria-label="음성 재생">▶</button><span class="mono" style="font-size:12.5px;color:var(--muted)">'+s.voiceFile.split('/').pop()+'</span><span class="wave">'+'<i></i>'.repeat(10)+'</span></div></div>';
 g.innerHTML=gi('g1',P+'s01_image_v01.jpg','s01_image_v01.png')+gi('g1',P+'s02_image_v01.jpg','s02_image_v01.png (1차)')+gi('g1',P+'s02_image_v02.jpg','s02_image_v02.png (2차)')+gi('g1',P+'s03_image_v01.jpg','s03_image_v01.png')+
 '<div class="gv rv"><video src="'+enc('소재/s03_motion_v01.mp4')+'" controls preload="metadata" playsinline poster="'+P+'s03_image_v01.jpg"></video><small>s03_motion_v01.mp4 (LTX, 5.10초)</small></div>'+
 '<div class="gv rv" style="--d:1"><video src="'+enc('소재/grok-generate.mp4')+'" controls preload="none" playsinline poster="'+P+'grok_raw.jpg"></video><small>grok-generate.mp4 (Grok, 15.04초 원본)</small></div>'+
 D.scenes.map(au).join('');
 const ga=new Audio(); let curV=null;
 g.addEventListener('click',e=>{ const i=e.target.closest('.gi'); if(i){ window.__lb(i.dataset.src,i.dataset.cap); return } const v=e.target.closest('.voice'); if(v){ const f=v.dataset.f; if(curV===v&&!ga.paused){ga.pause();return} $$('.voice',g).forEach(x=>x.classList.remove('playing')); $$('.voice .vbtn',g).forEach(x=>x.textContent='▶'); curV=v; ga.src=enc(f); ga.play().catch(()=>{}); v.classList.add('playing'); $('.vbtn',v).textContent='■'; ga.onended=ga.onpause=()=>{v.classList.remove('playing');$('.vbtn',v).textContent='▶'}; } });
 g.querySelectorAll('.gi').forEach(x=>io.observe(x));
})();

/* log */
(function(){
 const L=D.log, vs=['전체','기획','v1','v2','v3','v4']; let f='전체';
 $('#fil').innerHTML=vs.map(v=>'<button data-v="'+v+'" class="'+(v==='전체'?'on':'')+'">'+v+'</button>').join('');
 const cnt={}; L.forEach(x=>cnt[x.v]=(cnt[x.v]||0)+1);
 $('#vcount').innerHTML=vs.slice(1).map(v=>'<div><span>'+v+'</span><i style="transform:scaleX(0)" data-s="'+(cnt[v]/17)+'"></i><b>'+cnt[v]+'</b></div>').join('');
 $('#lgList').innerHTML=L.map((x,i)=>'<div class="li rv'+(x.fix?' fix':'')+'" data-v="'+x.v+'"><div class="hd"><span class="no">'+String(i+1).padStart(2,'0')+'</span><b>'+x.t+'</b><span class="vt">'+x.v+'</span>'+(x.fix?'<span class="fx">수정 판단</span>':'')+'</div><p>'+x.b+'</p></div>').join('');
 $$('#lgList .li').forEach(x=>io.observe(x));
 $('#fil').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; f=b.dataset.v; $$('#fil button').forEach(x=>x.classList.toggle('on',x===b)); $$('#lgList .li').forEach(li=>li.classList.toggle('hide',f!=='전체'&&li.dataset.v!==f)); });
 const o=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ $$('i[data-s]',e.target).forEach(i=>i.style.transform='scaleX('+i.dataset.s+')'); o.disconnect(); } }),{threshold:.3}); o.observe($('#vcount'));
})();

/* bonus */
(function(){
 $('#bnList').innerHTML=D.bonus.map((b,i)=>'<div class="bi rv'+(b.ok?' ok':'')+'" style="--d:'+i+'"><b>'+b.n+'</b><span class="s">'+b.st+'</span><p>'+b.t+'</p></div>').join('');
 const term=$('#term'), G=D.gas; let tab='log', typed=false, timer=0;
 function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
 function shell(){ term.innerHTML='<div class="term-b"><span>Google Apps Script</span><div class="tabs"><button data-t="code" class="'+(tab==='code'?'on':'')+'">testWithoutApiKey.gs</button><button data-t="log" class="'+(tab==='log'?'on':'')+'">실행 로그</button></div><button class="cp" id="cpCode">코드 복사</button></div><pre id="termPre"></pre>'; }
 function draw(typing){
  shell(); const pre=$('#termPre'); clearInterval(timer);
  if(tab==='code'){ pre.textContent=G.code; return }
  const lines=G.log.map(r=>(r[0]?'<span class="ln-n">'+r[0]+'</span>  <span class="'+(r[1]==='Notice'?'ln-n':'ln-i')+'">'+r[1].padEnd(7)+'</span>':'                        ')+(/error|401/i.test(r[2])?'<span class="ln-e">'+esc(r[2])+'</span>':esc(r[2])));
  if(!typing||reduced){ pre.innerHTML=lines.join('\n'); return }
  let i=0; pre.innerHTML='<span class="cursor"></span>'; timer=setInterval(()=>{ i++; pre.innerHTML=lines.slice(0,i).join('\n')+'\n<span class="cursor"></span>'; if(i>=lines.length){clearInterval(timer); pre.innerHTML=lines.join('\n');} },280);
 }
 term.addEventListener('click',e=>{ const b=e.target.closest('[data-t]'); if(b){ tab=b.dataset.t; draw(false); return } if(e.target.id==='cpCode') copy(G.code,'Apps Script 코드를 복사했습니다'); });
 draw(false);
 const to=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting&&!typed){ typed=true; draw(true); to.disconnect(); } }),{threshold:.5}); to.observe(term);
})();

/* lightbox */
(function(){
 const lb=$('#lb'), inn=$('#lbIn');
 window.__lb=(src,cap)=>{ inn.innerHTML='<img src="'+src+'" alt="">'; $('#lbCap').textContent=cap||''; lb.classList.add('open'); };
 window.__lbNode=(node,cap)=>{ inn.innerHTML=''; inn.appendChild(node); $('#lbCap').textContent=cap||''; lb.classList.add('open'); };
 const close=()=>lb.classList.remove('open');
 $('#lbX').onclick=close; lb.addEventListener('click',e=>{ if(e.target===lb) close() });
 window.__lbClose=close; window.__lbOpen=()=>lb.classList.contains('open');
})();

/* presentation mode + keys */
(function(){
 const order=['top','demo','mission','identity','story','versions','making','log','bonus','book'];
 const btn=$('#presBtn');
 function pres(on){ document.body.classList.toggle('present',on); btn.setAttribute('aria-pressed',on); btn.textContent=on?'발표 모드 끄기':'발표 모드'; }
 btn.onclick=()=>pres(!document.body.classList.contains('present'));
 const go=d=>{ const i=Math.max(0,Math.min(order.length-1,order.indexOf(window.__cur||'top')+d)); const t=$('#'+order[i]); if(t) t.scrollIntoView({behavior:reduced?'auto':'smooth'}) };
 addEventListener('keydown',e=>{
  if(e.target.matches('input,textarea,select')||e.metaKey||e.ctrlKey||e.altKey) return;
  if(e.key==='Escape'){ if(window.__lbOpen()) window.__lbClose(); return }
  if(window.__lbOpen()) return;
  if(e.key==='p'||e.key==='P'){ btn.click(); return }
  const inBook=window.Book&&window.Book.visible();
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   if(inBook){ e.preventDefault(); window.Book.flip(e.key==='ArrowRight'?1:-1); return }
   if(document.body.classList.contains('present')){ e.preventDefault(); go(e.key==='ArrowRight'?1:-1) }
  }
  if(document.body.classList.contains('present')&&(e.key==='PageDown'||e.key==='PageUp')){ e.preventDefault(); go(e.key==='PageDown'?1:-1) }
 });
})();
})();
