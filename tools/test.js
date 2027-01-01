const{solve,run,costs}=require('./solve.js');require('../ai.js');const S=Sim;
STAGES.forEach((L,i)=>{const r=run(L,L.sol),k=costs(L.sol),s0=run(L,[]).s.saved;const t=r&&(r.s.tick/30|0);
 // 실제 예산·협동 역할로도 확인
 const q=m=>{const s=S.create(L,m);for(const[a,x,y]of L.sol)if(!S.apply(s,m==='coop'?S.TOOLS[a].role:0,a,x,y))return 'FAIL '+[a,x,y]+S.check(s,m==='coop'?S.TOOLS[a].role:0,a,x,y);while(!s.over)S.step(s);return s.saved+'/'+L.need};
 const one=L.coop?[0,1].map(o=>solve(L,o,1500)?.saved):'-';const b=solve(L,-1,3000);
 console.log(i+1,L.name,'풀이',r?.s.saved,'초',t,'비용',k,'par',L.par,'빈손',s0,'solo',q('solo'),'coop',q('coop'),'혼자역할',one,'탐색최선',b.saved,b.cost,JSON.stringify(b.c))});
ARENAS.forEach((L,i)=>{for(const[a,b]of[['none','none'],['normal','normal'],['easy','normal'],['normal','hard'],['none','easy']]){let w=[0,0,0],sc=[0,0],ms=0;for(let n=0;n<6;n++){let sd=n*99+5;const rnd=()=>((sd=(Math.imul(sd,1103515245)+12345)>>>0)>>>8)/16777216;const s=S.create(L,'versus',[n%3,(n+1+(n>2))%3]);const p=[a,b].map((l,q)=>l==='none'?null:AI.create(l,q,rnd));while(!s.over){const t0=performance.now();p.forEach((A,q)=>{const c=A&&A.think(s);if(c)S.apply(s,q,...c)});ms=Math.max(ms,performance.now()-t0);S.step(s)}w[s.win]++;sc[0]+=s.score[0];sc[1]+=s.score[1]}
 console.log(L.name,a,b,'승/승/무',w,'평균',sc.map(v=>(v/6).toFixed(1)),'최대ms',ms.toFixed(0))}});
