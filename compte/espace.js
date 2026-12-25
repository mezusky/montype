/* Mon espace : ce que les modules partagent. Tout reste sur l'appareil, sauf si la personne crée un espace ou dit oui aux statistiques.
   Le serveur ne reçoit jamais : qui te fait craquer, ton prénom, ton adresse mail. */
window.ESPACE=(()=>{
const URL_S=/^mezusky\.github\.io$/.test(location.hostname)?'https://montype.mezusky.workers.dev':'';// ailleurs : version d'essai, rien ne part
const lit=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},ecrit=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const MEM={},get=k=>k in MEM?MEM[k]:lit(k),set=(k,v)=>{MEM[k]=v;ecrit(k,v)};
/* Version d'essai : un faux serveur, sur cet appareil */
const MOTS='gratin piscine crepe moustache valise jacuzzi rideau violon cactus lampe biscuit tortue canape parapluie camping fourchette pyjama raclette bouquet trompette grenier baguette melon trottinette casserole igloo papillon moquette saxophone tartine bougie perruque'.split(' ');
const faux=async(p,b)=>{const B=lit('mt-essai')||{};await new Promise(r=>setTimeout(r,250));if(p=='/reponses'||p=='/compter')return {ok:true};if(p=='/compte'){const r=()=>MOTS[Math.floor(Math.random()*MOTS.length)],c=[r(),r(),r(),r(),r()].join('-')+'-'+String(1000+Math.floor(Math.random()*9000));B[c]={d:b.d,stats:b.stats};ecrit('mt-essai',B);return {ok:true,code:c}}const x=B[b.code];if(!x)return {ok:false,erreur:'inconnu'};if(p=='/compte/lire')return {ok:true,...x};if(p=='/compte/garder'){B[b.code]={d:b.d,stats:b.stats};ecrit('mt-essai',B)}if(p=='/compte/effacer'){delete B[b.code];ecrit('mt-essai',B)}return {ok:true}};
const api=async(p,b)=>{if(!URL_S)return faux(p,b);try{const r=await fetch(URL_S+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return await r.json()}catch(e){return {ok:false,erreur:'reseau'}}};
/* Les données d'un espace : les choix de la villa et, si elle est gardée, la carte du ciel. Jamais le genre qui te plaît. */
const paquet=()=>{const v={};for(const n of[1,2]){const x=get('villa-ep'+n);if(x&&Array.isArray(x.pris))v[n]={pris:x.pris,fin:x.fin,s:x.s||null}}return {villa:v,ciel:get('mt-ciel')||null}};
let att=0;const sync=()=>{const c=get('mt-code');if(!c)return;clearTimeout(att);att=setTimeout(()=>api('/compte/garder',{code:c,stats:get('mt-stats')=='oui'?1:0,d:paquet()}),600)};
/* Statistiques : une ligne par épisode terminé, avec seulement les 13 choix. Une seule fois par appareil. */
const anonyme=(ep,pris)=>{if(get('mt-stats')!='oui')return;const F=get('mt-envoye')||[];if(F.includes(ep))return;set('mt-envoye',[...F,ep]);api('/reponses',{ep,pris})};
return {get,set,api,paquet,sync,anonyme,essai:!URL_S};
})();
