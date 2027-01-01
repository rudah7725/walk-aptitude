{
const W=self.WALK,$=document.getElementById('app'),VER=self.WALK_VER||'1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const rich=s=>s&&s.h?s.h:esc(s).replace(/%(?=[가-힣])/g,'%\u2060').replace(/\{([^{}\/]+)\/([^{}\/]+)\}/g,'<span class="fr"><i>$1</i><i>$2</i></span>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const px=p=>!Array.isArray(p)?WFIG.svg(p):`<svg class="px" viewBox="-1 -1 62 62" width="120" role="img" aria-label="${p.map(r=>[...r].map(c=>c==='1'?'검정':'흰색').join(' ')).join(', ')}"><rect width="60" height="60" fill="#fff"/>${p.map((r,y)=>[...r].map((c,x)=>`<rect x="${x*20}" y="${y*20}" width="20" height="20" fill="${c==='1'?'#1a1a1c':'#fff'}" stroke="#77777f"/>`).join('')).join('')}</svg>`;
function chart(b){const w=390,H=230,l=8,t=26,bt=30,all=b.s.flatMap(s=>s.v),mx=Math.max(...all,0)*1.08,mn=Math.min(...all,0)*1.15,y=v=>t+(mx-v)/(mx-mn)*(H-t-bt),g=(w-16)/b.x.length;let m='';const T=(x,y,v)=>`<text x="${x}" y="${y}" text-anchor="middle">${esc(v.toLocaleString())}</text>`;
 b.s.forEach((s,i)=>{const col=`var(--s${i%3+1})`;if(b.type==='line'){const p=s.v.map((v,j)=>[l+g*(j+.5),y(v)]);m+=`<polyline points="${p.join(' ')}" fill="none" stroke="${col}" stroke-width="2.5"/>`+p.map((q,j)=>`<circle cx="${q[0]}" cy="${q[1]}" r="4.5" fill="${col}"/>`+T(q[0],q[1]-10,s.v[j])).join('')}else{const bw=Math.min(46,g*.76/b.s.length);s.v.forEach((v,j)=>{const x=l+g*(j+.5)+(i-b.s.length/2)*bw+1,a=Math.min(y(v),y(0)),h=Math.abs(y(v)-y(0));m+=`<rect x="${x}" y="${a}" width="${bw-2}" height="${h}" rx="3" fill="${col}"/>`+T(x+bw/2-1,v<0?a+h+14:a-6,v)})}});
 return`<div class="ch"><div class="cap">${esc(b.cap)}<span>${b.unit?'단위: '+esc(b.unit):''}</span></div><svg viewBox="0 0 ${w} ${H}" role="img" aria-label="${esc(b.cap)}"><line x1="8" x2="${w-8}" y1="${y(0)}" y2="${y(0)}" stroke="var(--grid)"/>${m}${b.x.map((x,j)=>`<text class="ax" x="${l+g*(j+.5)}" y="${H-8}" text-anchor="middle">${esc(x)}</text>`).join('')}</svg></div>`}
const BL={box9:b=>`<div class="b9">${b.v.map(x=>`<div>${x?px(x):'?'}</div>`).join('')}</div>`,say:b=>`<ul class="say">${b.v.map(([w,t])=>`<li><i>${w}</i><span>${esc(t)}</span></li>`).join('')}</ul>`,box:b=>`<div class="box">${b.items.map(x=>`<p>${rich(x)}</p>`).join('')}</div>`,rule:b=>`<div class="rule">${b.v.map(([a,t])=>`<div><span>${a}</span><b>${esc(t)}</b></div>`).join('')}</div>`,px:b=>`<div class="pxs">${b.v.map(px).join(b.arrow?'<b>→</b>':'')}</div>`,seq:b=>`<div class="sq">${b.v.map(x=>`<span>${rich(x)}</span>`).join('')}</div>`,chart,
 table:b=>`<div class="tb"><div class="cap">${esc(b.cap)}<span>${b.unit?'단위: '+esc(b.unit):''}</span></div><table><thead><tr>${b.head.map(h=>`<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${typeof c==='number'?c.toLocaleString():rich(c)}</td>`:`<th>${rich(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>${b.foot?`<p class="sm dim">${rich(b.foot)}</p>`:''}</div>`};
const opt=o=>o.px?px(o.px):o.t?`${esc(o.t)}<small>${esc(o.s)}</small>`:rich(o);

/* 기록은 이 휴대폰에만 저장한다 */
const KEY='walk-apt-1',DEF={st:{},day:{},wrong:[],set:{len:0,z:1}};
let D;try{D=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'));D.set={...DEF.set,...D.set}}catch{D=structuredClone(DEF)}
// 2027-01-01에 합친 유형: 예전 기록과 오답을 새 이름으로 옮긴다
for(const[a,b]of[['prop.concl','prop.gsat'],['prop.prem','prop.gsat'],['prop.chain','prop.skct'],['prop.cant','prop.skct'],...['rot','inv','io','add','diag'].map(t=>['fig.'+t,'fig.gsat']),...['frac','pct','grow','share','sig','mul'].map(t=>['sd.'+t,'sd.quick']),...['read','all','calc'].map(t=>['sd.'+t,'sd.solve'])]){const o=D.st[a];if(o){const n=D.st[b]||{n:0,c:0,ms:0};D.st[b]={...o,...n,n:n.n+o.n,c:n.c+o.c,ms:n.ms+o.ms};delete D.st[a]}for(const w of D.wrong)if(w.q?.k===a)w.q.k=b}
D.wrong=D.wrong.filter(w=>W.MAP[w.q?.k]);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
const day=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,0)+'-'+String(d.getDate()).padStart(2,0)};
const sum=ids=>ids.reduce((a,i)=>{const s=D.st[i];if(s){a.n+=s.n;a.c+=s.c;a.ms+=s.ms}return a},{n:0,c:0,ms:0}),pc=s=>Math.round(s.c/s.n*100);
const live=k=>W.SKILL.find(s=>s.id===k);
const look=()=>{document.documentElement.style.setProperty('--z',D.set.z)};look();

// 유형이 나오는 시험. 암산 카드는 두 시험 계산에 모두 쓰인다
const EX={tf:'GS',prop:'GS',card:'GS',code:'G',fig:'G',sm:'GS',sd:'GS',ss:'S'},
exm=e=>`<span class="ex">${e.includes('G')?'<em>GSAT</em>':''}${e.includes('S')?'<em class="s">SKCT</em>':''}</span>`;
// 밀리초까지 보이는 시간. 1분이 넘으면 1:05.123
const tf3=ms=>{const t=Math.max(0,Math.round(ms)),m=Math.floor(t/60000),s=(t%60000/1000).toFixed(3);return m?`${m}:${s.padStart(6,0)}`:s},sec3=ms=>tf3(ms)+(ms<59999.5?'초':'');
const now=()=>performance.now()-run.t-run.hid;
let raf=0;const tick=()=>{raf=0;const e=document.getElementById('tm');if(!e||!run||run.done||run.pick!=null||run.peek)return;e.textContent=tf3(now());raf=requestAnimationFrame(tick)};
let tab='home',sk='',run=null,lock=null;
const wake=async x=>{try{if(x&&!lock&&navigator.wakeLock){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>lock=null)}else if(!x&&lock){await lock.release();lock=null}}catch{}};

/* ───── 첫 화면 ───── */
const tabs=()=>`<nav class="tabs" aria-label="메뉴">${[['home','연습'],['wrong','오답'],['log','기록'],['set','설정']].map(([k,n])=>`<button data-a="tab" data-v="${k}"${tab===k?' aria-current="page"':''}>${n}${k==='wrong'&&D.wrong.length?` <b>${D.wrong.length}</b>`:''}</button>`).join('')}</nav>`;
const stat=(s)=>s.n?`<div class="n${s.n>=8&&pc(s)<70?' weak':''}">${pc(s)}%<small>${(s.ms/s.n/1000).toFixed(1)}초</small></div>`:'<div class="n"><small>아직 안 풂</small></div>';
// 3x3 첫 화면의 그림. 가운데 칸은 비워 둔다
const GL={tf:'A↔B',prop:'P→Q',card:'<span class="fr"><i>3</i><i>8</i></span>',code:'A+4',fig:`<svg width="36" height="36" viewBox="0 0 36 36">${[[0,0,1],[1,0,0],[2,0,1],[0,1,0],[1,1,1],[2,1,1],[0,2,0],[1,2,0],[2,2,1]].map(([x,y,f])=>`<rect x="${1+x*11.3}" y="${1+y*11.3}" width="11.3" height="11.3" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.4"/>`).join('')}</svg>`,sm:'x = ?',sd:'<svg width="38" height="34" viewBox="0 0 38 34"><path d="M2 32h34M8 32V20M16 32V12M24 32V16M32 32V4" fill="none" stroke="currentColor" stroke-width="5"/></svg>',ss:'2, 4, 8'};
function home(){const t=D.day[day()]||[0,0];return`<div class="pg hm"><h1>걷는 인적성</h1><p class="dim">${t[0]?`오늘 ${t[0]}문제, ${Math.round(t[1]/t[0]*100)}% 맞음`:'종이 없이 한 손으로 풀기'}</p>
 <div class="g9">${[...W.SKILL.slice(0,4),null,...W.SKILL.slice(4)].map(s=>{if(!s)return'<div></div>';const r=sum(s.subs.map(x=>x.id));return`<button data-a="sk" data-v="${s.id}">${exm(EX[s.id])}<i aria-hidden="true">${GL[s.id]}</i><b>${s.name}</b><small class="${r.n>=8&&pc(r)<70?'weak':''}">${r.n?`${pc(r)}%, ${(r.ms/r.n/1000).toFixed(1)}초`:'시작 전'}</small></button>`}).join('')}</div></div>${tabs()}`}
// 세부 유형을 누르면 그 유형만 바로 시작한다
function skill(){const s=live(sk);let g='';return`<div class="pg"><button class="back" data-a="tab" data-v="home">← 유형 목록</button><h1>${s.name}</h1><ul class="list" style="margin-top:8px">${s.subs.map(x=>{const r=sum([x.id]),h=x.g!==g?`<li class="hd"><h2>${g=x.g}</h2></li>`:'';return`${h}<li><button data-a="go" data-v="${x.id}"><div><b>${x.name}</b></div>${r.n?stat(r):'<div class="n"><small>시작 전</small></div>'}</button></li>`}).join('')}</ul></div>${tabs()}`}
function wrong(){return`<div class="pg"><h1>오답</h1><p class="dim">유형을 누르면 그 유형의 틀린 문제만 다시 풉니다. 두 번 이어서 맞히면 빠집니다.</p>${D.wrong.length?`<ul class="list" style="margin-top:10px">${Object.entries(D.wrong.reduce((a,w)=>(a[w.q.k]=(a[w.q.k]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<li><button data-a="redo" data-v="${k}"><div><b>${W.MAP[k].n}</b><small>${W.MAP[k].sn}</small></div><div class="n">${n}<small>문제</small></div></button></li>`).join('')}</ul>`:'<div class="note">지금은 남은 오답이 없습니다.</div>'}</div>${tabs()}`}
function log(){const a=sum(Object.keys(W.MAP)),L=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return[d,(D.day[day(d)]||[0])[0]]}),mx=Math.max(1,...L.map(x=>x[1])),wk=Object.keys(W.MAP).filter(id=>!W.MAP[id].old).map(id=>[id,sum([id])]).filter(([,s])=>s.n>=5).sort((x,y)=>x[1].c/x[1].n-y[1].c/y[1].n).slice(0,6);
 return`<div class="pg"><h1>기록</h1>${a.n?`<div class="kp"><div><span>푼 문제</span><b>${a.n.toLocaleString()}</b></div><div><span>정답률</span><b>${pc(a)}<small>%</small></b></div><div><span>평균</span><b>${(a.ms/a.n/1000).toFixed(1)}<small>초</small></b></div></div><h2>최근 7일</h2><div class="days">${L.map(([d,n])=>`<div>${n||''}<i style="height:${n/mx*70}px"></i>${'일월화수목금토'[d.getDay()]}</div>`).join('')}</div>${wk.length?`<h2>정답률이 낮은 것</h2><ul class="list">${wk.map(([id,s])=>`<li><button data-a="go" data-v="${id}"><div><b>${W.MAP[id].n}</b><small>${W.MAP[id].sn}, ${s.n}문제</small></div>${stat(s)}</button></li>`).join('')}</ul>`:''}`:'<div class="note">문제를 풀면 정답률과 시간이 여기에 쌓입니다.</div>'}</div>${tabs()}`}
