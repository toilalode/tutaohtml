PATCHES['dinghai.js'].push(
["g.globalAlpha=m=='B'?.3:1;g.fillStyle=bg;g.fillRect(0,0,W,H);g.globalAlpha=1;",""],
["ovMask(g,cx,cy,u*.2,u*.36,W,H);ovHalo(g,cx,cy,u*.3,W,H);\n  return}","ovMask(g,cx,cy,u*.2,u*.36,W,H);\n  return}"],
["camCut(h0,4.4,1.8,2.2);tint(YEL);FXK('aura',{life:40,col:GLD});","camCut(h0,4.4,1.8,2.2);FXK('aura',{life:40,col:GLD});"],
["const foe=(d,x,z,r)=>{enemies.forEach(e=>{","const foe=(d,x,z,r)=>{d*=window.dhFoeK?window.dhFoeK():1;r*=window.dhHb?window.dhHb():1;enemies.forEach(e=>{"],
["const stunV=(x,z,r,sec)=>{enemies.forEach(e=>{","const stunV=(x,z,r,sec)=>{r*=window.dhHb?window.dhHb():1;enemies.forEach(e=>{"],
["const d=P.dhAbs*1e25,p=player.position;","const d=P.dhAbs*1e25*(window.dhYU?window.dhYU():1),p=player.position;"]
,
["  if(form==2){const u2=fig.userData;u2.aL.rotation.x=-.6-2.4*Math.min(1,k*1.6);fig.updateMatrixWorld(true);u2.aL.localToWorld(handP.set(0,-.72,0));","  if(form==2){const u2=fig.userData;u2.aL.rotation.x=-.6-2.4*Math.min(1,k*1.6);fig.updateMatrixWorld(true);u2.aL.localToWorld(handP.set(0,-.72,0));hidSw=true;thX=-2.7-.4*Math.min(1,k*1.6);player.updateMatrixWorld(true);PA.aR.localToWorld(hP2.set(0,-.72,0));ps.g.visible=true;ps.g.scale.setScalar(.6*(.2+.8*Math.min(1,k*1.4)));ps.g.position.copy(hP2);aim(ps.g,hP2.x,hP2.y+40,hP2.z);"],
["const handP=new THREE.Vector3();","const handP=new THREE.Vector3(),hP2=new THREE.Vector3(),ps=form==2?mkKimCo(.6):null;if(ps){keep(ps.g);ps.g.visible=false}let thX=-2.7;if(form==2)pose=()=>{armUp();PA.aR.rotation.x=thX};"],
["if(form==2)fig.userData.aL.rotation.x=-3+2.4*Math.min(1,k*3);","if(form==2){thX=-3.1+1.9*Math.min(1,k*3);fig.userData.aL.rotation.x=-3+2.4*Math.min(1,k*3);const e2=Math.min(1,k*1.15)**2;ps.g.position.set(hP2.x+(dx-hP2.x)*e2,hP2.y+(1.5-hP2.y)*e2,hP2.z+(dz-hP2.z)*e2);aim(ps.g,dx,0,dz);trail(ps.g.position.x,ps.g.position.y,ps.g.position.z,f&1?ORL:HOT,1.6)}"],
["sw.g.position.set(dx,11.6*3.6,dz);aim(sw.g,dx,-50,dz);","sw.g.position.set(dx,11.6*3.6,dz);aim(sw.g,dx,-50,dz);if(ps)ps.g.visible=false;"]
,
["foe(a.n*1e6*VQM*2*MKM*dt,a.x,a.z,90)","foe(1e53*dt/(window.dhFoeK?window.dhFoeK():1),a.x,a.z,90)"],
["foe(a.n*1e8*VQM*MKM,a.x,a.z,140)","foe(Infinity,a.x,a.z,140)"],
["const th=mkSword(1,[ORG,HOT]),thS","const th=form==2?mkKimCo(1):mkSword(1,[ORG,HOT]),thS"],
["const hx=p.x+Math.sin(h0)*1.3,hy=p.y+2.4,hz=p.z+Math.cos(h0)*1.3;","let hx=p.x+Math.sin(h0)*1.3,hy=p.y+2.4,hz=p.z+Math.cos(h0)*1.3;"],
["th.g.scale.setScalar(thS*(.1+.9*Math.min(1,k*1.6)));","th.g.scale.setScalar(thS*(.1+.9*Math.min(1,k*1.6)));if(form==2){const arm=fig.userData.aL;arm.rotation.x=-.6-2.4*Math.min(1,k*1.6);fig.updateMatrixWorld(true);const h=arm.localToWorld(new THREE.Vector3(0,-.72,0));hx=h.x;hy=h.y;hz=h.z}"]
);

