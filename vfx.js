'use strict';
window.vfx=(function(){
const PI=Math.PI;
const tube=()=>G('VFXCY',()=>new THREE.CylinderGeometry(1,1,1,28,1,true));
function pillar(x,z,r,h,c1,c2){
 const g=new THREE.Group(),
  o=new THREE.Mesh(tube(),mat(c1,.7)),
  i=new THREE.Mesh(tube(),mat(c2,.9)),
  d=new THREE.Mesh(G('VFXDK',()=>new THREE.CircleGeometry(1,32)),mat(c1,.55));
 d.rotation.x=-PI/2;d.position.y=.15;
 g.add(o,i,d);g.position.set(x,0,z);
 add(g,40,(f,t)=>{
  const e=1-(1-t)*(1-t),k=1-t,w=r*(.35+e*.65),y=h*(.25+e*.75);
  o.scale.set(w,y,w);o.position.y=y/2;
  i.scale.set(r*.45*k+.01,y,r*.45*k+.01);i.position.y=y/2;
  d.scale.setScalar(r*(.5+e*1.3));
  o.material.opacity=.7*k;i.material.opacity=.9*k;d.material.opacity=.55*k});
 return g}
function orb(x,z,r,c1,c2){
 const g=new THREE.Group(),sg=G('S16',()=>new THREE.SphereGeometry(1,16,12)),
  a=new THREE.Mesh(sg,mat(c1,.6)),
  b=new THREE.Mesh(sg,mat(c2,.7)),
  w=new THREE.Mesh(G('R40',()=>new THREE.RingGeometry(.9,1,40)),mat(c1,.85));
 w.rotation.x=-PI/2;w.position.y=-.8;
 g.add(a,b,w);g.position.set(x,1,z);
 add(g,30,(f,t)=>{
  const k=1-t,s=.3+t*r;
  a.scale.setScalar(s);b.scale.setScalar(s*.55);w.scale.setScalar(.3+t*r*1.3);
  a.material.opacity=.6*k;b.material.opacity=.7*k;w.material.opacity=.85*k});
 return g}
function tornado(x,z,r,h,c1,c2,life){
 const g=new THREE.Group(),n=14,rs=[],tg=G('VFXTR',()=>new THREE.TorusGeometry(1,.07,6,28,4.4));
 for(let i=0;i<n;i++){const m=new THREE.Mesh(tg,mat(i%4==3?c2:c1,.8));m.rotation.x=PI/2;rs.push(m);g.add(m)}
 g.position.set(x,0,z);
 add(g,life,(f,t)=>{
  const fade=t>.75?(1-t)*4:1,grow=Math.min(1,t*6);
  rs.forEach((m,i)=>{
   const u=i/(n-1),s=r*(.25+u*.85)*grow+.01,a=t*40+i*.9;
   m.scale.set(s,s,s);m.position.set(Math.sin(a)*r*.12*u,u*h*grow,Math.cos(a)*r*.12*u);m.rotation.z=a;m.material.opacity=.8*fade})});
 return g}
return{pillar,orb,tornado}})();
