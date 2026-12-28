/* La carte à partager d'un couple : une image fabriquée sur l'appareil, rien n'est envoyé. */
const CARTE2=(()=>{
const H={attirance:'Vous vous plaisez, et ça se voit. Même de loin.',tendresse:'Un canapé, un plaid, et plus personne n’a de vos nouvelles.',dialogue:'Vous parlez tellement que le serveur attend encore la commande.',disputes:'Même vos disputes finissent bien. C’est louche.',duree:'Vous avez déjà un avis sur la couleur du canapé.'},
B={attirance:'Par contre, un vrai rendez-vous de temps en temps, ça se tente.',tendresse:'Par contre, les câlins, c’est sur demande écrite.',dialogue:'Par contre, « ça va » ne veut pas toujours dire « ça va ».',disputes:'Par contre, personne ne touche au thermostat.',duree:'Par contre, les vacances d’août, on en reparle en juillet.'};
const mots=K=>{const O=[...K.T].sort((x,y)=>y.v-x.v);return [H[O[0].k],B[O[4].k]]};
const dessine=async(a,b,K,titre)=>{await document.fonts.load('900 60px Gabarito').catch(()=>{});const c=document.createElement('canvas'),W=c.width=1080,Y=c.height=1350,x=c.getContext('2d'),g=x.createLinearGradient(0,0,W,Y);g.addColorStop(0,'#ff7184');g.addColorStop(1,'#ffa152');x.fillStyle=g;x.fillRect(0,0,W,Y);x.fillStyle='#411329';x.textAlign='center';
  const F=(w,s)=>x.font=`${w} ${s}px Gabarito, system-ui, sans-serif`,serre=(t,w,s,m)=>{do F(w,s);while(x.measureText(t).width>m&&(s-=3)>24);return s};
  const para=(t,y,s,m,h)=>{F(700,s);let l='';for(const w of t.split(' ')){const n=l?l+' '+w:w;if(x.measureText(n).width>m){x.fillText(l,W/2,y);y+=h;l=w}else l=n}x.fillText(l,W/2,y);return y+h};
  const n=`${a} et ${b}`;serre(n,900,92,W-120);x.fillText(n,W/2,150);
  F(900,330);x.fillText(K.v+' %',W/2,480);serre(titre,900,64,W-120);x.fillText(titre,W/2,580);
  const im=(o,px)=>{x.save();x.translate(px,650);const w=330;x.beginPath();x.rect(0,0,w,w*.98);x.clip();BON.bon(x,w/2,w*1.12,w*.98,{assis:1,g:[0,0],...o});x.restore()};
  im({c:'#ffb9ca',f:'fier',a:[['chignon','#d92b4b']],cils:1},190);im({c:'#dcbcf3',l:1.12,f:'content',a:[['houppe','#7a2748'],['moustache','#7a2748']]},560);
  x.fillStyle='#fff0e6';x.beginPath();x.roundRect(60,960,W-120,270,44);x.fill();x.fillStyle='#411329';const [h,l]=mots(K);F(700,42);const nl=t=>{let n=1,l='';for(const w of t.split(' ')){const q=l?l+' '+w:w;if(x.measureText(q).width>W-200){n++;l=w}else l=q}return n},y=para(h,1095-((nl(h)+nl(l))*50+8)/2+41,42,W-200,50);para(l,y+8,42,W-200,50);
  F(700,34);x.fillText('Selon le ciel, et pour s’amuser. Et vous ? cestmontype.com/ciel',W/2,1300);
  return new Promise(o=>c.toBlob(o,'image/png'))};
const pose=(e,a,b,K,titre)=>{const [h,l]=mots(K),U='https://cestmontype.com/ciel/#deux';e.innerHTML=`<p style="font-size:22px;font-weight:700;max-width:34ch">${h} ${l}</p><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:18px"><button class="go" data-e>Envoyer notre score</button><button class="go2" data-i style="margin:0">Enregistrer l’image</button></div><p role="status" style="margin-top:10px;font-size:17px;min-height:1.5em">L’image est faite sur ton appareil. Vos dates de naissance ne sont pas dessus.</p>`;
  const s=e.querySelector('[role=status]'),f=()=>dessine(a,b,K,titre).then(B=>new File([B],'mon-type-notre-score.png',{type:'image/png'})),txt=`${a} et ${b} : ${K.v} % selon le ciel. ${h} Et vous ?`;let pr=f();
  const sauve=async()=>{const u=URL.createObjectURL(await pr),k=document.createElement('a');k.href=u;k.download='mon-type-notre-score.png';k.click();setTimeout(()=>URL.revokeObjectURL(u),5e3);s.textContent='C’est enregistré.'};
  e.querySelector('[data-i]').onclick=sauve;e.querySelector('[data-e]').onclick=async()=>{const F1=await pr,d={files:[F1],text:txt+' '+U};try{if(navigator.canShare?.(d))return await navigator.share(d);await navigator.clipboard.writeText(txt+' '+U);s.textContent='Le message et le lien sont copiés. Colle-les où tu veux.'}catch(x){if(x.name!='AbortError')await sauve()}}};
return {pose,mots,dessine}})();