const seg=(k,n,o)=>`<div class="fld"><span>${n}</span><div class="seg">${o.map(([v,l])=>`<button data-a="set" data-k="${k}" data-v="${v}" aria-pressed="${String(D.set[k])===String(v)}">${l}</button>`).join('')}</div></div>`;
let off='';
function sets(){const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;return`<div class="pg"><h1>설정</h1>${seg('len','한 번에 푸는 양',[[10,'10문제'],[20,'20문제'],[0,'계속']])}${seg('z','글자 크기',[[.9,'작게'],[1,'보통'],[1.15,'크게']])}
 <div class="note"><b>오프라인</b><p>${off||'이 화면에서는 오프라인 저장이 켜지지 않았습니다.'}</p></div>${app?'':'<div class="note"><b>홈 화면에 추가</b><ol><li>아이폰: Safari에서 공유 버튼, "홈 화면에 추가"</li><li>안드로이드: Chrome 메뉴, "홈 화면에 추가"</li></ol></div>'}
 <h2>기록</h2><p class="sm dim">기록은 이 기기에만 저장됩니다.</p><button class="sub" data-a="wipe" style="text-align:left;color:var(--red)">${arm?'한 번 더 누르면 모두 지웁니다':'기록 모두 지우기'}</button><p class="sm dim" style="margin-top:14px">버전 ${esc(VER)}</p></div>${tabs()}`}
