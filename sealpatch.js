PATCHES['dungeon.js'].push(["B.busy-=bdt;B.cd-=bdt;B.healCd-=bdt;B.ultCd-=bdt;","B.busy-=bdt;B.cd-=bdt*(window.cyBossK?window.cyBossK(e):1);B.healCd-=bdt;B.ultCd-=bdt;"],
["extreme:0,eq:0};","extreme:0,eq:0,dWave:0,dSR:0,seal:0,kt:0};window.cyOwn=k=>!!DG[k];window.cyGrant=k=>{if(DG[k]===0){DG[k]=1;save()}};"],
["const harm=d=>{if(B&&P.hp>0)hurt(d*B.dm)};","const harm=(d,s)=>{if(B&&P.hp>0){B.src=s||'';hurt(d*B.dm)}};"],
["done=1;harm(26)","done=1;harm(26,'wave')"],
["if(inR(x,z,2.2))harm(14);","if(inR(x,z,2.2))harm(14,'sr');"],
["harm(16*(f2?1.25:1))","harm(16*(f2?1.25:1),'sr')"],
["if(P.hp<=0&&!leaving){leaving=1;say('Bạn đã gục — trở về map cũ',2000);","if(P.hp<=0&&!leaving){leaving=1;const dk=B&&B.src=='sr'?'sr':B&&B.src=='wave'?'wave':'';if(dk=='sr')DG.dSR++;else if(dk=='wave')DG.dWave++;if(dk)save();say(dk=='sr'?'Chết bởi Kiếm Hồn Hộ Chủ / Mưa Kiếm ('+DG.dSR+'/10) — trở về map cũ':dk=='wave'?'Chết bởi Chung Yên Trảm Địa ('+DG.dWave+'/1) — trở về map cũ':'Bạn đã gục — trở về map cũ',2600);"],
["100000]],CN={power:'lõi sức mạnh',hon:'lõi kiếm hồn',bone:'xương quái'};","100000],['seal','Chung Yên Phong Ấn (nút B của Chung Yên Kiếm Pháp)','dSR',10,1],['kt','Lãnh Địa Kiếm Trảm (giữ B sau khi tắt Phong Ấn)','dWave',1,1]],CN={power:'lõi sức mạnh',hon:'lõi kiếm hồn',bone:'xương quái',dSR:'lần chết bởi Kiếm Hồn Hộ Chủ / Mưa Kiếm',dWave:'lần chết bởi Chung Yên Trảm Địa'};"],
["' — '+it[3]+' '+CN[it[2]]+(DG[it[0]]?","' — '+(it[4]?'cần '+it[3]+' '+CN[it[2]]+' (hiện '+DG[it[2]]+')':it[3]+' '+CN[it[2]])+(DG[it[0]]?"],
["else if(DG[c]<p)toast('Không đủ '+CN[c]+' (cần '+p+')');else{DG[c]-=p;DG[k]=1;","else if(DG[c]<p)toast('Chưa đủ '+CN[c]+' (cần '+p+', hiện '+DG[c]+')');else{if(!it[4])DG[c]-=p;DG[k]=1;"],
["'Xương quái ngoài hành tinh: '+DG.bone],()=>{})}","'Xương quái ngoài hành tinh: '+DG.bone,'Chết bởi Kiếm Hồn Hộ Chủ / Mưa Kiếm: '+DG.dSR+'/10','Chết bởi Trảm Địa: '+DG.dWave+'/1'],()=>{})}"],
["Bị cấm hoàn toàn ở Thái Cực Kiếm Pháp và Định Hải Kiếm Pháp.`;","Bị cấm hoàn toàn ở Thái Cực Kiếm Pháp và Định Hải Kiếm Pháp.<br>5) Chung Yên Phong Ấn (nút B của Chung Yên Kiếm Pháp): cần chết 10 lần bởi Kiếm Hồn Hộ Chủ hoặc Mưa Kiếm của boss (cộng chung), không mất số lần chết.<br>6) Lãnh Địa Kiếm Trảm (giữ B sau khi tắt Phong Ấn): cần chết 1 lần bởi Chung Yên Trảm Địa của boss Dạng 2, không mất số lần chết.`;"]);
PATCHES['phuongtuoc.js'].push(["e.repeat||P.sty<6","e.repeat||(P.sty!=6&&P.sty!=7)"]);
PATCHES['ptfix.js'].push(["!own()||P.sty==3||P.sty==4)return;","!own()||P.sty<6)return;"],["if(own()&&P.sty!=3&&P.sty!=4)return toggleAP();","if(own()&&P.sty>=6)return toggleAP();"],["if(bt.M2)bt.M2.innerHTML=","if(bt.M2&&P.sty>=6)bt.M2.innerHTML="]);
