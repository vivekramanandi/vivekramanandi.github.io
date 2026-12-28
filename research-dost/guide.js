let T=THREE,scene=new T.Scene,camera=new T.OrthographicCamera(-3,3,2.5,-2.5,.1,30),renderer=new T.WebGLRenderer({canvas:portrait,alpha:true,antialias:true})
renderer.setSize(720,600,false);camera.position.z=10
function group(parent,x=0,y=0,z=0){let g=new T.Group;parent.add(g);g.position.set(x,y,z);return g}
let body=group(scene,0,-.1),head=group(body,0,.5),ink=0x202238,skin=0xbf643d,white=0xfafaff
function shape(g,c,x,y,z,a,b=a,d=a,rot=0,geo=new T.SphereGeometry(1,28,20)){
let m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.68}));m.position.set(x,y,z);m.scale.set(a,b,d);m.rotation.z=rot;g.add(m);return m}
function ring(g,x,y,z,r,t,c=ink){return shape(g,c,x,y,z,1,1,1,0,new T.TorusGeometry(r,t,14,80))}
shape(body,white,0,-2,.02,1.31,1.45,.71)
shape(body,0x008983,0,-1.54,.64,.51,1,.16)
shape(body,skin,0,-.72,0,.39,.64,.41)
for(let s of [-1,1]){
shape(body,white,.54*s,-1.57,.72,.23,.99,.11,-s*.32)
shape(head,skin,s*1.08,-.14,0,.21,.31,.22)
}
shape(head,skin,0,0,0,1.13,1.18,1)
shape(head,0xd77a4b,0,-.31,.19,.99,.82,.85)
shape(head,ink,0,.62,-.25,1.21,.84,1.12)
let eyes=[]
for(let s of [-1,1]){
shape(head,ink,s*1,.45,.03,.18,.51,.49)
let e=group(head,s*.454,.01,.966);eyes.push(e)
shape(e,white,0,0,0,.222,.255,.103)
shape(e,0x44221c,-.026,.003,.076,.146,.187,.069)
shape(e,0x171326,-.026,.003,.114,.098,.135,.06)
shape(e,white,-.063,.074,.167,.042)
ring(head,s*.47,0,1.05,.414,.042)
shape(head,ink,s*.47,.535+s*.045,.866,.247,.06,.063,-s*.19)
}
shape(head,ink,0,.05,1.085,.104,.035,.035)
shape(head,0xce6943,0,-.206,1.036,.122,.122,.135)
let mouth=shape(head,0x602727,0,-.506,.996,.245,.109,.05)
shape(head,white,0,-.464,1.036,.194,.044,.02)
for(let [x,y,r,a] of [[-.8,.99,.44,.3],[-.24,1.18,.58,.35],[.28,1.27,.56,.36],[.82,1.05,.36,-.56]])shape(head,ink,x,y,.56,r*1.25,r*.8,r,a)
let glass=group(body,-1.49,-.34,1.49);glass.rotation.z=-.37
ring(glass,0,0,0,.5,.07,0x123c49);ring(glass,0,0,.05,.458,.022,0xffbd51)
shape(glass,ink,0,-.92,0,.105,.47,.11)
shape(glass,skin,0,-1.02,.08,.274,.33,.24)
for(let i=0;i<3;i++)shape(glass,0xdb8054,.063,-.89-i*.132,.245,.19,.081,.091)
shape(body,white,-1.54,-2.04,1.13,.4,.87,.44,-.49)
shape(body,0x138883,.84,-1.7,.71,.23,.145,.052,0,new T.BoxGeometry(2,2,2))
scene.add(new T.HemisphereLight(0xfffaff,0xb9caff,1.88))
let sun=new T.DirectionalLight(0xffeee1,2.35);sun.position.set(-3,6,5);scene.add(sun)
function animate(t){t/=1000;let active=window.speechSynthesis?.speaking||document.querySelector('video,audio')?.paused===false
head.rotation.y=-.18+.09*Math.sin(t);head.rotation.z=.06*Math.cos(t);glass.position.y=-.34+.13*Math.sin(t*1.4)
mouth.scale.y=active?.115+.062*Math.sin(t*19):.11
eyes.forEach(e=>e.scale.y=t%4<.12?.1:1);renderer.render(scene,camera);setTimeout(()=>requestAnimationFrame(animate),45)}
animate(0);portrait.style.background="none"