let arm=0;

/* ───── 풀기 ───── */
// 누른 세부 유형 하나만 낸다. 최근 여덟 문제와 똑같은 것은 다시 뽑는다
function fresh(){let q,k;for(let i=0;i<30;i++){q=W.make(run.id);k=JSON.stringify([q.stem,q.body]);if(!run.seen.includes(k))break}run.seen=[...run.seen,k].slice(-8);return q}
function start(o){run={n:0,c:0,ms:0,again:[],seen:[],len:+D.set.len,...o};wake(1);try{navigator.storage?.persist?.()}catch{}next()}
function next(){if(run.pick!=null&&performance.now()-run.at<300)return;if(run.len&&run.n>=run.len||run.list&&!run.list.length&&!run.again.length)return finish();
 const i=run.again.findIndex(x=>x.at<=run.n||run.list&&!run.list.length);run.q=i>=0?run.again.splice(i,1)[0].q:run.list?run.list.shift():fresh();run.pick=null;run.peek=0;run.t=performance.now();run.hid=0;render()}
function answer(v){if(!run||run.pick!=null||run.peek||run.done)return;const q=run.q,raw=now(),ms=Math.min(raw,90000),ok=v===q.a;run.raw=raw;run.pick=v;run.bk=JSON.stringify([D.st[q.k]||null,D.day[day()]||null,D.wrong]);run.pv=[run.n,run.c,run.ms];
 const s=D.st[q.k]??={n:0,c:0,ms:0,r:''};s.n++;s.c+=ok;s.ms+=Math.round(ms);s.r=((s.r||'')+(ok?1:0)).slice(-20);const d=D.day[day()]??=[0,0];d[0]++;d[1]+=ok;
 run.n++;run.c+=ok;run.ms+=ms;const key=JSON.stringify(q),w=D.wrong.findIndex(x=>JSON.stringify(x.q)===key);
 if(ok){if(w>=0&&++D.wrong[w].ok>=2)D.wrong.splice(w,1)}else{if(w>=0)D.wrong[w].ok=0;else D.wrong.unshift({q,ok:0});D.wrong=D.wrong.slice(0,200);run.again.push({q,at:run.n+4})}
 run.at=performance.now();save();run.prev={q,v,ms:raw};run.best=ok?Math.min(run.best??1e9,raw):run.best;render()}
