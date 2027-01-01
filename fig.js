// GSAT 도형추리(3×3 박스형) 생성기. 도형 = {f:종류, c:칸마다 1음영 0흰색} (quad는 c가 작은 도형 네 개의 배열)
// 보기 다섯을 하나씩 ?에 넣어 보고, 아래 규칙 묶음 가운데 하나로라도 설명되는 것이 정답뿐일 때만 낸다.
{
const I=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[I(0,a.length-1)],SH=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=I(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},need=x=>{if(!x)throw 0};
const R1=n=>+n.toFixed(2),pol=(r,d)=>[30+r*Math.sin(d*Math.PI/180),30-r*Math.cos(d*Math.PI/180)],pt=p=>p.map(R1).join(' '),poly=ps=>({d:'M'+ps.map(pt).join('L')+'Z',x:ps.reduce((s,p)=>s+p[0],0)/ps.length,y:ps.reduce((s,p)=>s+p[1],0)/ps.length});
const arc=(r0,r1,a,b)=>{const m=pol((r0+r1)/2||r1/2,(a+b)/2);return{d:r0?`M${pt(pol(r0,a))}L${pt(pol(r1,a))}A${r1} ${r1} 0 0 1 ${pt(pol(r1,b))}L${pt(pol(r0,b))}A${r0} ${r0} 0 0 0 ${pt(pol(r0,a))}Z`:`M30 30L${pt(pol(r1,a))}A${r1} ${r1} 0 0 1 ${pt(pol(r1,b))}Z`,x:m[0],y:m[1]}};
const rng=(n,f)=>Array.from({length:n},(_,i)=>f(i)),grid=n=>rng(n*n,i=>{const s=56/n,x=2+i%n*s,y=2+Math.floor(i/n)*s;return{...poly([[x,y],[x+s,y],[x+s,y+s],[x,y+s]]),in:n===4&&i%4>0&&i%4<3&&i>3&&i<12}});
const sq=rng(8,i=>{const m=Math.max(Math.abs(Math.sin(i*Math.PI/4)),Math.abs(Math.cos(i*Math.PI/4)));return pol(28/m,i*45)}),C=[30,30],Q=[[30,2],[58,30],[30,58],[2,30]],K=[[58,2],[58,58],[2,58],[2,2]];
const seg=(a,b,c,d)=>({d:`M${a} ${b}L${c} ${d}`,x:(a+c)/2,y:(b+d)/2});
const T={g4:grid(4),g3:grid(3),
dots:rng(9,i=>{const x=11+i%3*19,y=11+Math.floor(i/3)*19;return{d:`M${x-9} ${y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z`,x,y}}),
pie:rng(8,i=>arc(0,28,i*45,i*45+45)),sq8:rng(8,i=>poly([C,sq[i],sq[(i+1)%8]])),hex:rng(6,i=>poly([C,pol(28,i*60+30),pol(28,i*60+90)])),
ring:[...rng(8,i=>arc(16,28,i*45,i*45+45)),...rng(4,i=>({...arc(0,16,i*90,i*90+90),in:true}))],
nest:[...rng(4,i=>poly([Q[i],K[i],Q[(i+1)%4]])),...rng(4,i=>({...poly([C,Q[i],Q[(i+1)%4]]),in:true}))],
quad:rng(4,i=>{const x=2+i%2*28,y=2+(i>>1)*28;return poly([[x,y],[x+28,y],[x+28,y+28],[x,y+28]])}),
line:[seg(4,4,56,4),seg(56,4,56,56),seg(4,56,56,56),seg(4,4,4,56),seg(4,4,56,56),seg(56,4,4,56),seg(30,4,30,56),seg(4,30,56,30),seg(30,4,56,30),seg(56,30,30,56),seg(30,56,4,30),seg(4,30,30,4)]};
/* 규칙: 종류마다 id → 자리 옮김표(새 칸 j에 오는 옛 칸). d안쪽각도,바깥각도 / t는 한 칸씩 / lr ud / 줄 이동 */
const geo=(t,f)=>{const Z=T[t],p=Z.map(z=>{const[x,y]=f(z);return Z.findIndex(w=>Math.hypot(w.x-x,w.y-y)<1)});if(p.includes(-1))return null;const q=[];p.forEach((j,i)=>q[j]=i);return q};
const turn=(z,a)=>{const s=Math.sin(a*Math.PI/180),c=Math.cos(a*Math.PI/180),x=z.x-30,y=z.y-30;return[30+x*c-y*s,30+x*s+y*c]};
const O4=[0,1,2,3,7,11,15,14,13,12,8,4],I4=[5,6,10,9],RULE={};
for(const t in T){const M=RULE[t]={};if(t==='line')continue;const has=T[t].some(z=>z.in);
 for(let a=0;a<360;a+=45)for(let b=0;b<360;b+=45){if(!a&&!b||t==='quad'&&a!==b)continue;const p=geo(t,z=>turn(z,z.in?a:b));if(p&&(has||a===b||b))M[`d${a},${b}`]=p}
 if(t!=='quad'){M.lr=geo(t,z=>[60-z.x,z.y]);M.ud=geo(t,z=>[z.x,60-z.y])}
 if(t==='g4')for(let a=0;a<4;a++)for(let b=1;b<12;b++)if(b%3){const p=[];I4.forEach((x,i)=>p[I4[(i+a)%4]]=x);O4.forEach((x,i)=>p[O4[(i+b)%12]]=x);M[`t${a},${b}`]=p}
 if(t==='g4'||t==='g3'){const n=t==='g4'?4:3;for(const[k,dx,dy]of[['R',1,0],['L',-1,0],['D',0,1],['U',0,-1]])M[k]=rng(n*n,j=>(Math.floor(j/n)-dy+n)%n*n+(j%n-dx+n)%n)}
 M.same=T[t].map((_,i)=>i)}
const IDS=[...new Set(Object.values(RULE).flatMap(Object.keys))],VS=['','all','in','out'];
const flip=x=>x.length>1?x.slice(0,2)+(1-x[2]):x==='1'?'0':'1',spin=(x,k)=>'TR'.includes(x[0])?x[0]+(+x[1]+k)%4+x[2]:x;
const ap=(g,id,v='')=>{const p=RULE[g.f][id];if(!p)return null;const Z=T[g.f],k=g.f==='quad'&&id[0]==='d'?+id.split(',')[1]/90:0,c=p.map((i,j)=>{let x=g.c[i];if(k)x=spin(x,k);return v==='all'||v==='in'&&Z[j].in||v==='out'&&!Z[j].in?flip(x):x});return{f:g.f,c:g.f==='quad'?c:c.join('')}};
const ks=g=>g.f+[...g.c].join(''),eq=(a,b)=>a&&a.f===b.f&&ks(a)===ks(b);
const at=(col,dg,l,s)=>{const r=dg?(l+s)%3:l;return col?s*3+r:r*3+s},POST=['same','lr','ud','d90,90','d180,180','d270,270'];
const fits=G=>{for(const col of[0,1]){for(const dg of[0,1]){const L=[0,1,2].map(l=>[0,1,2].map(s=>G[at(col,dg,l,s)]));if(L.some(l=>l[0].f!==l[1].f||l[1].f!==l[2].f))continue;
   for(const id of IDS)for(const v of VS)if((id!=='same'||v)&&L.every(l=>eq(ap(l[0],id,v),l[1])&&eq(ap(l[1],id,v),l[2])))return true}
  const L=[0,1,2].map(l=>[0,1,2].map(s=>G[at(col,0,l,s)]));if(L.some(l=>l[0].f!==l[1].f||l[1].f!==l[2].f||l[0].f==='quad'))continue;
  for(const[a,b,r]of[[0,1,2],[0,2,1],[1,2,0]])for(const po of POST){const m={};if(L.every(l=>{const p=po==='same'?l[0].c&&[...l[0].c].map((_,i)=>i):RULE[l[0].f][po];return p&&p.every((i,j)=>{const k=l[a].c[i]+l[b].c[i],x=l[r].c[j];return(m[k]??=x)===x})}))return true}}return false};
const cnt=g=>[...g.c].filter(x=>x.at(-1)==='1').length;
const mk=(f,lo=.3,hi=.65)=>{const n=T[f].length;for(let z=0;z<300;z++){const c=f==='quad'?SH(['T','R','O','S']).map((s,i)=>s+('TR'.includes(s)?I(0,3):0)+(Math.random()<.5?1:0)):rng(n,()=>Math.random()<(lo+hi)/2?'1':'0').join(''),g={f,c},k=cnt(g);if(f==='quad'?k===1||k===3:k>=Math.max(1,n*lo)&&k<=n*hi)return g}throw 0};
const nudge=(g,m=1)=>{const J=SH([...g.c].map((_,i)=>i)).slice(0,m),c=[...g.c].map((x,i)=>J.includes(i)?flip(x):x);return{f:g.f,c:g.f==='quad'?c:c.join('')}};
const NO='①②③④⑤';
// 정답과 오답 후보로 오지선다를 만들고, 몇 칸만 보면 답이 남는지 찾는다
const finish=(G,hole,W,q,src)=>{const A=G[hole],O=[A];for(const w of W)if(w&&O.length<5&&!O.some(x=>eq(x,w)))O.push(w);need(O.length===5);for(const w of O.slice(1)){const H=[...G];H[hole]=w;need(!fits(H))}
 const o=SH(O),a=o.indexOf(A),m=[];let left=[...o];while(left.length>1&&m.length<3){let b=-1,n=left.length;for(let i=0;i<A.c.length;i++){const k=left.filter(x=>x.c[i]===A.c[i]).length;if(k<n){n=k;b=i}}m.push(b);left=left.filter(x=>x.c[b]===A.c[b])}need(left.length===1);
 const one=G.map((g,i)=>i===hole?null:g),step=src(m),th=A.f==='line'?'색칠한 선':'색 테두리 칸';
 return{stem:'다음 도형에 적용된 규칙을 찾아 ?에 해당하는 도형을 고르시오.',body:[{k:'box9',v:one}],o:o.map(px=>({px})),a,cols:3,cue:q.cue,fast:q.fast,step,end:`${th} ${m.length===1?'하나':m.length===2?'둘':'셋'}만 맞춰 보면 **${NO[a]}**만 남는다.`,...(q.trap?{trap:q.trap}:{})}};
const ROT=[['d90,90','시계 방향으로 90° 회전'],['d270,270','시계 반대 방향으로 90° 회전']],E8=[['d45,45','시계 방향으로 45° 회전'],['d315,315','시계 반대 방향으로 45° 회전']],MV=[['R','오른쪽으로 한 칸씩 이동'],['L','왼쪽으로 한 칸씩 이동'],['D','아래로 한 칸씩 이동'],['U','위로 한 칸씩 이동']];
const BACK={'d90,90':'d270,270','d270,270':'d90,90','d45,45':'d315,315','d315,315':'d45,45',R:'L',L:'R',D:'U',U:'D'};
// 한 줄을 따라 같은 변환이 이어지는 문제
function chain(F,id,v,name,dg,wrong,text){const col=I(0,1),L=F.map(f=>{for(let z=0;z<60;z++){const a=mk(f),b=ap(a,id,v),c=ap(b,id,v);if(!eq(a,b)&&!eq(b,c)&&!eq(a,c)&&(v!=='all'||f==='quad'||cnt(a)*2!==a.c.length))return[a,b,c]}throw 0});
 const G=[];L.forEach((l,i)=>l.forEach((g,s)=>G[at(col,dg,i,s)]=g));need(fits(G)&&new Set(G.map(ks)).size===9);
 const s=P([2,2,2,2,1,0]),l=dg?I(0,2):P([2,2,0,1]),hole=at(col,dg,l,s),A=L[l][s],B=s?L[l][s-1]:L[l][1],perm=RULE[A.f][id];
 const W=[...SH([...wrong(B,A),...(A.f==='quad'?[]:[nudge(A,2)])]),nudge(A),nudge(A),nudge(A,2)].filter(x=>x&&!eq(x,A));
 const go=col?'세로로 내려갈수록':'가로로 갈수록';
 const rule=dg?`다음 ${col?'행':'열'}의 도형은 앞 ${col?'행':'열'}을 ${name}한 뒤 ${col?'오른쪽':'아래쪽'} ${col?'열':'행'}으로 한 칸 옮긴 것`:`${go} ${name}`;
 return finish(G,hole,W,{cue:text.cue,fast:[rule,...(text.fast?.(L,l)||[])],trap:text.trap},m=>({v:[[B,m.map(j=>s?perm[j]:perm.indexOf(j))],[A,m]],t:s?'규칙 한 번':'거꾸로 한 번'}))}
const same=(pool,p=.3)=>{const x=P(pool);return Math.random()<p?SH(pool).slice(0,3):[x,x,x]};
const FX={
rot(){const r=Math.random(),[F,[id,n]]=r<.6?[same(['g4','sq8','nest','ring','quad','g3','pie']),P(ROT)]:r<.8?[['pie','pie','pie'],P(E8)]:[['g4','g4','g4'],P(MV)];
 const mv='RLDU'.includes(id);return chain(F,id,'',n,0,(B,A)=>mv?[...'RLDU'].map(k=>ap(B,k)).concat(ap(A,id)):[ap(B,BACK[id]),ap(A,BACK[id]==='d315,315'||id==='d315,315'?id:'lr'),ap(A,'ud'),ap(B,'lr'),ap(A,'all')],
 {cue:'음영 칸 수가 그대로면 회전이나 이동. 눈에 띄는 칸 하나만 따라가기',trap:mv?'끝을 넘어간 줄은 반대쪽에서 나온다.':''})},
inv(){const r=Math.random(),[F,[id,n]]=r<.7?[same(['g4','sq8','ring','quad','nest','pie']),P(ROT)]:r<.85?[['pie','pie','pie'],P(E8)]:[['g4','g4','g4'],P(MV)];
 return chain(F,id,'all',`${n}하면서 색 반전`.replace(/이동하면서/,'이동하면서'),0,(B,A)=>[ap(A,'same','all'),ap(B,BACK[id],'all'),ap(B,BACK[id]),ap(B,id),F[0]==='quad'?ap(A,'d180,180'):ap(A,'lr')],
 {cue:'음영 칸 수가 바뀌면 색 반전부터 의심',fast:L=>{const q=L[0][0];return[`첫 도형의 음영이 ${cnt(q)}${q.f==='quad'?'개':'칸'}, 다음 도형은 ${cnt(L[0][1])}${q.f==='quad'?'개':'칸'}으로 바뀐다. 둘을 더하면 전체 ${q.c.length}${q.f==='quad'?'개':'칸'}`]},trap:'한 칸 건너 도형은 색 반전이 두 번이라 색이 원래대로다.'})},
io(){const X=[['d90,270','','안쪽은 시계 방향 90°, 바깥쪽은 시계 반대 방향 90° 회전'],['d270,90','','안쪽은 시계 반대 방향 90°, 바깥쪽은 시계 방향 90° 회전'],['d0,90','in','바깥쪽은 시계 방향 90° 회전, 안쪽은 색 반전'],['d0,270','in','바깥쪽은 시계 반대 방향 90° 회전, 안쪽은 색 반전'],['d90,0','out','안쪽은 시계 방향 90° 회전, 바깥쪽은 색 반전'],['d270,0','all','안쪽은 시계 반대 방향 90° 회전, 전체는 색 반전']],Y=[['t1,11','','안쪽은 시계 방향, 바깥쪽은 시계 반대 방향으로 한 칸씩 이동'],['t3,1','','안쪽은 시계 반대 방향, 바깥쪽은 시계 방향으로 한 칸씩 이동'],['t1,1','','안쪽과 바깥쪽 모두 시계 방향으로 한 칸씩 이동']];
 const fine=Math.random()<.4,[id,v,n]=P(fine?Y:X),F=fine?['g4','g4','g4']:same(['g4','ring','nest'],.35);const other=SH((fine?Y:X).filter(x=>x[0]!==id));
 return chain(F,id,v,n,0,(B,A)=>[...other.map(x=>ap(B,x[0],x[1])),ap(B,id,v==='all'?'':'all'),ap(B,'d90,90',v)],{cue:'안쪽과 바깥쪽을 나눠서 한쪽만 먼저 확정',trap:'한쪽만 맞는 선지가 섞여 있다. 안쪽으로 줄이고 바깥쪽으로 끝낸다.'})},
diag(){const r=Math.random(),[F,[id,n],v]=r<.55?[same(['g4','sq8','nest','ring','quad','pie'],.5),P(ROT),P(['','','all'])]:r<.75?[['pie','pie','pie'],P(E8),P(['','all'])]:[['g4','sq8','ring'],['same',''],'all'];
 const rn=id==='same'?'색 반전':v?`${n}·색 반전`:n;return chain(F,id,v,rn,1,(B,A)=>[ap(A,'same','all'),ap(B,BACK[id]||'lr',v),ap(B,id,v?'':'all'),ap(A,'d180,180'),ap(A,'d90,90')],{cue:'같은 줄에서 짝이 안 맞으면 대각선으로 찾기',trap:'맨 끝 줄을 넘어가면 반대쪽 첫 줄로 돌아온다.'})},
add(){const H={or:['10','음영을 모두 합친다',(a,b)=>a|b],xor:['','겹친 음영은 지워진다',(a,b)=>a^b],and:['','둘 다 음영인 칸만 남는다',(a,b)=>a&b],xnor:['','색이 같으면 음영, 다르면 흰색',(a,b)=>1-(a^b)],nor:['','합친 뒤 색 반전',(a,b)=>1-(a|b)]},line=Math.random()<.18,h=P(line?['xor','xor','or','and']:['or','xor','xor','and','and','xnor','nor','nor']),po=!line&&Math.random()<(h==='or'?.6:.12)?P(['lr','lr','ud']):'same',f=H[h][2],den=h==='and'?[.45,.75]:h==='or'||h==='nor'?[.15,.45]:[.3,.65];
 const F=line?['line','line','line']:same(['g4','g3','pie','sq8','hex','dots','g4'],.35),col=I(0,1),idp=g=>po==='same'?rng(g.c.length,i=>i):RULE[g.f][po],comb=(a,b,k=f,p=idp(a))=>({f:a.f,c:p.map(i=>k(+a.c[i],+b.c[i])).join('')});
 const L=F.map(x=>{for(let z=0;z<80;z++){const a=mk(x,...den),b=mk(x,...den),r=comb(a,b),k=cnt(r);if(k>0&&k<r.c.length&&!eq(a,b)&&!eq(r,a)&&!eq(r,b))return[a,b,r]}throw 0});
 const G=[];L.forEach((l,i)=>l.forEach((g,s)=>G[at(col,0,i,s)]=g));need(fits(G)&&new Set(G.map(ks)).size===9);
 const free=h==='xor'||h==='xnor',s=free&&po==='same'?P([2,2,2,1,0]):2,l=P([2,2,0,1]),A=L[l][s],[a,b]=[0,1,2].filter(x=>x!==s).map(x=>L[l][x]),p=s===2?idp(A):rng(A.c.length,i=>i);
 const W=[...SH([...Object.keys(H).filter(k=>k!==h&&!(line&&(k==='xnor'||k==='nor'))).map(k=>comb(a,b,H[k][2],p)),...(po==='same'?[]:[comb(a,b,f,rng(A.c.length,i=>i))]),nudge(A),nudge(A,2)]),nudge(A),nudge(A),nudge(A,2),nudge(A,2)].filter(x=>!eq(x,A)&&cnt(x)>0);
 const u=(x,y)=>f(x,y)?'음영':'흰색',po2=po==='same'?'':`, 그다음 ${po==='lr'?'좌우':'상하'}로 뒤집는다`;
 return finish(G,at(col,0,l,s),W,{cue:line?'선이 늘거나 사라지면 두 도형을 겹쳐 보기':'회전으로 안 풀리면 두 도형을 겹쳐 보기',fast:[line?`${col?'세로로 위의':'가로로 앞의'} 두 도형을 겹치면 ${h==='xor'?'겹치는 선은 지워진다':h==='or'?'선이 모두 합쳐진다':'겹치는 선만 남는다'}`:`${col?'세로로 위의':'가로로 앞의'} 두 도형을 겹친다. ${H[h][1]}${po2}`,...(line?[]:[`음영+음영 = ${u(1,1)}, 음영+흰색 = ${u(1,0)}, 흰색+흰색 = ${u(0,0)}`]),...(s===2?[]:['?가 앞쪽에 있어도 나머지 두 도형을 같은 방법으로 겹치면 된다'])],trap:po==='same'?'':'뒤집기를 빠뜨린 선지가 섞여 있다.'},m=>({v:[[a,m.map(j=>p[j])],[b,m.map(j=>p[j])],[A,m]],add:1}))}};
/* 그리기 */
const gl=(x,cx,cy)=>{const f=x[2]==='1'?'#85858e':'#fff',s=`fill="${f}" stroke="#1a1a1c" stroke-width="1.3" stroke-linejoin="round"`;return x[0]==='O'?`<circle cx="${cx}" cy="${cy}" r="8.5" ${s}/>`:x[0]==='S'?`<rect x="${cx-8}" y="${cy-8}" width="16" height="16" ${s}/>`:`<path d="${x[0]==='T'?'M0 -8.5L9 7.5H-9Z':'M-8 -8V8H8Z'}" transform="translate(${cx} ${cy}) rotate(${x[1]*90})" ${s}/>`};
const svg=(g,m=[])=>{const Z=T[g.f],B=k=>`stroke="${['#1b43b8','#e8590c','#0b8f6a'][k]}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;let s='';if(g.f==='line')s=`${[...g.c].map((x,i)=>x==='1'?`<path d="${Z[i].d}" stroke="#1a1a1c" stroke-width="2" stroke-linecap="round"/>`:'').join('')}${m.map((i,k)=>`<path d="${Z[i].d}" ${B(k)}${g.c[i]==='1'?'':' stroke-dasharray="1 7"'}/>`).join('')}`;
 else s=Z.map((z,i)=>`<path d="${z.d}" fill="${g.f!=='quad'&&g.c[i]==='1'?'#85858e':'#fff'}" stroke="#1a1a1c" stroke-width="1.3" stroke-linejoin="round"/>`).join('')+(g.f==='quad'?g.c.map((x,i)=>gl(x,Z[i].x,Z[i].y)).join(''):'')+m.map((i,k)=>`<path d="${Z[i].d}" fill="none" ${B(k)}/>`).join('');
 return`<svg class="px" viewBox="0 0 60 60" width="120" fill="none" role="img" aria-label="도형">${s}</svg>`};
self.WFIG={FX,svg,fits};
}
