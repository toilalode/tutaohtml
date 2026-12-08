PATCHES['dinghai.js'].push(
["g.globalAlpha=m=='B'?.3:1;g.fillStyle=bg;g.fillRect(0,0,W,H);g.globalAlpha=1;",""],
["ovMask(g,cx,cy,u*.2,u*.36,W,H);ovHalo(g,cx,cy,u*.3,W,H);\n  return}","ovMask(g,cx,cy,u*.2,u*.36,W,H);\n  return}"],
["camCut(h0,4.4,1.8,2.2);tint(YEL);FXK('aura',{life:40,col:GLD});","camCut(h0,4.4,1.8,2.2);FXK('aura',{life:40,col:GLD});"],
["const foe=(d,x,z,r)=>{enemies.forEach(e=>{","const foe=(d,x,z,r)=>{d*=window.dhFoeK?window.dhFoeK():1;r*=window.dhHb?window.dhHb():1;enemies.forEach(e=>{"],
["const stunV=(x,z,r,sec)=>{enemies.forEach(e=>{","const stunV=(x,z,r,sec)=>{r*=window.dhHb?window.dhHb():1;enemies.forEach(e=>{"],
["const d=P.dhAbs*1e25,p=player.position;","const d=P.dhAbs*1e25*(window.dhYU?window.dhYU():1),p=player.position;"]
,
["  if(form==2){const u2=fig.userData;u2.aL.rotation.x=-.6-2.4*Math.min(1,k*1.6);fig.updateMatrixWorld(true);u2.aL.localToWorld(handP.set(0,-.72,0));","  if(form==2){hidSw=true;thX=-2.7-.4*Math.min(1,k*1.6);fig.userData.aL.rotation.x=-.6-2.4*Math.min(1,k*1.6);player.updateMatrixWorld(true);PA.aR.localToWorld(handP.set(0,-.72,0));"],
["const handP=new THREE.Vector3();","const handP=new THREE.Vector3();let thX=-2.7;if(form==2)pose=()=>{armUp();PA.aR.rotation.x=thX};"],
["if(form==2)fig.userData.aL.rotation.x=-3+2.4*Math.min(1,k*3);","if(form==2){thX=-3.1+1.9*Math.min(1,k*3);fig.userData.aL.rotation.x=-3+2.4*Math.min(1,k*3)}"]
);