// 걷다가 잘못 눌렀을 때: 방금 답을 기록에서 지우고 다시 고른다
function undo(){const q=run.q,[s,d,w]=JSON.parse(run.bk);if(s)D.st[q.k]=s;else delete D.st[q.k];if(d)D.day[day()]=d;else delete D.day[day()];D.wrong=w;[run.n,run.c,run.ms]=run.pv;run.again=run.again.filter(x=>x.q!==q);run.pick=null;run.prev=null;run.t=performance.now();run.hid=0;save();render()}
function finish(){wake(0);if(!run.n){run=null;return render()}run.done=1;render()}
const stepv=s=>`<div class="stp">${s.v.map((x,i)=>`${i?`<span>${i===s.v.length-1?(s.t?`<small>${s.t}</small>`:'')+'→':'+'}</span>`:''}${WFIG.svg(...x)}`).join('')}</div>`;
const head=(q,v,ms)=>`<h3 class="${v===q.a?'o':'x'}">${v===q.a?'정답':v===-1?'답은 이것':'오답'}${ms==null?'':`<span>${sec3(ms)}</span>`}</h3><div class="all" style="--c:${q.o.every(o=>typeof o==='string'&&!o.includes('{'))&&(q.cols||1)===1?Math.max(...q.o.map(o=>o.length))<7?q.o.length:Math.max(...q.o.map(o=>o.length))<13?2:1:Math.min(q.cols||1,q.o.length)}"${q.o[0].px?' data-px':''}>${q.o.map((o,i)=>`<div class="${i===q.a?'r':i===v?'w':''}">${q.step?`<em>${'①②③④⑤'[i]}</em>`:''}${opt(o)}${i===q.a?'<u>정답</u>':i===v?'<u>내 답</u>':''}</div>`).join('')}</div>`;
const sheet=(q,v,ms)=>`<div class="ans${q.step?' fig':''}">${q.step?'':head(q,v,ms)}<h4>30초 풀이</h4>${q.cue?`<div class="cue">${rich(q.cue)}</div>`:''}<ul>${q.fast.map(x=>`<li>${rich(x)}</li>`).join('')}</ul>${q.step?stepv(q.step)+`<ul><li>${rich(q.end)}</li></ul>`:''}${q.trap?`<p class="tr">${rich(q.trap)}</p>`:''}${q.why?`<h2>선지별</h2><ul class="why">${q.why.map((x,i)=>`<li>${i+1}. ${rich(x)}</li>`).join('')}</ul>`:''}</div>`;
const body=q=>`<p class="kind">${W.MAP[q.k].sn}${W.MAP[q.k].n===W.MAP[q.k].sn?'':', '+W.MAP[q.k].n}</p><div class="st${q.big?' big':''}">${rich(q.stem)}</div>${(q.body||[]).map(b=>BL[b.k]?.(b)||'').join('')}`;
function play(){const p=run.peek?run.prev:null,q=p?p.q:run.q,v=p?p.v:run.pick,ok=v===q.a,show=p||v!=null,c=q.cols||1;
 return`<div class="top"><button data-a="end" aria-label="그만하기">끝내기</button><span><b id="tm" role="timer" aria-live="off">${tf3(p?p.ms:v!=null?run.raw:now())}</b><small>${run.len?`${Math.min(run.n+(run.pick==null?1:0),run.len)} / ${run.len}`:run.list?`남은 ${run.list.length+run.again.length+(run.pick==null?1:0)}문제`:`${run.n}문제 중 ${run.c} 맞음`}</small></span><button data-a="peek"${run.prev&&run.pick==null&&!p?'':' style="visibility:hidden"'}>직전 풀이<small>${run.prev?sec3(run.prev.ms):''}</small></button></div><div class="prog"><i style="width:${run.len?run.n/run.len*100:0}%"></i></div>
 <div class="q${show?' sh':''}"><div class="in"><div class="qp"><div class="qb">${show&&q.step?`<div class="fg">${BL.box9(q.body[0])}<div>${head(q,v,p?p.ms:run.raw)}</div></div>`:body(q)}</div></div>${show?sheet(q,v,p?p.ms:run.raw):''}</div></div>
 ${show?`<div class="foot">${p?'<button class="main" data-a="unpeek">돌아가기</button>':ok?'<button class="main" data-a="next">다음</button>':`<div class="two"><button class="sub" data-a="undo">${v===-1?'다시 풀기':'잘못 눌렀어요'}</button><button class="main" data-a="next">다음</button></div>`}</div>`:
 `<div class="os${c===1?' tall':''}" data-c="${c}"${q.o[0].px?' data-px':''}${q.step?' data-b9':''}${q.fbig||q.k.startsWith('sm.e')?' data-f':''} style="--c:${c===5?Math.min(5,q.o.some(o=>String(o).length>6)?3:5):c}">${q.o.map((o,i)=>`<button data-a="ans" data-v="${i}">${q.step?`<em>${'①②③④⑤'[i]}</em>`:''}${opt(o)}</button>`).join('')}<button class="skip" data-a="ans" data-v="-1">모르겠음</button></div>`}`}
