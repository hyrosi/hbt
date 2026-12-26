function cake3D(){
const R=new THREE.WebGLRenderer({canvas:$("stage"),alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,200),G=new THREE.Group();S.add(G);
const pos=[],col=[],size=[],kind=[],c=new THREE.Color(),rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
const add=(x,y,z,color,s,k=0)=>{c.set(color);pos.push(x,y,z);col.push(c.r,c.g,c.b);size.push(s);kind.push(k)};
const ring=(r,y,color,s,a=rnd(0,TAU))=>add(Math.cos(a)*r,y,Math.sin(a)*r,color,s);
// đĩa bánh
for(let i=0;i<1800;i++)ring(rnd(6.6,7.2),-4.1,"#d9a441",.13);
// 3 tầng: thân, mặt kem, viền kem chảy, hạt cốm
[[5.6,-4,2.6,"#ff8fab"],[4.1,-1.4,2.3,"#ffc2d1"],[2.7,.9,2,"#ff7096"]].forEach(([r,y,h,color])=>{
for(let i=0;i<r*900;i++)ring(r,y+rnd(0,h),color,.17);
for(let i=0;i<r*r*90;i++)ring(Math.sqrt(Math.random())*r,y+h,"#ffe9ef",.17);
for(let i=0;i<r*350;i++){const a=rnd(0,TAU),d=.25+.7*Math.abs(Math.sin(a*9));ring(r+.08,y+h-Math.random()*d,"#fff1f4",.18,a)}
for(let i=0;i<r*40;i++)ring(r+.1,y+rnd(.2,h*.6),["#ffd166","#c77dff","#4cc9f0","#e5384f"][i%4],.24);
for(let j=0;j<r*5;j++){const a=j/(r*5|0)*TAU;for(let i=0;i<25;i++)add(Math.cos(a)*r+rnd(-.2,.2),y+.2+rnd(-.2,.2),Math.sin(a)*r+rnd(-.2,.2),"#e5384f",.15)}});
// nến và lửa
for(let n=0;n<5;n++){const a=n/5*TAU,x=Math.cos(a)*1.5,z=Math.sin(a)*1.5;
for(let i=0;i<180;i++){const y=rnd(2.9,4.5),t=rnd(0,TAU);add(x+Math.cos(t)*.14,y,z+Math.sin(t)*.14,(y*5|0)%2?"#fff":"#f4a300",.13)}
for(let i=0;i<90;i++){const h=Math.random(),w=.26*(1-h),t=rnd(0,TAU);add(x+Math.cos(t)*w,4.6+h*.8,z+Math.sin(t)*w,h<.4?"#ffb703":"#ff5400",.3,1)}}
const geo=new THREE.BufferGeometry();[["position",pos,3],["col",col,3],["size",size,1],["kind",kind,1]].forEach(([n,a,k])=>geo.setAttribute(n,new THREE.Float32BufferAttribute(a,k)));
const u={t:{value:0},flame:{value:1},dis:{value:0},scale:{value:1}};
G.add(new THREE.Points(geo,new THREE.ShaderMaterial({uniforms:u,transparent:true,
vertexShader:`attribute vec3 col;attribute float size,kind;uniform float t,flame,dis,scale;varying vec3 v;varying float a;
void main(){vec3 p=position;float h=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);
p.x+=kind*sin(t*9.+h*6.)*.07;p.y+=kind*sin(t*13.+h*9.)*.08;
p+=dis*dis*vec3((h-.5)*22.,h*16.,(fract(h*7.)-.5)*22.);
v=col;a=(1.-dis)*(kind>.5?flame:1.);vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=size*scale/-m.z;gl_Position=projectionMatrix*m;}`,
fragmentShader:`varying vec3 v;varying float a;void main(){if(length(gl_PointCoord-.5)>.5||a<.02)discard;gl_FragColor=vec4(v,a);}`})));
// tim bay quanh bánh
const hp=[];for(let i=0;i<260;i++){const a=rnd(0,TAU),r=rnd(8,14);hp.push(Math.cos(a)*r,rnd(-7,10),Math.sin(a)*r)}
const hg=new THREE.BufferGeometry();hg.setAttribute("position",new THREE.Float32BufferAttribute(hp,3));
const hearts=new THREE.Points(hg,new THREE.PointsMaterial({color:0xff6f96,size:.22,transparent:true,opacity:.7}));S.add(hearts);
const tp=[];for(let i=0;i<3500;i++){const a=rnd(0,TAU),r=Math.pow(Math.random(),.35)*.45;tp.push(16*Math.sin(a)**3*r,(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*r,rnd(-1.5,1.5))}
const tg=new THREE.BufferGeometry();tg.setAttribute("position",new THREE.Float32BufferAttribute(tp,3));
const heart=new THREE.Points(tg,new THREE.PointsMaterial({color:0xff69b4,size:.2,transparent:true,opacity:.7}));S.add(heart);
function size_(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h;const d=Math.max(28,23/(w/h));C.position.set(0,d*.36,d);C.lookAt(0,0,0);C.updateProjectionMatrix();u.scale.value=h*R.getPixelRatio()*1.3}
size_();addEventListener("resize",size_);
let x0=null,moved=0;const el=$("stage"),blow=()=>{if(state==="idle"&&$("lock").hidden&&$("intro").hidden){state="blow";T=0;FX.party();balloons();$("cap").textContent="Điều ước của em đang bay lên 🌟"}};
el.onpointerdown=e=>{x0=e.clientX;moved=0};
el.onpointermove=e=>{if(x0===null)return;const dx=e.clientX-x0;x0=e.clientX;moved+=Math.abs(dx);G.rotation.y+=dx*.01};
el.onpointerup=()=>{x0=null;if(moved<8)blow()};el.onpointercancel=()=>x0=null;
el.onkeydown=e=>{if(e.key==="Enter"||e.key===" ")blow()};
let last=0;requestAnimationFrame(function loop(ms){const dt=Math.min(.05,(ms-last)/1000);last=ms;u.t.value=ms/1000;
if(x0===null)G.rotation.y+=dt*.3;hearts.rotation.y-=dt*.05;
if(state==="idle"){u.flame.value=1;u.dis.value=0}
else{T+=dt;u.flame.value=Math.max(0,1-T/.8);u.dis.value=Math.min(1,Math.max(0,(T-1.2)/2.2));if(state==="blow"&&T>2.8)message()}
heart.visible=state==="gallery";heart.scale.setScalar(1+.1*Math.max(0,Math.sin(ms/1000*7.85))**3);heart.rotation.y=Math.sin(ms/2000)*.6;R.render(S,C);requestAnimationFrame(loop)})}
try{cake3D()}catch(e){$("cap").textContent="Máy này chưa hiện được bánh 3D.";$("again").hidden=false;$("again").textContent="Đọc thư";$("again").onclick=message}
