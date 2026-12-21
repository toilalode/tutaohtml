'use strict';
(function(){
const KEYS=['tm_save_v1','tm_dungeon_v1','tm_pt_v1','tm_donghai_v1','tm_thuongvi_v1','tm_tvunlock_v1','tm_thiendao_v1','tm_thiendao3_v1','tm_thiendao4_v1'];
const wipe=()=>{for(const k of KEYS){try{localStorage.removeItem(k)}catch(e){}}};
window.resetSave=()=>{wipe();addEventListener('pagehide',wipe);location.reload()};
const add=(src,done)=>{const s=document.createElement('script');s.src=src;s.onload=done;document.body.appendChild(s)};
add('thiendao3.js',()=>{window.td3Cd=()=>0;add('thiendao4.js')});
})();