function result(){return`<div class="pg"><h1>${run.n}문제 중 ${run.c}문제 맞음</h1><div class="kp"><div><span>정답률</span><b>${Math.round(run.c/run.n*100)}<small>%</small></b></div><div><span>한 문제 평균</span><b>${(run.ms/run.n/1000).toFixed(3)}<small>초</small></b></div></div>${run.best!=null?`<p class="dim" style="margin-top:12px">가장 빨리 맞힌 문제 ${sec3(run.best)}, 푸는 데 쓴 시간 모두 ${sec3(run.ms)}</p>`:''}${run.again.length?`<div class="note">방금 틀린 문제는 오답에 담아 두었습니다. 남은 오답은 ${D.wrong.length}문제입니다.</div>`:''}</div><div class="foot"><button class="main" data-a="more">${run.list?'오답 목록으로':'한 번 더'}</button>${run.list?'':'<button class="sub" data-a="quit">다른 유형 고르기</button>'}</div>`}

// 풀이를 볼 때 문제도 보이게: 조금씩 줄여 보고, 안 되면 문제 칸과 풀이 칸으로 나눈다
const fit=n=>{for(const[f,g]of[[1,1],[.92,1],[.85,.95],[.78,.92]]){n.style.setProperty('--f',f);n.style.setProperty('--g',g);if(n.scrollHeight<=n.clientHeight+1)return}n.style.setProperty('--f',.85);n.classList.add('split')};
addEventListener('resize',()=>{const n=$.querySelector('.q.sh');if(n){n.classList.remove('split');fit(n)}});
let shown='';
function render(){const pg=$.querySelector('.pg,.q'),key=run?'r'+run.n+!!run.peek+(run.pick??''):tab+sk,keep=key===shown?pg?.scrollTop:0;shown=key;$.innerHTML=run?run.done?result():play():sk?skill():{home,wrong,log,set:sets}[tab]();const n=$.querySelector('.pg,.q');if(!n)return;
 if(run&&n.classList.contains('sh'))fit(n);else if(keep)n.scrollTop=keep;if(run&&!raf)tick()}
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const A={tab:v=>{tab=v;sk='';arm=0},sk:v=>{const s=live(v).subs;if(s.length===1)A.go(s[0].id);else sk=v},go:v=>{sk=live(W.MAP[v].s).subs.length>1?W.MAP[v].s:'';if(tab!=='log')tab='home';start({id:v})},redo:v=>start({id:v,list:shuf(D.wrong.filter(x=>x.q.k===v).map(x=>x.q)),len:0}),
 ans:v=>answer(+v),next,undo,peek:()=>{run.peek=1;run.pk=performance.now()},unpeek:()=>{run.peek=0;run.hid+=performance.now()-run.pk},end:finish,more:()=>run.list?(run=null):start({id:run.id}),quit:()=>{run=null},
 set:(v,b)=>{D.set[b.dataset.k]=+v;save();look()},wipe:()=>{if(arm){D={...structuredClone(DEF),set:D.set};save();arm=0}else arm=1}};
const SELF=['go','redo','ans','next','undo','end'];
$.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;A[b.dataset.a](b.dataset.v,b);if(!SELF.includes(b.dataset.a))render()});
addEventListener('keydown',e=>{if(!run||run.done||e.metaKey||e.ctrlKey)return;if(/^[1-5]$/.test(e.key)&&run.pick==null&&+e.key<=run.q.o.length)answer(e.key-1);else if(e.key==='Enter'&&run.pick!=null&&e.target.tagName!=='BUTTON')next()});
let hideAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hideAt=performance.now();else{if(run&&hideAt)run.hid+=performance.now()-hideAt;if(run&&!run.done)wake(1)}});
render();
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)&&!self.WALK_NOSW){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{off='저장이 끝났습니다. 인터넷이 없어도 열리고 풀 수 있습니다.';if(tab==='set'&&!run&&!sk)render()}).catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had)return;off='새 버전을 받았습니다. 앱을 완전히 닫았다가 다시 열면 적용됩니다.';if(tab==='set'&&!run&&!sk)render()})}
self.WALK_T={get run(){return run},get D(){return D},body,sheet};
}
