const FX=(()=>{const sky=$("sky"),fx=$("fx"),a=sky.getContext("2d"),b=fx.getContext("2d");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,R=Math.random,TAU=Math.PI*2;
let W,H,stars=[],hearts=[],P=[],meteor=null,show=0,next=0,rockets=[],rings=[];
function size(){W=sky.width=fx.width=innerWidth;H=sky.height=fx.height=innerHeight;
stars=Array.from({length:Math.min(260,W*H/3500|0)},()=>({x:R()*W,y:R()*H,r:R()*1.5+.3,p:R()*TAU,c:["#fff","#fff","#ffd27a","#ffb3cf","#a9d8ff"][R()*5|0]}));
hearts=Array.from({length:calm?0:14},()=>({x:R()*W,y:R()*H,v:.2+R()*.5,s:8+R()*12,p:R()*TAU}))}
size();addEventListener("resize",size);
function star(x,y,r){a.beginPath();for(let i=0;i<8;i++){const g=i*TAU/8,d=i%2?r*.35:r*3;a.lineTo(x+Math.cos(g)*d,y+Math.sin(g)*d)}a.fill()}
function spark(x,y,vx,vy,h,g,d){P.push({x,y,vx,vy,h,g,d,l:1})}
function burst(x=W*(.15+R()*.7),y=H*(.12+R()*.35)){const h=R()*360,heart=R()<.6,k=Math.min(W,H)/1600+.1;
for(let i=0;i<80;i++){const t=i/80*TAU,v=R()*6+1;heart?spark(x,y,16*Math.sin(t)**3*k,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*k,h,.03,.011):spark(x,y,Math.cos(t)*v,Math.sin(t)*v,h+R()*60,.05,.013)}}
function confetti(){for(let i=0;i<120;i++)spark(W/2,H*.6,(R()-.5)*14,-5-R()*10,R()*360,.22,.007)}
addEventListener("pointerdown",e=>{for(let i=0;i<10;i++)spark(e.clientX,e.clientY,(R()-.5)*4,(R()-.5)*4,35+R()*20,.04,.03)});
requestAnimationFrame(function loop(ms){a.clearRect(0,0,W,H);b.clearRect(0,0,W,H);
stars.forEach((s,i)=>{a.globalAlpha=calm?.7:.35+.65*Math.abs(Math.sin(ms/900+s.p));a.fillStyle=s.c;i%14?a.fillRect(s.x,s.y,s.r,s.r):star(s.x,s.y,s.r*1.6)});
a.globalAlpha=.3;a.fillStyle="#ff8fb3";hearts.forEach(o=>{o.y-=o.v;if(o.y<-20)o.y=H+20;a.font=o.s+"px serif";a.fillText("♥",o.x+Math.sin(ms/1000+o.p)*14,o.y)});a.globalAlpha=1;
if(!meteor&&!calm&&R()<.008)meteor={x:R()*W,y:R()*H*.4,l:1};
if(meteor){const m=meteor,g=a.createLinearGradient(m.x,m.y,m.x-110,m.y-50);g.addColorStop(0,"#fff");g.addColorStop(1,"#fff0");a.strokeStyle=g;a.globalAlpha=Math.max(0,m.l);a.lineWidth=2;a.beginPath();a.moveTo(m.x,m.y);a.lineTo(m.x-110,m.y-50);a.stroke();a.globalAlpha=1;m.x+=11;m.y+=5;m.l-=.018;if(m.l<=0)meteor=null}
if(ms<show&&ms>next){rockets.push({x:W*(.15+R()*.7),y:H,ty:H*(.12+R()*.3)});rings.push({x:R()*W,y:R()*H,r:0,h:R()*360});next=ms+450}
rockets=rockets.filter(r=>{r.y-=11;b.fillStyle="#fff3c4";b.fillRect(r.x,r.y,3,12);if(r.y>r.ty)return true;burst(r.x,r.y);return false});
rings=rings.filter(o=>{o.r+=7;if(o.r>220)return false;b.fillStyle=`hsla(${o.h},80%,65%,${.3*(1-o.r/220)})`;b.beginPath();b.arc(o.x,o.y,o.r,0,TAU);b.fill();return true});
P=P.filter(p=>(p.l-=p.d)>0&&p.y<H+20);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.98;p.vy*=.98;b.fillStyle=`hsla(${p.h},100%,70%,${p.l})`;b.fillRect(p.x,p.y,3,3)});
requestAnimationFrame(loop)});
return{party(){if(calm)return;confetti();burst();show=performance.now()+7000}}})();
