const $=id=>document.getElementById(id);
let state="idle",T=0,code="",timer;

[1,2,3,4,5,6,7,8,9,"⌫",0].forEach(k=>{const b=document.createElement("button");b.textContent=k;if(k===0)b.style.gridColumn=2;
b.onclick=()=>{code=k==="⌫"?code.slice(0,-1):(code+k).slice(0,4);$("dots").textContent="●".repeat(code.length)+"○".repeat(4-code.length);
if(code.length<4)return;if(code===PASS){$("lock").hidden=true;$("mu").hidden=false;$("song").play().catch(()=>{});story()}else{code="";$("dots").textContent="Sai rồi 🙈"}};$("pad").append(b)});
$("mu").onclick=()=>{const s=$("song");s.paused?s.play():s.pause();$("mu").textContent=s.paused?"🔇":"🎵"};

function message(){state="message";$("dlg").hidden=false;$("cap").textContent="";const a=Array.from(LETTER);let i=0;clearInterval(timer);
timer=setInterval(()=>{$("letter").textContent=a.slice(0,++i).join("");if(i>=a.length)clearInterval(timer)},35);
$("gifts").innerHTML="";$("gm").textContent="";GIFTS.forEach((t,n)=>{const b=document.createElement("button");b.textContent="🎁";b.setAttribute("aria-label","Hộp quà "+(n+1));b.onclick=()=>{b.textContent="💌";$("gm").textContent=t;FX.party()};$("gifts").append(b)})}
$("close").onclick=async()=>{$("dlg").hidden=true;state="gallery";await mosaic();if(home){$("again").onclick();return}if(back){message();return}$("reel").hidden=false;$("again").hidden=false;$("memBtn").hidden=false};
[...PHOTOS,...PHOTOS,...PHOTOS,...PHOTOS].forEach(([src,t])=>{const f=document.createElement("figure"),im=new Image();im.src=src;im.alt=t;f.append(im,t);f.onclick=()=>{$("big").src=src;$("lb").hidden=false};$("track").append(f)});
(()=>{const src=new Image();src.onload=()=>{const n=60,t=document.createElement("canvas");t.width=t.height=n;const x=t.getContext("2d");x.drawImage(src,0,0,n,n);const d=x.getImageData(0,0,n,n).data,o=document.createElement("canvas");o.width=480;o.height=600;const c=o.getContext("2d");c.fillStyle="#140611";c.fillRect(0,0,480,600);c.font="bold 8px sans-serif";
for(let y=0;y<n;y++)for(let i=0;i<n;i++){const p=(y*n+i)*4;c.fillStyle=`rgb(${d[p]},${d[p+1]},${d[p+2]})`;c.fillText((i+y)%2?"y":"V",i*8,y*8+68)}
const url=o.toDataURL(),f=document.createElement("figure"),im=new Image();im.src=url;im.alt="Chân dung ghép từ tên Vy";f.append(im,"Vẽ bằng tên em");f.onclick=()=>{$("big").src=url;$("lb").hidden=false};
const tr=$("track"),half=tr.children[PHOTOS.length*2];tr.prepend(f);const g=f.cloneNode(true);g.onclick=f.onclick;tr.insertBefore(g,half)};src.src=PHOTOS[0][0]})();
$("lb").onclick=()=>$("lb").hidden=true;
$("again").onclick=()=>{$("memBtn").hidden=true;state="idle";T=0;$("reel").hidden=true;$("again").hidden=true;$("cap").textContent="Vuốt để xoay, chạm vào bánh để thổi nến."};
