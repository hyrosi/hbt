let run=0;const nap=ms=>new Promise(r=>setTimeout(r,ms));
async function story(){const id=++run,el=$("say");$("intro").hidden=false;
for(const line of STORY){if(id!==run)return;const [kind,text]=Array.isArray(line)?line:["",line];el.className=kind;el.textContent=text;
el.animate([{opacity:0,transform:"translateY(-24px) skewX(12deg)"},{opacity:1,transform:"none"}],{duration:700,easing:"ease-out"});
if(kind==="chat"){const a=Array.from(text);for(let i=1;i<=a.length;i++){if(id!==run)return;el.textContent=a.slice(0,i).join("");await nap(40)}}
await nap(2100);if(id!==run)return;el.animate([{opacity:1},{opacity:0,transform:"translateY(24px) skewX(-12deg)"}],{duration:400,fill:"forwards"});await nap(400);el.getAnimations().forEach(x=>x.cancel())}
$("intro").hidden=true}
$("sk1").onclick=()=>{run++;$("intro").hidden=true};
// mưa chữ, chữ ghép từ hạt, chân dung vẽ bằng tên
let skip=false,home=false,back=false;$("sk2").onclick=()=>{back=true;skip=true};
$("home").onclick=()=>{home=true;skip=true};
async function mosaic(){skip=false;home=false;back=false;$("mo").hidden=false;const cv=$("moc"),x=cv.getContext("2d"),W=cv.width=innerWidth,H=cv.height=innerHeight,drops=Array.from({length:W/16+1|0},()=>Math.random()*-40);
const grid=(n,m,draw)=>{const t=document.createElement("canvas");t.width=n;t.height=m;const g=t.getContext("2d");draw(g);return g.getImageData(0,0,n,m).data};
const play=(n,m,d,cw,text,dur=4200)=>new Promise(res=>{const ox=(W-n*cw)/2,oy=(H-m*cw)/2,delay=Array.from({length:n*m},Math.random),t0=performance.now();let k=0;
requestAnimationFrame(function f(now){const e=now-t0;if(skip||e>dur)return res();x.fillStyle="#000";x.fillRect(0,0,W,H);
x.font="14px monospace";x.fillStyle="#ff5fa255";if(k++%3===0)drops.forEach((y,i)=>drops[i]=y*16>H&&Math.random()>.9?0:y+1);drops.forEach((y,i)=>{for(let j=0;j<6;j++)x.fillText("Vy♥"[(i+y+j|0)%3],i*16,(y-j)*16)});
x.font="bold "+cw*1.25+"px monospace";for(let i=0;i<n*m;i++){if(delay[i]>e/Math.min(1600,dur*.5)||d[i*4+3]<90)continue;x.fillStyle=text?"#ffd1e6":`rgb(${d[i*4]},${d[i*4+1]},${d[i*4+2]})`;x.fillText(text?"•":"Vy"[i%2],ox+i%n*cw,oy+(i/n|0)*cw+cw)}
requestAnimationFrame(f)})});
const word=async(txt,dur)=>{const n=96,m=Math.ceil(n*H/W);await play(n,m,grid(n,m,g=>{g.textAlign="center";g.font="bold 16px sans-serif";const p=txt.split("|");p.forEach((q,i)=>g.fillText(q,n/2,m/2+(i-(p.length-1)/2)*21,n-4))}),W/n,true,dur)};
$("sk2").hidden=false;
await play(1,1,[0,0,0,0],1,true,2500); // mưa chữ
for(const d of ["3","2","1"]){if(!skip)await word(d,1100)} // đếm ngược
for(const t of ["Chúc mừng|sinh nhật","Vy của|anh","Anh thương|em"]){if(!skip)await word(t,2800)}
if(!skip)await portrait(x,W,H);
$("mo").hidden=true}
async function portrait(x,W,H){const im=new Image();im.src=PHOTOS[0][0];await im.decode().catch(()=>{});
const n=64,t=document.createElement("canvas");t.width=t.height=n;const g=t.getContext("2d");g.drawImage(im,0,0,n,n);const d=g.getImageData(0,0,n,n).data;
const cw=Math.min(W*.96,H*.76)/n,ox=(W-n*cw)/2,oy=(H-n*cw)/2;x.fillStyle="#000";x.fillRect(0,0,W,H);x.font="bold "+cw*1.3+"px monospace";$("sk2").hidden=true;
x.textBaseline="middle";x.textAlign="center";
const side=n*cw;
await new Promise(res=>{const t0=performance.now();requestAnimationFrame(function f(now){if(skip||now-t0>13000)return res();
const to=Math.max(0,Math.min(n*n,(now-t0)/5000*n*n|0)),end=to===n*n;
x.fillStyle="#000";x.fillRect(0,0,W,H);
x.save();x.beginPath();x.rect(ox,oy,side,side);x.clip();
x.globalAlpha=.38;if(to>=n)x.drawImage(im,0,0,im.width,im.height*to/(n*n),ox,oy,side,side*to/(n*n));x.globalAlpha=1; // nền mờ cho rõ mặt
x.font="bold "+cw*1.15+"px monospace";
for(let i=0;i<to;i++){x.fillStyle=!end&&i>to-n?"#fff":`rgb(${d[i*4]},${d[i*4+1]},${d[i*4+2]})`;x.fillText("Vy"[i%2],ox+(i%n+.5)*cw,oy+((i/n|0)+.5)*cw)}
x.restore();
if(end){x.fillStyle="#ff8fb8";x.font="600 20px Mali,sans-serif";x.fillText("Anh vẽ em bằng chính tên của em 💖",W/2,Math.min(H-24,oy+side+28),W-20)}
requestAnimationFrame(f)})})}
function balloons(){for(let i=0;i<22;i++){const b=document.createElement("i");b.className="bl";b.style.cssText=`left:${Math.random()*92}%;animation-delay:${Math.random()*2.5}s;background:hsl(${Math.random()*360},85%,70%)`;document.body.append(b);setTimeout(()=>b.remove(),9000)}
const w=document.createElement("div");w.className="wow";w.textContent="Happy Birthday!";document.body.append(w);setTimeout(()=>w.remove(),5000)}
$("memBtn").onclick=()=>{$("cards").innerHTML="";MEMORIES.forEach(t=>{const c=document.createElement("figure");c.className="card";const p=document.createElement("div");p.textContent="💗";c.append(p,t);$("cards").append(c)});
const n=Math.floor((Date.now()-new Date(SINCE))/864e5);$("days").textContent=n>=0?`Mình đã yêu nhau ${n} ngày`:"Vuốt sang để xem tiếp →";$("mem").hidden=false};
$("mx").onclick=()=>$("mem").hidden=true;
