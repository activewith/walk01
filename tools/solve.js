require('../sim.js');require('../levels.js');const S=Sim;
let seed=7;const R=n=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return (seed>>>8)%n};
const costs=c=>{const r=[0,0];c.forEach(k=>r[S.TOOLS[k[0]].role]+=S.TOOLS[k[0]].cost);return r};
function run(L,c,mode='solo',roleOnly=-1){const l={...L,energy:[99,99]};const s=S.create(l,mode==='x'?'solo':'solo');s.ev=null;
 const seen=new Set;for(const[t,x,y]of c)if(!S.apply(s,0,t,x,y))return null;
 let guard=0;while(!s.over){S.step(s);for(const m of s.toys)seen.add(m.y*26+m.x)}return{s,seen}}
function solve(L,role=-1,iters=6000){let best=null;
 for(let rs=0;rs<14;rs++){let cur=[],r=run(L,[]),sc=val(L,r,[]);
  for(let i=0;i<iters/10;i++){let c=cur.slice();const op=R(10);if(op<6||!c.length){const cells=[...r.seen];const q=cells[R(cells.length)];let t=R(8);if(role>=0&&S.TOOLS[t].role!==role)continue;let x=q%26+R(3)-1,y=(q/26|0)+R(3)-1;c.splice(R(c.length+1),0,[t,x,y])}else if(op<9)c.splice(R(c.length),1);else{const k=R(c.length);c[k]=[c[k][0],c[k][1]+R(3)-1,c[k][2]]}
   if(c.length>10)continue;const n=run(L,c);if(!n)continue;const v=val(L,n,c);if(v>=sc||R(100)<2){cur=c;r=n;sc=v;if(!best||v>best.v)best={v,c,saved:n.s.saved,cost:costs(c)}}}}
 return best}
function val(L,r,c){let k=costs(c);let d=0;/*progress*/const s=r.s;let base=s.saved*100-(k[0]+k[1]);
 for(const t of s.teams){let m=99;for(const q of r.seen){const x=q%26,y=q/26|0;m=Math.min(m,Math.abs(x-t.box[0])+Math.abs(y-t.box[1])*1.5)}base-=m*4}
 return base}
module.exports={solve,run,costs};
if(require.main===module)STAGES.forEach((L,i)=>{const b=solve(L);const e0=run(L,[]).s.saved,a=solve(L,0,3000),z=solve(L,1,3000);
 console.log(i+1,L.name,'빈손',e0,'최선',b.saved,'/need',L.need,'비용',b.cost,'예산',L.energy,JSON.stringify(b.c),'| 첫째만',a?.saved,'둘째만',z?.saved)})
