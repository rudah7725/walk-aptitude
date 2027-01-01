// 걸으면서 푸는 문제 생성기. 문제 모양: {stem, body?, o:[글 또는 {px}], a, cue, fast:[...], trap?, cols?}
// 글 안의 {a/b}는 분수, **굵게**. 정답은 식이 아니라 전수 확인으로 하나뿐인지 검산한다(need).
{
const I=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[I(0,a.length-1)],SH=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=I(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const need=x=>{if(!x)throw 0},c=n=>(+n.toFixed(4)).toLocaleString('en-US',{maximumFractionDigits:4}),near=(a,b)=>Math.abs(a-b)<1e-6*Math.max(1,Math.abs(a),Math.abs(b));
const key=x=>typeof x==='string'?x:JSON.stringify(x);
// 정답과 오답 후보에서 n지선다. 같은 글이 겹치면 버린다
const mc=(right,wrong,n=4)=>{const W=[];for(const w of wrong)if(key(w)!==key(right)&&!W.some(x=>key(x)===key(w)))W.push(w);need(W.length>=n-1);const o=SH([right,...W.slice(0,n-1)]);return{o,a:o.findIndex(x=>key(x)===key(right))}};
const nums=(v,W,f=c)=>{// 정답이 몇 번째로 큰지를 먼저 뽑아 가운데로 몰리지 않게 한다
 const z=[...new Set(W.filter(x=>x>0&&!near(x,v)))],lo=z.filter(x=>x<v),hi=z.filter(x=>x>v);need(z.length>=3);let k=I(0,3);while(k>lo.length||3-k>hi.length)k=(k+1)%4;const V=[v,...lo.slice(0,k),...hi.slice(0,3-k)].sort((a,b)=>a-b);return{o:V.map(f),a:V.indexOf(v)}};
const bat=w=>{const s=String(w),x=s.charCodeAt(s.length-1);return x>=44032&&x<55204?(x-44032)%28>0:/[013678LMNR]$/.test(s)},j=(w,a,b)=>w+(bat(w)?a:b);

/* ───── 참·거짓 관계 ───── */
const WHO=['A','B','C','D','E'];
const CASE=[['범인은','범인이'],['당첨자는','당첨자가'],['지각한 사람은','지각한 사람이'],['반장은','반장이']];
const stm=(t,X,cs,me)=>{const n=X.map(x=>x===me?'나':x),l=n.join(', ');return t==='is'?X.length===1?me===X[0]?`${cs[0]} 나다.`:`${cs[0]} ${j(X[0],'이다','다')}.`:`${cs[0]} ${n[0]} 아니면 ${n.slice(1).join(', ')}이다.`.replace(/([^BDE])이다/,(_,x)=>x+(bat(x)?'이다':'다')).replace(/([BDE])이다/,'$1다'):`${n.length===1&&n[0]==='나'?'나는':j(l,'은','는')} ${cs[1]} 아니다.`};
const set=(t,X,all)=>all.filter(w=>X.includes(w)===(t==='is'));
const REL=['같은 편','반대 편','둘 다 참은 불가능','둘 다 거짓은 불가능'],RSUB=['참·거짓이 늘 같다','정확히 하나만 참이다','둘 다 거짓은 가능','둘 다 참은 가능'];
const relOf=(S,T,all)=>{const s=new Set(all.map(w=>+S.includes(w)+''+ +T.includes(w))),h=x=>s.has(x);return!h('10')&&!h('01')?0:!h('11')&&!h('00')?1:!h('11')?2:!h('00')?3:-1};
const TF={
rel(){const cs=P(CASE),[p,q]=SH(WHO).slice(0,2).sort(),want=I(0,3);
 if(Math.random()<.16){const l=Math.random()<.5;const r=l?1:0;return{stem:'두 사람의 관계는?',body:[{k:'say',v:[[p,`${q}의 말은 ${l?'거짓':'참'}이다.`]]}],o:REL.map((t,i)=>({t,s:RSUB[i]})),a:r,cols:2,cue:'"거짓"이라고 하면 반대 편, "참"이라고 하면 같은 편',fast:[l?`${p}가 참이면 ${q}는 거짓, ${p}가 거짓이면 ${q}는 참. 늘 **하나만 참**`:`${p}가 참이면 ${q}도 참, ${p}가 거짓이면 ${q}도 거짓. **같은 편**`]}}
 for(let i=0;i<400;i++){const mk=()=>[P(['is','is','not']),SH(WHO).slice(0,P([1,1,2]))],s=mk(),t=mk(),S=set(...s,WHO),T=set(...t,WHO);if(s[0]===t[0]&&key([...s[1]].sort())===key([...t[1]].sort()))continue;if(s[0]==='is'&&s[1].includes(p)||t[0]==='is'&&t[1].includes(q))continue;
  s[1].sort();t[1].sort();const r=want===0?i<200?-2:relOf(S,T,WHO):relOf(S,T,WHO);
  if(want===0){// 같은 뜻을 다르게 말한 짝은 드물어 직접 만든다
   const X=SH(WHO.filter(x=>x!==p)).slice(0,2).sort(),Y=WHO.filter(x=>!X.includes(x));return pack(p,q,cs,['is',X],['not',Y],0)}
  if(r===want)return pack(p,q,cs,s,t,r)}throw 0},
side(){const N=SH(['A','B','C','D']),three=Math.random()<.45,n=three?3:4,X=N.slice(0,n).sort();
 for(let z=0;z<200;z++){const side=Object.fromEntries(X.map(x=>[x,I(0,1)])),to=X.map(x=>P(X.filter(y=>y!==x))),L=X.map((x,i)=>[x,to[i],side[x]===side[to[i]]]);
  const use=three?L.slice(0,2):L,seen=new Set([X[0]]);for(let k=0;k<4;k++)for(const[a,b]of use){if(seen.has(a))seen.add(b);if(seen.has(b))seen.add(a)}if(seen.size<n)continue;
  const A=X.filter(x=>side[x]),B=X.filter(x=>!side[x]),body=[{k:'say',v:use.map(([a,b,s])=>[a,`${b}의 말은 ${s?'참':'거짓'}이다.`])}],how=use.map(([a,b,s])=>`${a} ${s?'=':'↔'} ${b}`).join(', ');
  if(three){const[a,b]=SH(X).slice(0,2).sort();if(use.some(([x,y])=>key([x,y].sort())===key([a,b])))continue;const s=side[a]===side[b];return{stem:`${a}와 ${b}는 어떤 관계인가?`,body,o:[{t:'같은 편',s:RSUB[0]},{t:'반대 편',s:RSUB[1]}],a:s?0:1,cols:2,cue:'"거짓"은 편이 바뀌고 "참"은 그대로',fast:[how,`"거짓"이 ${use.filter(x=>!x[2]).length}번 나온다. ${s?'짝수 번이면 제자리라':'홀수 번이면 뒤집혀서'} **${s?'같은 편':'반대 편'}**`]}}
  const one=A.length===1?A:B.length===1?B:null;if(!one)continue;
  return{stem:'네 명 중 거짓말을 하는 사람이 한 명이라면 누구인가?',body,o:X,a:X.indexOf(one[0]),cols:4,cue:'"거짓"은 반대 편, "참"은 같은 편으로 갈라 보기',fast:[how,`편을 가르면 ${X.filter(x=>x!==one[0]).join(', ')} / ${one[0]}. 혼자인 쪽이 거짓이므로 **${one[0]}**`]}}throw 0},
who(){const cs=P(CASE),X=['A','B','C','D'];for(let z=0;z<3000;z++){const S=X.map(x=>{const t=P(['is','not','not']),Y=SH(t==='is'?X.filter(y=>y!==x):X).slice(0,P([1,1,2])).sort();return[t,Y]}),T=S.map(s=>set(...s,X));if(new Set(S.map(key)).size<4)continue;
  const pairs=[];for(let i=0;i<4;i++)for(let k=i+1;k<4;k++)if(relOf(T[i],T[k],X)===1)pairs.push([i,k]);if(pairs.length!==1)continue;const[i,k]=pairs[0],r=[0,1,2,3].filter(m=>m!==i&&m!==k),U=T[r[0]].filter(w=>T[r[1]].includes(w));if(U.length!==1)continue;
  const ok=X.filter(w=>T.filter(t=>!t.includes(w)).length===1);need(ok.length===1&&ok[0]===U[0]);
  return{stem:`네 명 중 한 명만 거짓말을 한다. ${cs[0]} 누구인가?`,body:[{k:'say',v:S.map((s,m)=>[X[m],stm(...s,cs,X[m])])}],o:X,a:X.indexOf(U[0]),cols:4,cue:'반대 편인 두 명부터 찾기. 거짓은 그 둘 중 한 명',fast:[`${X[i]}와 ${X[k]}가 반대 편이므로 ${X[r[0]]}와 ${X[r[1]]}는 모두 참`,`${X[r[0]]}의 말로 남는 사람은 ${T[r[0]].join(', ')}, ${X[r[1]]}의 말로 남는 사람은 ${T[r[1]].join(', ')}`,`겹치는 사람은 **${U[0]}**`]}}throw 0}};
function pack(p,q,cs,s,t,r){const S=set(...s,WHO),T=set(...t,WHO);need(relOf(S,T,WHO)===r);const end=['두 묶음이 똑같으므로 **같은 편**','겹치지 않고 합치면 전부이므로 **반대 편**',`겹치는 사람이 없어 **둘 다 참은 불가능**. ${WHO.filter(w=>!S.includes(w)&&!T.includes(w)).join(', ')}라면 둘 다 거짓이다`,`빠진 사람이 없어 **둘 다 거짓은 불가능**. ${S.filter(w=>T.includes(w)).join(', ')}라면 둘 다 참이다`][r];
 return{stem:'A~E 중 한 명만 해당한다. 두 말의 관계는?',body:[{k:'say',v:[[p,stm(...s,cs,p)],[q,stm(...t,cs,q)]]}],o:REL.map((x,i)=>({t:x,s:RSUB[i]})),a:r,cols:2,cue:'각 말이 참이 되는 사람을 적고 겹치는지 보기',fast:[`${p}의 말이 참인 경우: ${S.join(', ')}`,`${q}의 말이 참인 경우: ${T.join(', ')}`,end]}}

/* ───── 명제 ───── */
// 낱말: [긍정 명사구, 부정 명사구, 긍정 서술, 부정 서술, 줄임말]
const PW=[['커피를 마시는','커피를 마시지 않는','커피를 마신다','커피를 마시지 않는다','커피'],['운동을 하는','운동을 하지 않는','운동을 한다','운동을 하지 않는다','운동'],['책을 읽는','책을 읽지 않는','책을 읽는다','책을 읽지 않는다','책'],['일찍 일어나는','일찍 일어나지 않는','일찍 일어난다','일찍 일어나지 않는다','일찍 기상'],['영어를 잘하는','영어를 잘하지 못하는','영어를 잘한다','영어를 잘하지 못한다','영어'],['안경을 쓴','안경을 쓰지 않은','안경을 썼다','안경을 쓰지 않았다','안경'],['버스를 타는','버스를 타지 않는','버스를 탄다','버스를 타지 않는다','버스'],['야근을 하는','야근을 하지 않는','야근을 한다','야근을 하지 않는다','야근'],['고양이를 키우는','고양이를 키우지 않는','고양이를 키운다','고양이를 키우지 않는다','고양이'],['여행을 좋아하는','여행을 좋아하지 않는','여행을 좋아한다','여행을 좋아하지 않는다','여행']];
const neg=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase(),is=(m,x)=>{const v=!!(m>>'PQRS'.indexOf(x.toUpperCase())&1);return x===x.toUpperCase()?v:!v};
const holds=(M,[k,a,b],ex)=>k==='all'?M.every(m=>!is(m,a)||is(m,b))&&(!ex||M.some(m=>is(m,a))):M.some(m=>is(m,a)&&is(m,b));
// 전제가 결론을 보장하는지: 결론을 깨는 가장 큰 경우를 만들어 전제가 그대로 성립하면 보장하지 않는 것이다. "모든 A"가 있으면 A인 사람이 있다고 본다
const TY=[...Array(16).keys()],ent=(pre,x)=>{const T=TY.filter(m=>pre.every(([k,a,b])=>k!=='all'||!is(m,a)||is(m,b)));if(!pre.every(p=>holds(T,p,1)))return false;return x[0]==='all'?holds(T,x):!pre.every(p=>holds(T.filter(m=>!(is(m,x[1])&&is(m,x[2]))),p,1))};
const same=([k,a,b],[l,d,e])=>k===l&&(a===d&&b===e||(k==='all'?a===neg(e)&&b===neg(d):a===e&&b===d));
// gs: GSAT는 '~하는 모든 사람은', SKCT는 '~하는 사람은 모두'
function words(gs){const w=SH(PW).slice(0,4),sg=[I(0,3)?0:1,I(0,2)?0:1,I(0,2)?0:1,I(0,2)?0:1],g=x=>{const i='PQRS'.indexOf(x.toUpperCase());return[w[i],(x===x.toUpperCase()?0:1)^sg[i]]};
 return{say:([k,a,b])=>{const[A,x]=g(a),[B,y]=g(b);return k==='all'?gs?`${A[x]} 모든 사람은 ${B[2+y]}.`:`${A[x]} 사람은 모두 ${B[2+y]}.`:`${A[x]} 어떤 사람은 ${B[2+y]}.`},sh:x=>{const[A,y]=g(x);return A[4]+(y?' 아님':'')}}}
const pr=(stem,pre,right,wrong,W,cue,fast,trap,okf)=>{const ok=okf||(x=>ent(pre,x));need(ok(right));const R=[];for(const x of wrong)if(!ok(x)&&!same(x,right)&&!R.some(y=>same(x,y)))R.push(x);need(R.length>=3);const m=mc(W.say(right),R.slice(0,3).map(W.say));return{stem,body:[{k:'box',items:pre.map(W.say)}],...m,cols:1,cue,fast,...(trap?{trap}:{})}};
const flip=x=>x[0]==='all'&&Math.random()<.4?['all',neg(x[2]),neg(x[1])]:x[0]==='some'&&Math.random()<.4?['some',x[2],x[1]]:x;
const ar=(W,[k,a,b])=>k==='all'?`${W.sh(a)} → ${W.sh(b)}`:`어떤 ${W.sh(a)} = ${W.sh(b)}`;
const fl=(W,x,y)=>y[0]==='all'&&key(x)!==key(y)?` (대우로 ${ar(W,y)})`:'';
const PRP={
contra(){const W=words(),p=['all','P','Q'];return pr('다음이 참일 때, 항상 참인 것은?',[p],['all','q','p'],SH([['all','Q','P'],['all','p','q'],['all','P','q'],['all','q','P']]),W,'뒤집고 둘 다 부정한 것만 참',[`${W.sh('P')} → ${W.sh('Q')}의 대우는 ${W.sh('q')} → ${W.sh('p')}`,`**${W.say(['all','q','p'])}**`],'순서만 바꾸거나(역) 부정만 하면(이) 알 수 없다.')},
concl(){const W=words(1),t=I(0,3),D=[
  [[['all','P','Q'],['all','Q','R']],['all','P','R'],[['all','R','P'],['all','p','r'],['all','R','Q'],['all','P','r'],['some','P','r']],'같은 말을 가운데 두고 한 줄로 잇기'],
  [[['all','P','Q'],['all','P','R']],['some','Q','R'],[['all','Q','R'],['all','R','Q'],['some','Q','r'],['all','Q','r'],['some','q','R']],'"모든 A"가 앞에 두 번이면 결론은 "어떤"'],
  [[['all','P','Q'],['some','P','R']],['some','Q','R'],[['all','Q','R'],['all','R','Q'],['all','P','R'],['some','Q','r'],['some','q','R']],'"어떤"이 하나 있으면 결론도 "어떤"'],
  [[['some','P','Q'],['all','Q','R']],['some','P','R'],[['all','P','R'],['all','R','P'],['some','P','r'],['all','R','Q'],['some','p','R']],'"어떤"이 하나 있으면 결론도 "어떤"']][t];
 const pre=D[0].map(flip),r=flip(D[1]),box=SH(pre);const q=pr('두 전제에서 항상 참인 결론은?',box,r,SH(D[2]),W,D[3],[D[0].map((x,i)=>ar(W,pre[i])+fl(W,pre[i],x)).join(', '),t===0?`이으면 ${W.sh('P')} → ${W.sh('Q')} → ${W.sh('R')}`:t===1?`${W.sh('P')}인 사람은 ${W.sh('Q')}이면서 ${W.sh('R')}`:t===2?`그 어떤 사람은 ${W.sh('P')}이므로 ${W.sh('Q')}이면서 ${W.sh('R')}`:`그 어떤 사람은 ${W.sh('Q')}이므로 ${W.sh('R')}이기도 하다`,`**${W.say(r)}**`]);q.body=[{k:'box',items:box.map((p,i)=>`전제 ${i+1}. ${W.say(p)}`)}];return q},
// SKCT: 명제 서너 개를 한 줄로 이어 항상 참인 것, 또는 참이라고 할 수 없는 것을 고른다
chain(){const W=words(),t=I(0,3),D=[['all','P','Q'],['all','Q','R'],['all','R','S']];if(t===3)D[0]=['some','P','Q'];const pre=D.map(flip),line=t===3?`어떤 ${W.sh('P')} = ${W.sh('Q')} → ${W.sh('R')} → ${W.sh('S')}`:'PQRS'.split('').map(W.sh).join(' → '),r=t===3?flip(['some','P',P(['R','S'])]):P([['all','P','R'],['all','Q','S'],['all','P','S'],['all','P','S']]),
 R=t===3||I(0,1)===0?r:['all',neg(r[2]),neg(r[1])],bad=t===3?[['all','P','S'],['all','S','Q'],['all','R','Q'],['some','P','s'],['all','S','P'],['some','p','S']]:[['all','S','P'],['all','R','P'],['all','S','Q'],['all','p','s'],['all','p','r'],['all','q','s'],['all','R','Q'],['all','P','s']],
 fl3=pre.map((x,i)=>key(x)===key(D[i])?'':ar(W,D[i])).filter(Boolean);
 return pr('다음 명제가 모두 참일 때, 항상 참인 것은?',SH(pre),R,SH(bad),W,t===3?'"어떤"이 하나 있으면 결론도 "어떤"':'대우로 방향을 맞춰 한 줄로 잇기',[...(fl3.length&&t!==3?[`대우로 바꾸기: ${fl3.join(', ')}`]:[]),`한 줄로: ${line}`,`**${W.say(R)}**`],t===3?'':'줄을 거꾸로 읽은 선지가 함정이다.')},
cant(){const W=words(),D=[['all','P','Q'],['all','Q','R'],['all','R','S']],pre=D.map(flip),good=SH([['P','Q'],['Q','R'],['R','S'],['P','R'],['Q','S'],['P','S']]).slice(0,3).map(([a,b])=>Math.random()<.6?['all',neg(b),neg(a)]:['all',a,b]),x=P([['all','S','P'],['all','R','P'],['all','S','Q'],['all','p','s'],['all','p','r'],['all','q','s']]);
 need(good.every(g=>ent(pre,g))&&!ent(pre,x)&&!good.some(g=>pre.some(p=>key(p)===key(g))));
 return{stem:'다음 명제가 모두 참일 때, 항상 참이라고 할 수 없는 것은?',body:[{k:'box',items:SH(pre).map(W.say)}],...mc(W.say(x),good.map(W.say)),cols:1,cue:'한 줄로 이은 뒤 거꾸로 가는 선지 찾기',fast:[`한 줄로: ${'PQRS'.split('').map(W.sh).join(' → ')}`,`${ar(W,x)}${x[1]===x[1].toLowerCase()?` (대우는 ${ar(W,['all',neg(x[2]),neg(x[1])])})`:''}. 줄을 거꾸로 간다.`,`**${W.say(x)}**`]}},
prem(){const W=words(1),t=I(0,3),D=[
  [['all','P','Q'],['all','Q','R'],['all','P','R'],[['all','R','Q'],['all','Q','r'],['some','Q','R'],['all','q','R'],['some','P','R']],'모든 + ( ) → 모든: 가운데를 "모든"으로 잇기'],
  [['some','P','Q'],['all','Q','R'],['some','P','R'],[['all','R','Q'],['some','Q','R'],['all','Q','r'],['all','R','P'],['all','q','R']],'"어떤"이 전제와 결론에 하나씩이면 빈칸은 "모든"'],
  [['all','P','Q'],['all','Q','R'],['some','P','R'],[['all','R','Q'],['some','Q','R'],['all','Q','r'],['some','q','R'],['all','R','P']],'"모든 A는 B"에서 "어떤 A는 C"가 나오려면 모든 B는 C'],
  [['all','P','Q'],['some','P','R'],['some','Q','R'],[['all','R','p'],['some','P','r'],['some','p','R'],['all','P','r'],['some','q','R']],'결론에 없는 말을 두 전제의 앞에 두기']][t];
 const p=flip(D[0]),r=flip(D[1]),e=flip(D[2]),q=pr('결론이 항상 참이 되려면 빈칸에 들어갈 전제는?',[p],r,SH(D[3]),W,D[4],[`전제 ${ar(W,p)}${fl(W,p,D[0])}, 결론 ${ar(W,e)}${fl(W,e,D[2])}`,`빠진 고리는 ${ar(W,D[1])}`,`**${W.say(r)}**`],'',x=>ent([p,x],e));q.body=[{k:'box',items:['전제 1. '+W.say(p),'전제 2. ( ? )','결론. '+W.say(e)]}];return q}};

/* ───── 암산 암기 카드 ───── */
const gcd=(a,b)=>b?gcd(b,a%b):a,pcs=v=>(+v.toFixed(1)).toFixed(Number.isInteger(+v.toFixed(3))?0:1)+'%',F=n=>n<2?1:n*F(n-1),nCr=(n,r)=>Math.round(F(n)/F(r)/F(n-r)),sub=n=>[...String(n)].map(d=>'₀₁₂₃₄₅₆₇₈₉'[d]).join('');
const FR=[];for(const d of[2,3,4,5,6,7,8,9,11,12,15,16,20,25,40])for(let n=1;n<d;n++)if(gcd(n,d)===1&&(d<10||n<4||d===11))FR.push([n,d]);
const hint={3:'1/3 = 33.3%',6:'1/6 = 16.7%',7:'1/7 = 14.3%. 142857이 돌아간다',8:'1/8 = 12.5%',9:'1/9 = 11.1%',11:'1/11 = 9.09%. 9의 배수가 되풀이된다',12:'1/12 = 8.3%',15:'1/15 = 6.7%',16:'1/16 = 6.25%',20:'1/20 = 5%',25:'1/25 = 4%',40:'1/40 = 2.5%',2:'1/2 = 50%',4:'1/4 = 25%',5:'1/5 = 20%'};
const CARD={
frac(){const[n,d]=P(FR),v=n/d*100,C=SH(FR).filter(x=>{const w=x[0]/x[1]*100;return Math.abs(w-v)>1.4}).sort((a,b)=>Math.abs(a[0]/a[1]*100-v)-Math.abs(b[0]/b[1]*100-v)).slice(0,6),W=[];for(const x of SH(C))if(W.every(y=>Math.abs(y[0]/y[1]-x[0]/x[1])>.006))W.push(x);need(W.length>=3);const L=[[n,d],...W.slice(0,3)].sort((a,b)=>a[0]/a[1]-b[0]/b[1]),a=L.findIndex(x=>x[0]===n&&x[1]===d),rev=Math.random()<.4,f=[hint[d],`{${n}/${d}} ${near(v,+v.toFixed(1))?'=':'≈'} **${pcs(v)}**`];
 return rev?{stem:`${near(v,+v.toFixed(1))?'':'약 '}${pcs(v)}는 어떤 분수?`,big:1,o:L.map(x=>`{${x[0]}/${x[1]}}`),a,cols:2,cue:'단위분수부터 떠올리기',fast:f}:{stem:`{${n}/${d}}은 몇 %?`,big:1,o:L.map(x=>pcs(x[0]/x[1]*100)),a,cols:2,cue:'단위분수의 몇 배인지',fast:f}},
sq(){return CARD.pow(0)},
pow(t=P([1,2])){if(t===0){const n=I(11,29),v=n*n,r=Math.round(n/10)*10,d=Math.abs(n-r);return{stem:`${n}² = ?`,big:1,...nums(v,SH([(n-1)**2+1,(n+1)**2,(n-1)**2,v+10,v-10,v+20,v-20])),cols:2,cue:'가까운 10의 배수로 밀고 당기기',fast:[d?`${n+d} × ${n-d} + ${d}² = ${c((n+d)*(n-d))} + ${d*d} = **${v}**`:`**${v}**`]}}
 if(t===1){const n=I(3,12),v=n**3;return{stem:`${n}³ = ?`,big:1,...nums(v,SH([(n-1)**3,(n+1)**3,v+n,v-n,n*n*(n+1),n*n*(n-1)])),cols:2,cue:'제곱에 한 번 더 곱하기',fast:[`${n*n} × ${n} = **${c(v)}**`]}}
 const n=I(5,12),v=2**n;return{stem:`2의 ${n}제곱은?`,big:1,...nums(v,SH([v*2,v/2,v*4,v/4,v+32])),cols:2,cue:'2의 10제곱 = 1,024에서 오르내리기',fast:[n>=8?`1,024에서 ${n===10?'그대로':n>10?`두 배를 ${n-10}번`:`절반을 ${10-n}번`}. **${c(v)}**`:`2의 5제곱 32에서 ${n-5?`두 배를 ${n-5}번`:'그대로'}. **${v}**`]}},
mult(){if(Math.random()<.45){const d=P([13,17,19,21,23,29]),v=d*I(6,24),z=nums(v,SH([v+1,v-1,v+2,v-2,v+3,v-3,v+5,v-5,v+4]).filter(x=>x%d));const near0=d*10*Math.round(v/d/10);return{stem:`${d}의 배수는?`,big:1,...z,cols:2,cue:`${d*10}, ${d*20}에서 ${d}씩 오르내리기`,fast:[`${v} = ${d} × ${v/d}`,near0&&near0!==v?`${c(near0)} ${v>near0?'+':'−'} ${Math.abs(v-near0)} = **${v}**`:`**${v}**`],...(d===19||d===21?{trap:`증감 문제에서 올해가 작년의 ${d*5}%면 올해 값은 ${d}의 배수다.`}:{})}}
 const d=P([3,4,6,8,9,11]),yes=Math.random()<.5;let v=d*I(Math.ceil(120/d),Math.floor(9900/d));if(!yes){v+=P(d===6?[2,3,4]:d===4||d===8?[2,4,6].filter(x=>x%d):[1,2,-1]);need(v%d)}const s=[...String(v)],sm=s.reduce((a,b)=>a+ +b,0);
 const why={3:`자릿수 합 ${sm}`,9:`자릿수 합 ${sm}`,4:`끝 두 자리 ${s.slice(-2).join('')}`,8:`끝 세 자리 ${s.slice(-3).join('')}`,6:`${v%2?'홀수':'짝수'}이고 자릿수 합 ${sm}`,11:`한 자리씩 번갈아 더한 차 ${Math.abs(s.reduce((a,b,i)=>a+(i%2?-b:+b),0))}`}[d];
 return{stem:`${c(v)}은(는) ${d}의 배수인가?`.replace('은(는)',/[013678]$/.test(v)?'은':'는'),big:1,o:['O 맞다','X 아니다'],a:v%d?1:0,cols:2,cue:{3:'자릿수 합이 3의 배수',9:'자릿수 합이 9의 배수',4:'끝 두 자리가 4의 배수',8:'끝 세 자리가 8의 배수',6:'짝수이면서 자릿수 합이 3의 배수',11:'번갈아 더하고 뺀 값이 0이나 11의 배수'}[d],fast:[`${why}. **${v%d?'배수가 아니다':'배수다'}**`]}},
comb(){const t=P([0,0,0,1,2,3]);if(t===0){const n=I(4,10),r=Math.min(P([2,2,3,4]),n-1),k=Math.min(r,n-r),v=nCr(n,r);need(v>3);return{stem:`${sub(n)}C${sub(r)} = ?`,big:1,...nums(v,SH([nCr(n+1,r),nCr(n-1,r),v*F(k),nCr(n,r)+n,nCr(n,r)-n/1,v+5,v*2])),cols:2,cue:r>n/2?`${sub(n)}C${sub(r)}은 ${sub(n)}C${sub(n-r)}와 같다`:'위에서 차례로 곱하고 아래 팩토리얼로 나누기',fast:[k===1?`**${v}**`:`{${[...Array(k)].map((_,i)=>n-i).join(' × ')}/${[...Array(k)].map((_,i)=>k-i).join(' × ')}} = **${v}**`]}}
 if(t===1){const n=I(4,9),r=P([2,2,3]),v=F(n)/F(n-r);return{stem:`${sub(n)}P${sub(r)} = ?`,big:1,...nums(v,SH([v/F(r),F(n+1)/F(n+1-r),F(n-1)/F(n-1-r),v+n,n**r])),cols:2,cue:`${n}부터 ${r}개 곱하기`,fast:[`${[...Array(r)].map((_,i)=>n-i).join(' × ')} = **${v}**`]}}
 if(t===2){const n=I(3,7),v=F(n);return{stem:`${n}! = ?`,big:1,...nums(v,SH([v*2,v/2,F(n+1),v+n*(n-1),v*3/2].filter(Number.isInteger))),cols:2,cue:'4! = 24, 5! = 120, 6! = 720, 7! = 5,040',fast:[`${[...Array(n)].map((_,i)=>n-i).join(' × ')} = **${c(v)}**`]}}
 const n=I(4,7),v=F(n-1);return{stem:`${n}명이 원탁에 앉는 경우의 수는?`,big:1,...nums(v,SH([F(n),F(n-2)>1?F(n-2):v*3,v*2,F(n)/2])),cols:2,cue:'한 명을 고정하면 (n − 1)!',fast:[`(${n} − 1)! = ${n-1}! = **${c(v)}**`]}}};

/* ───── 문자 연산 ───── */
const AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ',mv=(x,n)=>/\d/.test(x)?String((+x+n+20)%10):AZ[(AZ.indexOf(x)+n+52)%26],sg=n=>(n<0?'−':'+')+Math.abs(n),ltr=()=>P([...AZ]);
const word=()=>{const L=SH([...AZ]).slice(0,4);if(Math.random()<.4)for(const i of SH([0,1,2,3]).slice(0,2))L[i]=String(I(0,9));need(new Set(L).size===4);return L};
const ADD=()=>P([()=>{const a=I(1,3),b=-I(1,3);return[a,b,a,b]},()=>P([[1,2,3,4],[4,3,2,1],[-1,-2,-3,-4],[1,-1,2,-2],[2,0,-2,0],[0,3,0,-3]]),()=>[0,0,0,0].map(()=>P([-3,-2,-1,1,2,3]))])();
const PERM=[['맨 앞과 맨 뒤를 바꾸기',[3,1,2,0]],['순서를 거꾸로',[3,2,1,0]],['앞 두 개와 뒤 두 개를 바꾸기',[2,3,0,1]],['맨 앞을 맨 뒤로 보내기',[1,2,3,0]],['맨 뒤를 맨 앞으로 보내기',[3,0,1,2]],['첫째와 둘째, 셋째와 넷째를 바꾸기',[1,0,3,2]],['첫째와 셋째를 바꾸기',[2,1,0,3]],['둘째와 넷째를 바꾸기',[0,3,2,1]]];
const ap=(p,L)=>p.map(i=>L[i]),ad=(L,d)=>L.map((x,i)=>mv(x,d[i])),S=L=>L.join(' '),inv=p=>p.map((_,i)=>p.indexOf(i));
const off=(R,n=9)=>{const z=[];for(let i=0;i<n;i++){const L=[...R],k=I(0,3);L[k]=mv(L[k],P([-2,-1,1,2]));z.push(S(L))}return z};
const CODE={
num(){const x=ltr(),near5=[...'EJOTY'].sort((a,b)=>Math.abs(AZ.indexOf(a)-AZ.indexOf(x))-Math.abs(AZ.indexOf(b)-AZ.indexOf(x)))[0];const n=AZ.indexOf(x)+1;return{stem:`${j(x,'은','는')} 몇 번째 글자인가?`,big:1,...nums(n,SH([n-1,n+1,n-2,n+2,n+3])),cols:4,cue:'E 5, J 10, O 15, T 20, Y 25에서 세기',fast:[`${near5} ${AZ.indexOf(near5)+1}에서 ${n===AZ.indexOf(near5)+1?'그대로':`${Math.abs(n-1-AZ.indexOf(near5))}칸 ${n-1>AZ.indexOf(near5)?'뒤':'앞'}`}. **${n}**`]}},
one(){const x=ltr(),d=P([1,2,3,4,5,-1,-2,-3,-4,-5]),r=mv(x,d);
 return{stem:`${x} ${sg(d)} = ?`,big:1,...mc(r,SH([r,mv(r,1),mv(r,-1),mv(r,2),mv(r,-2),mv(x,-d)])),cols:4,cue:'Z 다음은 다시 A',fast:[`${[...Array(Math.abs(d)+1)].map((_,i)=>mv(x,Math.sign(d)*i)).join(' → ')}. **${r}**`]}},
add(){const L=word(),d=ADD(),R=ad(L,d),back=Math.random()<.35;return back?{stem:`규칙을 거친 결과가 ${S(R)}일 때, 처음 문자는?`,body:[{k:'rule',v:[['각 자리',d.map(sg).join('  ')]]}],...mc(S(L),[S(ad(R,d)),...off(L)]),cols:2,cue:'거꾸로 갈 때는 부호를 뒤집기',fast:[`되돌리는 이동: ${d.map(x=>sg(-x)).join('  ')}`.replace(/−0|\+0/g,'0'),`**${S(L)}**`]}:{stem:`${S(L)}에 규칙을 적용하면?`,body:[{k:'rule',v:[['각 자리',d.map(sg).join('  ')]]}],...mc(S(R),off(R)),cols:2,cue:'선지가 갈리는 자리 하나만 계산해 지우기',fast:[L.map((x,i)=>`${x}${sg(d[i])}=${R[i]}`).join(', ').replace(/[+]0/g,''),`**${S(R)}**`]}},
swap(){const L=word(),[n,p]=P(PERM),R=ap(p,L);return{stem:`${S(L)}에 규칙을 적용하면?`,body:[{k:'rule',v:[['자리 바꿈',n]]}],...mc(S(R),SH(PERM).map(x=>S(ap(x[1],L)))),cols:2,cue:'첫 자리에 오는 글자 하나로 선지부터 지우기',fast:[`첫 자리는 ${j(R[0],'이','가')} 된다.`,`**${S(R)}**`]}},
two(){const L=word(),[n,p]=P(PERM),d=ADD(),first=Math.random()<.5,M=first?ap(p,L):ad(L,d),R=first?ad(M,d):ap(p,M),W=first?ap(p,ad(L,d)):ad(ap(p,L),d),v=[['자리 바꿈',n],['각 자리',d.map(sg).join('  ')]];if(!first)v.reverse();return{stem:`${S(L)}에 두 규칙을 차례로 적용하면?`,body:[{k:'rule',v}],...mc(S(R),[S(W),S(ap(inv(p),first?ad(L,d):M)),...off(R)]),cols:2,cue:'첫 자리만 끝까지 따라가고 선지부터 지우기',fast:[`${S(L)} → ${S(M)} → **${S(R)}**`],trap:S(W)!==S(R)?`규칙 순서를 바꾸면 ${S(W)}가 된다.`:''}}};

/* ───── 도형 추리 ───── */
const G3=f=>[0,1,2].map(r=>[0,1,2].map(k=>f(r,k)).join('')),gs=g=>g.join('/');
const OP={cw:['시계 방향 90° 회전',g=>G3((r,k)=>g[2-k][r]),'맨 왼쪽 줄을 아래에서 위로 읽으면 새 윗줄'],ccw:['시계 반대 방향 90° 회전',g=>G3((r,k)=>g[k][2-r]),'맨 오른쪽 줄을 위에서 아래로 읽으면 새 윗줄'],half:['180° 회전',g=>G3((r,k)=>g[2-r][2-k]),'맨 아랫줄을 거꾸로 읽으면 새 윗줄'],lr:['좌우 뒤집기',g=>G3((r,k)=>g[r][2-k]),'가운데 세로줄은 그대로, 양옆만 바뀐다'],ud:['상하 뒤집기',g=>G3((r,k)=>g[2-r][k]),'가운데 가로줄은 그대로, 위아래만 바뀐다'],inv:['색 반전',g=>G3((r,k)=>g[r][k]==='1'?'0':'1'),'검은 칸 수가 9에서 뺀 수로 바뀐다']};
const does=k=>k==='lr'?'좌우로 뒤집은':k==='ud'?'상하로 뒤집은':OP[k][0]+'한';
const shape=(a=3,b=6)=>{for(let i=0;i<99;i++){const g=G3(()=>P(['0','1'])),n=gs(g).split('1').length-1;if(n>=a&&n<=b)return g}throw 0},cnt=g=>gs(g).split('1').length-1;
const tweak=g=>{const r=I(0,2),k=I(0,2);return G3((a,b)=>a===r&&b===k?(g[a][b]==='1'?'0':'1'):g[a][b])};
const pick=(R,W)=>{const z=mc({px:R},W.map(px=>({px})));return z};
const all6=g=>SH(['cw','ccw','half','lr','ud']).map(k=>OP[k][1](g));
const FIG={
one(){const g=shape(),k=P(['cw','ccw','cw','ccw','half','lr','ud']),R=OP[k][1](g);need(new Set(all6(g).map(gs)).size>=4);return{stem:`${does(k)} 모양은?`,body:[{k:'px',v:[g]}],...pick(R,all6(g)),cols:4,cue:OP[k][2],fast:[`새 윗줄은 ${[...R[0]].map(x=>x==='1'?'검정':'흰색').join(', ')}. 윗줄이 맞는 선지만 남긴다.`]}},
two(){const g=shape(),[a,b]=SH(['cw','ccw','half','lr','ud','inv','inv']).slice(0,2);need(a!==b);const M=OP[a][1](g),R=OP[b][1](M),I2=a==='inv'||b==='inv',pool=[OP[a][1](OP[b][1](g)),...all6(g).map(x=>I2?OP.inv[1](x):x)];need(gs(R)!==gs(g));return{stem:`${OP[a][0]} 후 ${does(b)} 모양은?`,body:[{k:'px',v:[g]}],...pick(R,pool),cols:4,cue:I2?'색 반전은 순서와 상관없으니 마지막에':'첫 변환의 결과만 머리에 두고 한 번 더',fast:[`첫 변환 뒤 윗줄은 ${[...M[0]].map(x=>x==='1'?'검정':'흰색').join(', ')}`,`마지막 윗줄은 ${[...R[0]].map(x=>x==='1'?'검정':'흰색').join(', ')}`]}},
merge(){const a=shape(2,5),b=shape(2,5),T=[['검은 칸을 모두 합치기',(x,y)=>x==='1'||y==='1'],['합친 뒤 겹친 검은 칸은 흰색으로',(x,y)=>x!==y],['둘 다 검은 칸만 남기기',(x,y)=>x==='1'&&y==='1'],['색이 같으면 검정, 다르면 흰색',(x,y)=>x===y]],Z=T.map(t=>G3((r,k)=>t[1](a[r][k],b[r][k])?'1':'0')),i=I(0,3);need(new Set(Z.map(gs)).size===4&&cnt(Z[2])>0);return{stem:T[i][0],body:[{k:'px',v:[a,b]}],...pick(Z[i],[...SH(Z),tweak(Z[i])]),cols:4,cue:'한 칸만 골라 규칙을 적용하고 선지부터 지우기',fast:[`윗줄만 보면 ${[...a[0]].map((x,k)=>`${x==='1'?'검':'흰'}·${b[0][k]==='1'?'검':'흰'} → ${Z[i][0][k]==='1'?'검':'흰'}`).join(', ')}`]}},
which(){const g=shape(),ks=['cw','ccw','half','lr','ud'],R=ks.map(k=>OP[k][1](g));need(new Set(R.map(gs)).size===5);const i=I(0,4);return{stem:'왼쪽이 오른쪽으로 바뀐 규칙은?',body:[{k:'px',v:[g,R[i]],arrow:1}],...mc(OP[ks[i]][0],SH(ks).map(k=>OP[k][0])),cols:2,cue:'뒤집기는 가운데 줄이 그대로, 회전은 윗줄이 옆으로 간다',fast:[`${OP[ks[i]][2]}. **${OP[ks[i]][0]}**`]}}};

/* ───── 창의수리: 식만 고르기 ───── 선지는 [식, 검산 함수]. x에 진짜 답을 넣어 맞는 식이 하나뿐인지 확인한다 */
const C2=(n,r)=>`${sub(n)}C${sub(r)}`;
const eq=(stem,x,O,cue,fast,trap)=>{need(O[0][1](x)&&O.slice(1).every(o=>!o[1](x)));return{stem,...mc(O[0][0],SH(O.slice(1)).map(o=>o[0])),cols:1,cue,fast:[...[].concat(fast),`**${O[0][0]}**`],...(trap?{trap}:{})}};
const E=(a,b)=>near(a,b);
const EQ=[
()=>{const[a,b]=SH([3,4,5,6,8,10,12,15,20]).slice(0,2),[W,V]=SH([100,200,300,400,500]).slice(0,2),x=(a*W+b*V)/(W+V);return eq(`${a}% 소금물 ${W}g과 ${b}% 소금물 ${V}g을 섞은 농도(%)는?`,x,[[`{${a} × ${W} + ${b} × ${V}/${W} + ${V}}`,z=>E(z,x)],[`{${a} + ${b}/2}`,z=>E(z,(a+b)/2)],[`{${a} × ${V} + ${b} × ${W}/${W} + ${V}}`,z=>E(z,(a*V+b*W)/(W+V))],[`{${a} × ${W} + ${b} × ${V}/100}`,z=>E(z,(a*W+b*V)/100)]],'소금의 합 ÷ 전체 무게','농도 × 무게를 더해 전체 무게로 나눈다')},
()=>{const q=P([4,5,6,8,10]),p=q+P([2,4,5,6,10]),W=P([200,300,400,500]),x=W*(p-q)/q;return eq(`${p}% 소금물 ${W}g에 물 xg을 넣어 ${q}%로 만들 때 맞는 식은?`,x,[[`${W} × ${p} = (${W} + x) × ${q}`,x=>E(W*p,(W+x)*q)],[`${W} × ${p} = (${W} − x) × ${q}`,x=>E(W*p,(W-x)*q)],[`(${W} + x) × ${p} = ${W} × ${q}`,x=>E((W+x)*p,W*q)],[`${W} × ${p} = x × ${q}`,x=>E(W*p,x*q)]],'물을 넣어도 소금은 그대로','앞뒤 소금의 양이 같다')},
()=>{const p=P([4,5,8,10,12]),q=p+P([5,8,10,15]),W=P([200,300,400,500]),x=W*(q-p)/(100-q);return eq(`${p}% 소금물 ${W}g에 소금 xg을 넣어 ${q}%로 만들 때 맞는 식은?`,x,[[`${W} × {${p}/100} + x = (${W} + x) × {${q}/100}`,x=>E(W*p/100+x,(W+x)*q/100)],[`${W} × {${p}/100} + x = ${W} × {${q}/100}`,x=>E(W*p/100+x,W*q/100)],[`${W} × {${p}/100} = (${W} + x) × {${q}/100}`,x=>E(W*p/100,(W+x)*q/100)],[`${W} × {${p}/100} + x = (${W} − x) × {${q}/100}`,x=>E(W*p/100+x,(W-x)*q/100)]],'소금과 전체 무게가 둘 다 x만큼 늘어난다','왼쪽은 소금, 오른쪽은 전체 무게 × 농도','전체 무게에 x를 빠뜨리기 쉽다.')},
()=>{const[a,b]=SH([6,8,10,12,15,18,20,24,30]).slice(0,2),x=a*b/(a+b);return eq(`A 혼자 ${a}일, B 혼자 ${b}일 걸리는 일을 함께 하면 x일이 걸린다. 맞는 식은?`,x,[[`x × ({1/${a}} + {1/${b}}) = 1`,x=>E(x*(1/a+1/b),1)],[`x = {${a} + ${b}/2}`,x=>E(x,(a+b)/2)],[`x × (${a} + ${b}) = 1`,x=>E(x*(a+b),1)],[`x × ({1/${a}} − {1/${b}}) = 1`,x=>E(x*(1/a-1/b),1)]],'하루에 하는 양을 더하기','하루 일한 양의 합 × 날 수 = 전체 1')},
()=>{const[a,b]=SH([10,12,15,18,20,24,30]).slice(0,2),t=I(2,4),x=b*(1-t*(1/a+1/b));need(x>1);return eq(`A 혼자 ${a}일, B 혼자 ${b}일 걸리는 일을 함께 ${t}일 한 뒤 B가 혼자 x일 더 해서 끝냈다. 맞는 식은?`,x,[[`${t} × ({1/${a}} + {1/${b}}) + {x/${b}} = 1`,x=>E(t*(1/a+1/b)+x/b,1)],[`{${t}/${a}} + {x/${b}} = 1`,x=>E(t/a+x/b,1)],[`${t} × ({1/${a}} + {1/${b}}) + {x/${a}} = 1`,x=>E(t*(1/a+1/b)+x/a,1)],[`(${t} + x) × ({1/${a}} + {1/${b}}) = 1`,x=>E((t+x)*(1/a+1/b),1)]],'함께 한 양 + 혼자 한 양 = 1','앞의 날은 두 사람 몫, 뒤의 날은 B 몫만')},
()=>{const L=I(8,25)*10,T=I(5,20)*100,v=P([20,25,30,40,50]),x=(L+T)/v;return eq(`길이 ${L}m인 열차가 초속 ${v}m로 길이 ${c(T)}m인 터널을 완전히 통과하는 데 걸리는 시간(초)은?`,x,[[`{${T} + ${L}/${v}}`,z=>E(z,x)],[`{${T}/${v}}`,z=>E(z,T/v)],[`{${T} − ${L}/${v}}`,z=>E(z,(T-L)/v)],[`{${T} + 2 × ${L}/${v}}`,z=>E(z,(T+2*L)/v)]],'완전히 통과 = 터널 + 열차 한 번','앞머리가 들어가서 꼬리가 나올 때까지','열차가 터널 안에 완전히 들어가 있는 시간이면 터널 − 열차다.')},
()=>{const a=I(4,9)*10,b=a+I(1,6)*10,m=P([5,10,12,15,20]),x=a*m/(b-a);return eq(`A가 분속 ${a}m로 출발하고 ${m}분 뒤 B가 분속 ${b}m로 따라간다. B가 출발한 지 x분 뒤에 만날 때 맞는 식은?`,x,[[`${a} × (x + ${m}) = ${b}x`,x=>E(a*(x+m),b*x)],[`${a}x = ${b} × (x + ${m})`,x=>E(a*x,b*(x+m))],[`${a} × (x − ${m}) = ${b}x`,x=>E(a*(x-m),b*x)],[`${a} × ${m} = (${a} + ${b})x`,x=>E(a*m,(a+b)*x)]],'먼저 나간 사람의 시간이 더 길다','만날 때까지 간 거리가 같다')},
()=>{const[a,b]=SH([3,4,5,6,10,12,15]).slice(0,2),T=P([2,3,4,5]),x=T*a*b/(a+b);return eq(`집에서 공원까지 xkm를 갈 때 시속 ${a}km, 올 때 시속 ${b}km로 왕복 ${T}시간이 걸렸다. 맞는 식은?`,x,[[`{x/${a}} + {x/${b}} = ${T}`,x=>E(x/a+x/b,T)],[`{x/${a} + ${b}} = ${T}`,x=>E(x/(a+b),T)],[`{2x/${a} + ${b}} = ${T}`,x=>E(2*x/(a+b),T)],[`${a}x + ${b}x = ${T}`,x=>E(a*x+b*x,T)]],'시간 = 거리 ÷ 속력. 시간을 더한다','갈 때 시간 + 올 때 시간','속력을 더하거나 평균 내면 안 된다.')},
()=>{const b=I(8,20),w=I(1,4),D=I(4,12)*5,up=Math.random()<.5,x=D/(up?b-w:b+w);return eq(`배의 속력이 시속 ${b}km, 강물이 시속 ${w}km일 때 ${D}km를 ${up?'거슬러 올라가는':'따라 내려오는'} 시간은?`,x,[[`{${D}/${b} ${up?'−':'+'} ${w}}`,z=>E(z,x)],[`{${D}/${b} ${up?'+':'−'} ${w}}`,z=>E(z,D/(up?b+w:b-w))],[`{${D}/${b}}`,z=>E(z,D/b)],[`{${D}/${b}} ${up?'+':'−'} {${D}/${w}}`,z=>E(z,up?D/b+D/w:D/b-D/w)]],up?'올라갈 때는 강물을 뺀다':'내려올 때는 강물을 더한다','거리 ÷ 실제 속력')},
()=>{const a=I(7,20)*10,b=a-I(1,4)*10,D=I(8,30)*100,same=Math.random()<.5,x=D/(same?a-b:a+b);return eq(`둘레 ${c(D)}m인 호수를 분속 ${a}m, ${b}m인 두 사람이 같은 곳에서 ${same?'같은':'반대'} 방향으로 출발했다. 처음 만나는 시간(분)은?`,x,[[`{${D}/${a} ${same?'−':'+'} ${b}}`,z=>E(z,x)],[`{${D}/${a} ${same?'+':'−'} ${b}}`,z=>E(z,D/(same?a+b:a-b))],[`{2 × ${D}/${a} + ${b}}`,z=>E(z,2*D/(a+b))],[`{${D}/${a}} + {${D}/${b}}`,z=>E(z,D/a+D/b)]],'반대 방향은 속력의 합, 같은 방향은 속력의 차',same?'빠른 사람이 한 바퀴를 더 돌아야 만난다':'둘이 합쳐 한 바퀴를 돌면 만난다')},
()=>{const m=P([20,25,30,40,50]),d=P([5,10,15,20]),k=(1+m/100)*(1-d/100)-1;need(k>.01);const w=P([400,600,800,900,1200]),x=w/k,M=(1+m/100),N=(1-d/100);return eq(`원가 x원에 ${m}% 이익을 붙인 정가에서 ${d}%를 할인해 팔았더니 ${c(w)}원이 남았다. 맞는 식은?`,x,[[`x × ${c(M)} × ${c(N)} − x = ${w}`,x=>E(x*M*N-x,w)],[`x × ${c(M)} × ${c(N)} = ${w}`,x=>E(x*M*N,w)],[`x × ${c(1+(m-d)/100)} − x = ${w}`,x=>E(x*(1+(m-d)/100)-x,w)],[`x × ${c(M)} − ${c(N)}x = ${w}`,x=>E(x*M-N*x,w)]],'판 값 − 원가 = 이익','원가 → 정가(곱하기) → 할인가(곱하기) → 원가 빼기',`${m}% − ${d}%로 바로 빼면 틀린다.`)},
()=>{const a=P([5,10,20]),b=P([5,10,20]),T=P([200,300,400,500]),x=P([80,100,120,160]),y=T-x,N=x*(1+a/100)+y*(1-b/100);need(y!==x&&a!==b&&N!==T);return eq(`작년 회원 ${T}명 중 남자가 x명이었다. 올해 남자는 ${a}% 늘고 여자는 ${b}% 줄어 ${c(N)}명이 되었다. 맞는 식은?`,x,[[`${c(1+a/100)}x + ${c(1-b/100)}(${T} − x) = ${c(N)}`,x=>E((1+a/100)*x+(1-b/100)*(T-x),N)],[`${c(1-b/100)}x + ${c(1+a/100)}(${T} − x) = ${c(N)}`,x=>E((1-b/100)*x+(1+a/100)*(T-x),N)],[`${c(a/100)}x − ${c(b/100)}(${T} − x) = ${c(N)}`,x=>E(a/100*x-b/100*(T-x),N)],[`${c(1+a/100)}x + ${c(1-b/100)}(${c(N)} − x) = ${T}`,x=>E((1+a/100)*x+(1-b/100)*(N-x),T)]],'작년 인원을 x로, 올해는 배율을 곱하기','올해 남자 + 올해 여자 = 올해 전체')},
()=>{const m=P([3,4,5,6]),n=m-1,x=P([4,6,8,9,10,12]),t=x*(m-n)/(n-1);need(Number.isInteger(t)&&t>1);return eq(`어머니의 나이는 아들 나이 x세의 ${m}배이고, ${t}년 뒤에는 ${n}배가 된다. 맞는 식은?`,x,[[`${m}x + ${t} = ${n}(x + ${t})`,x=>E(m*x+t,n*(x+t))],[`${m}x + ${t} = ${n}x`,x=>E(m*x+t,n*x)],[`${m}(x + ${t}) = ${n}x + ${t}`,x=>E(m*(x+t),n*x+t)],[`${m}x = ${n}(x + ${t})`,x=>E(m*x,n*(x+t))]],'두 사람 모두 나이를 먹는다',`${t}년 뒤 어머니 = ${n} × ${t}년 뒤 아들`)},
()=>{const a=I(3,6),b=a+I(1,3),x=I(8,30),r=I(1,(b-a)*x-1),s=(b-a)*x-r;need(r!==s&&s>0&&r<30&&s<30);return eq(`사탕을 x명에게 ${a}개씩 주면 ${r}개 남고, ${b}개씩 주면 ${s}개 모자란다. 맞는 식은?`,x,[[`${a}x + ${r} = ${b}x − ${s}`,x=>E(a*x+r,b*x-s)],[`${a}x − ${r} = ${b}x + ${s}`,x=>E(a*x-r,b*x+s)],[`${a}x + ${r} = ${b}x + ${s}`,x=>E(a*x+r,b*x+s)],[`${a}x + ${s} = ${b}x − ${r} − ${s}`,x=>E(a*x+s,b*x-r-s)]],'남으면 더하고 모자라면 뺀다','사탕의 수를 두 가지로 쓰기')},
()=>{const m=I(4,7),w=I(3,6),k=P([2,3]);need(m!==w);const x=nCr(m+w,k)-nCr(m,k);return eq(`남자 ${m}명, 여자 ${w}명 중 ${k}명을 뽑을 때 여자가 적어도 한 명 있는 경우의 수는?`,x,[[`${C2(m+w,k)} − ${C2(m,k)}`,z=>E(z,x)],[`${C2(w,1)} × ${C2(m+w-1,k-1)}`,z=>E(z,w*nCr(m+w-1,k-1))],[`${C2(m+w,k)} − ${C2(w,k)}`,z=>E(z,nCr(m+w,k)-nCr(w,k))],[`${C2(w,1)} × ${C2(m,k-1)}`,z=>E(z,w*nCr(m,k-1))]],'"적어도"는 전체에서 반대 경우 빼기','전체 − 모두 남자','여자 한 명을 먼저 뽑는 식은 같은 경우를 여러 번 센다.')},
()=>{const n=I(5,8),r=Math.random()<.5,x=r?2*F(n-2):2*F(n-1);return eq(`A, B를 포함한 ${n}명이 ${r?'원탁에 둘러앉을':'한 줄로 설'} 때 A와 B가 이웃하는 경우의 수는?`,x,r?[[`${n-2}! × 2`,z=>E(z,x)],[`${n-1}! × 2`,z=>E(z,2*F(n-1))],[`${n-2}!`,z=>E(z,F(n-2))],[`${n-1}! − ${n-2}!`,z=>E(z,F(n-1)-F(n-2))]]:[[`${n-1}! × 2`,z=>E(z,x)],[`${n-2}! × 2`,z=>E(z,2*F(n-2))],[`${n-1}!`,z=>E(z,F(n-1))],[`${n}! − ${n-1}! × 2`,z=>E(z,F(n)-2*F(n-1))]],'이웃하는 둘을 한 덩어리로 묶기',r?`덩어리까지 ${n-1}개를 원탁에 앉히면 ${n-2}!, 덩어리 안에서 2가지`:`덩어리까지 ${n-1}개를 세우면 ${n-1}!, 덩어리 안에서 2가지`)},
()=>{const[n,k,g]=P([[6,2,3],[9,3,3],[4,2,2],[8,4,2],[6,3,2]]),L=[...Array(g)].map((_,i)=>C2(n-i*k,k)),x=F(n)/F(k)**g/F(g);return eq(`${n}명을 ${k}명씩 ${g}개 조로 나누는 경우의 수는? (조의 이름은 없다)`,x,[[`{${L.join(' × ')}/${g}!}`,z=>E(z,x)],[L.join(' × '),z=>E(z,x*F(g))],[`{${n}!/${g}!}`,z=>E(z,F(n)/F(g))],[`${L.join(' × ')} × ${g}!`,z=>E(z,x*F(g)**2)]],'인원이 같은 조가 여러 개면 그 수만큼 나누기',`차례로 뽑은 뒤 같은 조 ${g}개의 순서 ${g}!로 나눈다`,'나누지 않은 식이 늘 함정으로 있다.')},
()=>{const a=P([20,30,40,60,70]),[p,q]=SH([1,2,3,4,5]).slice(0,2),b=100-a,x=a*p/(a*p+b*q);return eq(`제품의 ${a}%는 A라인(불량률 ${p}%), ${b}%는 B라인(불량률 ${q}%)에서 만든다. 불량품 하나가 A라인 제품일 확률은?`,x,[[`{${a} × ${p}/${a} × ${p} + ${b} × ${q}}`,z=>E(z,x)],[`{${a}/100} × {${p}/100}`,z=>E(z,a*p/1e4)],[`{${p}/${p} + ${q}}`,z=>E(z,p/(p+q))],[`{${b} × ${q}/${a} × ${p} + ${b} × ${q}}`,z=>E(z,1-x)]],'불량품끼리만 비교','A의 불량 ÷ 전체 불량')},
// 여기부터 추가분
()=>{const p=I(5,30)*1000,d=P([10,20,25,30]),m=P([5,10,20,25]),x=p*(1-d/100)/(1+m/100);return eq(`정가 ${c(p)}원인 물건을 ${d}% 할인해 팔아도 원가의 ${m}%가 이익으로 남는다. 원가 x를 구하는 식은?`,x,[[`${p} × ${c(1-d/100)} = ${c(1+m/100)}x`,x=>E(p*(1-d/100),(1+m/100)*x)],[`${p} × ${c(1-d/100)} = ${c(1-m/100)}x`,x=>E(p*(1-d/100),(1-m/100)*x)],[`${p} × ${c(1-d/100)} × ${c(1+m/100)} = x`,x=>E(p*(1-d/100)*(1+m/100),x)],[`${p} − x = ${c((d+m)/100)}x`,x=>E(p-x,(d+m)/100*x)]],'할인가 = 원가 + 원가의 이익','할인은 정가에, 이익률은 원가에 곱한다')},
()=>{const n=P([50,80,100,200]),k=n*P([.5,.6,.7,.8]),co=I(5,30)*100,m=P([20,30,40,50]),d=P([10,20,30]),x=k*co*m/100+(n-k)*(co*(1+m/100)*(1-d/100)-co),M=c(1+m/100),N=c(1-d/100),pr=co*(1+m/100);return eq(`원가 ${c(co)}원인 물건 ${n}개에 ${m}% 이익을 붙여 ${k}개를 팔고, 남은 것은 정가의 ${d}%를 할인해 모두 팔았다. 전체 이익은?`,x,[[`${co} × ${M} × (${k} + ${n-k} × ${N}) − ${co} × ${n}`,z=>E(z,x)],[`${co} × ${M} × (${k} + ${n-k} × ${N})`,z=>E(z,pr*(k+(n-k)*(1-d/100)))],[`${co} × ${M} × ${n} × ${N} − ${co} × ${n}`,z=>E(z,pr*n*(1-d/100)-co*n)],[`${co} × ${M} × (${k} + ${n-k} × ${N}) − ${co} × ${k}`,z=>E(z,pr*(k+(n-k)*(1-d/100))-co*k)]],'전체 매출 − 전체 원가','정가로 판 것과 할인해 판 것을 정가로 묶는다')},
()=>{const a=I(3,5),b=a+I(1,2),r=I(3,20),e=I(1,4),x=(r+b*e)/(b-a);need(Number.isInteger(x)&&x>e+3);return eq(`의자 x개에 ${a}명씩 앉으면 ${r}명이 남고, ${b}명씩 앉으면 의자 ${e}개가 빈다. 맞는 식은?`,x,[[`${a}x + ${r} = ${b}(x − ${e})`,x=>E(a*x+r,b*(x-e))],[`${a}x + ${r} = ${b}x − ${e}`,x=>E(a*x+r,b*x-e)],[`${a}x − ${r} = ${b}(x − ${e})`,x=>E(a*x-r,b*(x-e))],[`${a}x + ${r} = ${b}(x + ${e})`,x=>E(a*x+r,b*(x+e))]],'빈 의자는 의자 수에서 빼기',`${b}명씩 앉은 의자는 x − ${e}개`,'사람 수에서 의자 수를 바로 빼면 안 된다.')},
()=>{const w=I(3,7),b=I(2,6),n=w+b,x=1-b*(b-1)/n/(n-1);return eq(`흰 공 ${w}개와 검은 공 ${b}개 중 2개를 동시에 꺼낼 때, 흰 공이 적어도 하나 나올 확률은?`,x,[[`1 − {${b}/${n}} × {${b-1}/${n-1}}`,z=>E(z,x)],[`1 − {${b}/${n}} × {${b}/${n}}`,z=>E(z,1-b*b/n/n)],[`1 − {${w}/${n}} × {${w-1}/${n-1}}`,z=>E(z,1-w*(w-1)/n/(n-1))],[`{${w}/${n}} × {${b}/${n-1}}`,z=>E(z,w*b/n/(n-1))]],'"적어도 하나"는 1에서 모두 검은 공을 빼기','두 번째는 공이 하나 줄어든다')},
()=>{const a=P([500,700,800,900]),b=a+P([300,400,500]),n=I(10,20),x=I(3,n-3),T=a*x+b*(n-x);need(x!==n-x);return eq(`${c(a)}원짜리 x개와 ${c(b)}원짜리를 합해 ${n}개 사고 ${c(T)}원을 냈다. 맞는 식은?`,x,[[`${a}x + ${b}(${n} − x) = ${T}`,x=>E(a*x+b*(n-x),T)],[`${b}x + ${a}(${n} − x) = ${T}`,x=>E(b*x+a*(n-x),T)],[`${a}x + ${b}x = ${T}`,x=>E((a+b)*x,T)],[`${a}x + ${b}(${n} + x) = ${T}`,x=>E(a*x+b*(n+x),T)]],'나머지 개수는 전체 − x','개수가 정해지면 한 글자로 쓴다')}];
const EQK={price:[10,18,19],work:[3,4],speed:[5,6,7,8,9],salt:[0,1,2],count:[14,15,16],prob:[17,21],eq:[11,12,22],short:[13,20]};

/* ───── 기존 생성기를 같은 모양으로 ───── */
const D=self.APT_DRILL,CM=self.APT_CALC.MODE;
const htm=s=>({h:s}),numOpt=v=>{const s=Number.isInteger(v)?1:10,u=v*s,z=u>=1000?[100,-100,200,-200,10,-10,1000]:u>=100?[10,-10,20,-20,100,-5,5]:[1,-1,2,-2,5,10,-5];return nums(v,SH(z).map(d=>(u+d)/s))};
// 분수 ↔ 퍼센트 환산은 암산 연습에 있으므로 자료해석에서는 뺀다
function calc(m){const p=CM[m].gen('basic');need(!/= (몇 %|어떤 분수)\?/.test(p.prompt||''));const ex=(p.type==='frac'?p.ex.steps:p.ex).filter(s=>s.ok).map(s=>htm(s.t));let r;
 if(p.type==='choice')for(const e of ex){const z=/단순 평균 ([\d.]+)%는 틀림/.exec(e.h);if(z&&+z[1]===parseFloat(p.opts[p.ans]))e.h=e.h.replace(/ 단순 평균.*?틀림/,'')}
 if(p.type==='frac')r={stem:'더 큰 분수는?',o:[`{${c(p.a)}/${c(p.b)}}`,`{${c(p.c)}/${c(p.d)}}`],a:p.ans==='L'?0:1,cols:2,fbig:1};
 else if(p.type==='lr'){const s=[...p.prompt.matchAll(/<span>(.*?)<\/span>/g)].map(z=>z[1]);need(s.length===2);r={stem:'더 큰 값은?',o:s,a:p.ans==='L'?0:1,cols:2}}
 else if(p.type==='ox')r={stem:htm(p.prompt),o:['O 그렇다','X 아니다'],a:p.ans==='O'?0:1,cols:2};
 else if(p.type==='num')r={stem:htm(p.prompt),...numOpt(p.ans),cols:2};
 else r={stem:htm(p.prompt),o:p.opts.map(String),a:p.ans,cols:p.opts.every(o=>String(o).length<14)?2:1};
 need(new Set(r.o).size===r.o.length);return{...r,cue:'',fast:ex}}
const drill=t=>{const q=D.make(D.pickId(t));return{stem:q.stem,body:q.body,o:q.o,a:q.a,cue:q.cue,fast:q.fast,why:q.why,trap:q.trap,cols:t.startsWith('ss')?5:1}};

// 유형 목록: id, 이름, 설명, 세부 [id, 이름, 만들기, 걸으며(1)]
const SMT=[['price','손익·할인'],['work','일률'],['speed','거리·속력·시간'],['salt','농도'],['count','경우의 수'],['prob','확률'],['eq','연립·나이·배수'],['short','과부족']];
const SKILL=[
['tf','조건추리','같은 편인지 모순인지',[['rel','두 진술의 관계',TF.rel,1],['side','편 가르기',TF.side,1],['who','거짓말쟁이 한 명',TF.who,1]]],
['prop','명제','GSAT 명제, SKCT 명제',[['gsat','GSAT 명제',()=>P([PRP.concl,PRP.prem])(),1],['skct','SKCT 명제',()=>P([PRP.chain,PRP.cant])(),1]]],
['card','암산 연습','분수, 제곱, 배수, 조합',[['frac','분수 ↔ 퍼센트',CARD.frac,1],['sq','제곱수',CARD.sq,1],['pow','세제곱과 2의 거듭제곱',()=>CARD.pow(),1],['mult','배수 판정',CARD.mult,1],['comb','순열과 조합 값',CARD.comb,1]]],
['code','알파벳 순서','도식추리 문자 규칙',[['num','몇 번째 글자',CODE.num,1],['one','한 글자 이동',CODE.one,1],['add','네 글자 이동',CODE.add,1],['swap','자리 바꿈',CODE.swap,1],['two','두 규칙 연속',CODE.two,1]]],
['fig','도형 추리','GSAT 3×3 도형추리',[['gsat','도형 추리',()=>WFIG.FX[P(['rot','inv','io','add','add','diag'])](),1]]],
['sm','창의수리','식만 고르기, 답까지 풀기',[...SMT.map(([k,n])=>['e-'+k,n,()=>EQ[P(EQK[k])](),1,'식만 고르기']),...SMT.map(([k,n])=>['f-'+k,n,()=>drill('sm-'+k),0,'답까지 풀기'])]],
['sd','자료해석','계산연습, 문제풀이',[['quick','계산연습',()=>calc(P(['frac','pct','grow','share','sig','mul'])),1],['solve','자료해석 문제풀이',()=>drill(P(['sd-read','sd-all','sd-calc'])),0]]],
['ss','수열추리','SKCT 수열 규칙',[['op','사칙 반복',()=>drill('ss-op'),1],['rec','앞 수들의 합과 곱',()=>drill('ss-rec'),1],['split','두 수열 섞임',()=>drill('ss-split'),1],['frac','분수 수열',()=>drill('ss-frac'),1],['dec','소수 수열',()=>drill('ss-dec'),1],['pow','거듭제곱',()=>drill('ss-pow'),1]]]];
// 첫 화면 순서(사용자가 정함). 아홉째 칸은 빈칸
const ORD=['sd','sm','ss','prop','code','fig','tf','card'];SKILL.sort((a,b)=>ORD.indexOf(a[0])-ORD.indexOf(b[0]));
const MAP={};for(const[s,sn,,L]of SKILL)for(const[t,n,f,w,g]of L)MAP[s+'.'+t]={s,sn,t,n:g?n+' '+g:n,f,w};
MAP['sm.eq']={s:'sm',sn:'창의수리',t:'eq',n:'식만 고르기',f:()=>P(EQ)(),old:1};MAP['prop.contra']={s:'prop',sn:'명제',t:'contra',n:'대우',f:PRP.contra,old:1};for(const[t,n]of[['one','한 번 변환'],['two','두 번 변환'],['merge','두 도형 합치기 (예전)'],['which','규칙 맞히기']])MAP['fig.'+t]={s:'fig',sn:'도형 추리',t,n,f:FIG[t],old:1};// 예전 오답에 남아 있을 수 있는 이름
self.WALK={SKILL:SKILL.map(([id,name,desc,L])=>({id,name,desc,subs:L.map(([t,n,,w,g])=>({id:id+'.'+t,name:n,walk:!!w,g:g||''}))})),MAP,EQN:EQ.length,eqAt:i=>EQ[i],
 make(id){for(let i=0;i<3000;i++)try{const q=MAP[id].f();q.k=id;return q}catch(e){if(e!==0)throw e}throw Error(id+' 만들지 못함')}};
}
