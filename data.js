// 자료해석 표 문제 생성기. 표와 선지 다섯 개를 새로 만들고, 선지마다 나눗셈 없이 판단하는 법을 함께 낸다.
{
const I=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[I(0,a.length-1)],shuf=a=>{for(let i=a.length-1;i>0;i--){const j=I(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const f=n=>(Math.round(n*10)/10).toLocaleString('en-US');
const jo=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-0xAC00;return w+(c>=0&&c<11172?c%28?a:b:/[0136-8LMNR]$/.test(w)?a:b)};
const TH=[['산업별 수출액','억 달러',['반도체','자동차','석유화학','디스플레이','조선']],['지역별 신규 가입자 수','천 명',['수도권','충청권','호남권','영남권','강원권']],['에너지원별 발전량','GWh',['태양광','풍력','수력','바이오','연료전지']],['업종별 연구개발비','십억 원',['전자','기계','화학','제약','통신']],['교통수단별 이용객 수','만 명',['철도','버스','지하철','항공','선박']],['제품별 판매량','천 대',['노트북','태블릿','스마트폰','모니터','프린터']],['연령대별 이용자 수','천 명',['20대','30대','40대','50대','60대']]];
const Y=[2021,2022,2023,2024,2025];
// 선지 종류: 요청한 참·거짓(want)에 맞고 기준에서 적당히 떨어진 문장만 낸다. lv 0 눈으로, 1 곱셈 한 번, 2 비교 두 번
const K={
 trend(T,N,want){const a=I(0,N.length-1),r=T[a],k=[1,2,3,4].find(i=>r[i]<=r[i-1]);if(!k!==want)return;return{lv:0,t:`${N[a]}의 수치는 매년 증가하였다.`,w:k?`${Y[k]}년에 ${f(r[k-1])} → ${f(r[k])}. 꺾인 해 하나만 찾으면 끝`:'왼쪽에서 오른쪽으로 훑어 꺾이는 해가 없으면 끝'}},
 rank(T,N,want){const[a,b]=shuf(N.map((_,i)=>i)),k=[0,1,2,3,4].find(i=>T[a][i]<=T[b][i]);if(!k&&k!==0){if(!want)return}else if(want||k===0&&T[a].every((v,i)=>v<T[b][i]))return;return{lv:0,t:`매년 ${jo(N[a],'이','가')} ${N[b]}보다 많다.`,w:k==null?'두 줄만 위아래로 비교. 뒤집힌 해가 없다':`${Y[k]}년에 ${f(T[a][k])}, ${f(T[b][k])}로 ${T[a][k]===T[b][k]?'같다':'뒤집힌다'}`}},
 grow(T,N,want,h){const a=I(0,N.length-1),y=I(1,4),p=T[a][y-1],d=T[a][y]-p,r=pick([5,10,15,20,25,30]),x=p*r/100,q=d/x;if(d<=0||(q>=1)!==want||Math.abs(q-1)<(h?.03:.08)||Math.abs(q-1)>.45)return;const how={5:'10%의 절반',10:'자리만 한 칸',15:'10% + 5%',20:'10%의 두 배',25:'4로 나누기',30:'10%의 세 배'}[r];return{lv:1,t:`${Y[y]}년 ${N[a]}의 전년 대비 증가율은 ${r}% 이상이다.`,w:`옛 값 ${f(p)}의 ${r}%(${how}) = ${f(x)}. 증가량 ${f(d)} ${want?'≥':'<'} ${f(x)}`}},
 multi(T,N,want,h){const[a,b]=shuf(N.map((_,i)=>i)),y=I(0,4),n=pick([1.5,2,3]),x=T[b][y]*n,q=T[a][y]/x;if((q>=1)!==want||Math.abs(q-1)<(h?.02:.05)||Math.abs(q-1)>.3)return;return{lv:1,t:`${Y[y]}년 ${jo(N[a],'은','는')} ${N[b]}의 ${n}배 이상이다.`,w:`나누지 말고 작은 쪽에 곱하기. ${f(T[b][y])} × ${n} = ${f(x)} ${want?'≤':'>'} ${f(T[a][y])}`}},
 share(T,N,want,h){const a=I(0,N.length-1),y=I(0,4),[l,k]=pick([['20%',4],['25%',3],['3분의 1',2],['50%',1]]),v=T[a][y],o=T.reduce((s,r)=>s+r[y],0)-v,q=v*k/o;if((q>=1)!==want||Math.abs(q-1)<(h?.03:.07)||Math.abs(q-1)>.35)return;return{lv:2,t:`${Y[y]}년 전체에서 ${jo(N[a],'이','가')} 차지하는 비중은 ${l} 이상이다.`,w:`${l} 이상이면 ${k>1?k+'배가 ':''}나머지 합 이상. ${f(v)}${k>1?` × ${k} = ${f(v*k)}`:''} ${want?'≥':'<'} 나머지 ${f(o)}`}},
 avg(T,N,want,h){const a=I(0,N.length-1),r=T[a],m=r.reduce((s,v)=>s+v,0)/5,u=m>1000?100:10,k=Math.round(m/u)*u+pick([0,0,u,-u]),s=r.reduce((x,v)=>x+v-k,0);if((s>=0)!==want||Math.abs(s)<(h?.01:.03)*k)return;return{lv:2,t:`${N[a]}의 5년 평균은 ${f(k)} 이상이다.`,w:`${f(k)} 기준 편차만 더하기. ${r.map(v=>(v<k?'−':'+')+f(Math.abs(v-k))).join(' ')} = ${s<0?'−':'+'}${f(Math.abs(s))}`}},
 comp(T,N,want,h){const[a,b]=shuf(N.map((_,i)=>i)),y=I(1,4),p=T[a][y-1],q=T[b][y-1],d=T[a][y]-p,e=T[b][y]-q;if(d<=0||e<=0)return;const m=p/d,n=q/e,z=n/m;if((z>1)!==want||Math.abs(z-1)<(h?.08:.2)||z>2.5||z<.4||Math.max(m,n)>40)return;return{lv:2,t:`${Y[y]}년 전년 대비 증가율은 ${jo(N[a],'이','가')} ${N[b]}보다 높다.`,w:`곱하기 몇: 옛 값이 증가량의 몇 배인지. ${N[a]} ${f(p)}/${f(d)} ≈ ${f(m)}배, ${N[b]} ${f(q)}/${f(e)} ≈ ${f(n)}배. 배수가 작은 쪽이 높다`}}};
const no=i=>'①②③④⑤'[i];
function gen(level){const h=level==='hard';
 for(let z=0;z<300;z++){const[cap,unit,all]=pick(TH),N=/연령/.test(cap)?all.slice(0,4):shuf([...all]).slice(0,4),M=h?I(3,9)*10:10;
  const T=N.map(()=>{let v=I(12,48)*(h?M:10)+I(0,9);return Y.map((_,i)=>i?v=Math.round(v*(1+(Math.random()<.22?-I(2,15):I(3,34))/100)):v)});
  const ok=Math.random()<.5,at=I(0,4),ks=shuf(Object.keys(K)).slice(0,5),L=[];
  for(let i=0;i<5;i++){let s;for(let t=0;t<60&&!s;t++)s=K[ks[i]](T,N,i===at?ok:!ok,h);if(!s)break;L.push(s)}
  if(L.length<5)continue;
  const g=l=>L.map((s,i)=>s.lv===l?i:-1).filter(i=>i>=0),ex=[],A=L[at].lv;
  const say=['계산이 필요 없는','곱셈 한 번이면 되는'];
  for(let l=0;l<A&&l<2;l++)if(g(l).length)ex.push({ok:1,t:`${say[l]} 선지 ${g(l).map(no).join(', ')}${ex.length?' 차례':'부터 본다'}. 답이 아니다.`});
  ex.push({ok:1,t:`${A<2?say[A]+' ':'이제 '}${no(at)}에서 답이 나온다. ${L[at].w.replace(/</g,'&lt;')}`},{ok:1,t:'답이 나오면 남은 선지는 보지 않고 넘어간다.'});
  return{type:'data',stem:`다음 자료에 대한 설명으로 ${ok?'옳은':'옳지 않은'} 것은?`,body:[{k:'table',cap,unit,head:['구분',...Y.map(y=>y+'년')],rows:N.map((n,i)=>[n,...T[i]])}],opts:L.map(s=>s.t),why:L.map((s,i)=>`${(i===at)===ok?'맞다':'틀리다'}. ${s.w}`),ans:at,ex,tip:'data'}}
 return gen(level)}
self.APT_DATA={K,TH,Y};
self.APT_CALC.MODE={tbl:{name:'표 해석',gen},...self.APT_CALC.MODE};
self.APT_CALC.TIPS.data='<h4>푸는 순서</h4><ol><li>제목, 단위, 가로축과 세로축만 확인</li><li>"매년 증가", "매년 많다"처럼 눈으로 되는 선지부터</li><li>증가율과 배수는 나누지 말고 기준값을 곱해서 비교</li><li>비중은 나머지 합과 비교. 20%는 4배, 25%는 3배, 3분의 1은 2배</li><li>평균은 기준값과의 편차만 더하기</li></ol>';
}
