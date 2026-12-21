'use strict';
(function(){
const KEYS=['tm_save_v1','tm_dungeon_v1','tm_pt_v1','tm_donghai_v1','tm_thuongvi_v1','tm_tvunlock_v1','tm_thiendao_v1','tm_thiendao3_v1'];
const wipe=()=>{for(const k of KEYS){try{localStorage.removeItem(k)}catch(e){}}};
window.resetSave=()=>{wipe();addEventListener('pagehide',wipe);location.reload()};
const s=document.createElement('script');s.src='thiendao3.js';s.onload=()=>{window.td3Cd=()=>0};document.body.appendChild(s);
})();
