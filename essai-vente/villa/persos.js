/* Villa Mon type : les personnages, dessinés en SVG. perso(id, humeur) renvoie un buste de 400 x 460 */
window.PERSOS=(()=>{
const K='#411329',st=(w,c=K,f='none')=>`fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const Q={
A0:{nom:'Kenzo',g:0,peau:'#d9996b',ombre:'#c07f52',tif:'#2b1a1f',coupe:'gomine',iris:'#5b3a22',habit:'ouverte',c1:'#ffffff',c2:'#ffd45c',lunettes:1,barbe:.35},
A1:{nom:'Inès',g:1,peau:'#dda274',ombre:'#c48558',tif:'#3a1c22',coupe:'longue',iris:'#4c7a4a',habit:'bustier',c1:'#e8324f',c2:'#ffd45c',creoles:1,levres:'#c2203f'},
B0:{nom:'Malik',g:0,peau:'#7d4a30',ombre:'#653a25',tif:'#1f1216',coupe:'degrade',iris:'#2f1a12',habit:'fleurs',c1:'#2fa39a',c2:'#ffe08a',barbe:1},
B1:{nom:'Naomi',g:1,peau:'#8a5236',ombre:'#6f3f29',tif:'#24141a',coupe:'afro',iris:'#38200f',habit:'robe',c1:'#ffc23d',c2:'#fff3d6',creoles:1,levres:'#a32a45'},
E0:{nom:'Lucas',g:0,peau:'#f5c9a6',ombre:'#e3ac84',tif:'#c98a3c',coupe:'meche',iris:'#3f7fa8',habit:'lin',c1:'#fdf6ea',c2:'#d9c8ac'},
E1:{nom:'Clara',g:1,peau:'#fad3b8',ombre:'#eab596',tif:'#b5452a',coupe:'carre',iris:'#3d8a78',habit:'lin',c1:'#fdf6ea',c2:'#d9c8ac',levres:'#c8455a',taches:1},
KE:{nom:'Kelly',g:1,peau:'#f0b488',ombre:'#d99768',tif:'#f6d77c',coupe:'queue',iris:'#3f8fb8',habit:'leopard',c1:'#e9a94b',c2:'#5a3018',creoles:1,levres:'#e0488a'}};
const arriere={
longue:c=>`<path d="M110 140C95 40 305 40 292 140C300 210 330 260 318 345C290 372 262 350 262 350L138 350C138 350 110 372 82 345C70 260 100 210 110 140Z" ${st(7,K,c)}/>`,
afro:c=>`<path d="M200 28C262 14 322 58 322 118C346 160 326 222 284 232L116 232C74 222 54 160 78 118C78 58 138 14 200 28Z" ${st(7,K,c)}/>`,
carre:c=>`<path d="M112 150C104 50 296 50 288 150L300 272C272 288 250 276 250 276L150 276C150 276 128 288 100 272Z" ${st(7,K,c)}/>`,
queue:c=>`<path d="M196 62C240 0 352 20 344 118C340 190 372 230 344 312C320 280 292 210 288 150C280 100 240 76 196 62Z" ${st(7,K,c)}/>`};
const devant={
gomine:c=>`<path d="M132 158C118 84 160 44 214 46C272 48 290 96 270 158C262 128 246 112 226 108C190 112 158 104 146 126C138 138 136 148 132 158Z" ${st(7,K,c)}/><path d="M166 84C190 70 222 70 244 88M160 100C190 88 214 90 236 98" ${st(3.5,'#6b4a50')}/>`,
degrade:c=>`<path d="M136 146C130 74 270 74 264 146C258 122 244 112 200 112C156 112 142 122 136 146Z" ${st(7,K,c)}/>`,
meche:c=>`<path d="M130 160C112 78 160 38 210 48C262 36 296 92 270 160C266 136 258 126 248 120C232 134 214 132 204 114C196 134 172 140 160 124C146 132 136 142 130 160Z" ${st(7,K,c)}/>`,
longue:c=>`<path d="M130 172C116 92 158 58 200 62C246 58 286 92 270 172C262 136 240 112 214 98C196 126 150 132 130 172Z" ${st(7,K,c)}/>`,
afro:c=>`<path d="M134 150C132 100 166 82 200 86C234 82 268 100 266 150C254 124 232 114 200 114C168 114 146 124 134 150Z" ${st(0,c,c)}/><path d="M134 150C146 124 168 114 200 114C232 114 254 124 266 150" ${st(5)}/><path d="M92 112Q200 58 308 112" ${st(18,K)}/><path d="M92 112Q200 58 308 112" ${st(9,'#e8324f')}/>`,
carre:c=>`<path d="M128 178C112 92 160 62 200 64C244 60 290 92 272 178C268 152 264 140 260 128C224 136 172 136 142 128C136 142 132 158 128 178Z" ${st(7,K,c)}/>`,
queue:c=>`<path d="M132 160C122 84 164 56 204 58C250 56 280 88 268 160C262 128 236 104 200 102C164 104 140 128 132 160Z" ${st(7,K,c)}/><path d="M172 72C190 84 200 92 200 102M232 70C216 82 204 92 200 102" ${st(3.5,'#d3a944')}/><rect x="196" y="44" width="34" height="18" rx="9" transform="rotate(18 213 53)" ${st(6,K,'#e0488a')}/>`};
const habits={
ouverte:p=>`${corps(p,p.peau)}<path d="M36 470C38 376 100 346 156 330L188 470Z" ${st(7,K,p.c1)}/><path d="M364 470C362 376 300 346 244 330L212 470Z" ${st(7,K,p.c1)}/><path d="M156 330L148 372L176 400M244 330L252 372L224 400" ${st(6)}/><path d="M164 334Q200 398 236 334" ${st(6,p.c2)}/>`,
fleurs:p=>`${corps(p,p.c1)}<path d="M160 326L200 392L240 326Z" ${st(7,K,p.peau)}/><path d="M160 326L140 352L176 384ZM240 326L260 352L224 384Z" ${st(6,K,p.c1)}/>${[[92,400],[128,438],[286,430],[318,392],[70,446],[252,452],[340,446]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle cx="-7" r="7" fill="${p.c2}"/><circle cx="7" r="7" fill="${p.c2}"/><circle cy="-7" r="7" fill="${p.c2}"/><circle cy="7" r="7" fill="${p.c2}"/><circle r="4.5" fill="#e8324f"/></g>`).join('')}`,
lin:p=>`${corps(p,p.c1)}<path d="M160 326L200 408L240 326Z" ${st(7,K,p.peau)}/><path d="M160 326L142 350L186 400ZM240 326L258 350L214 400Z" ${st(6,K,p.c1)}/><path d="M200 412V470M84 420Q96 446 92 470M316 420Q304 446 308 470" ${st(4,p.c2)}/>`,
bustier:p=>`${corps(p,p.peau)}<path d="M92 470C92 420 104 404 118 396C150 386 176 392 200 412C224 392 250 386 282 396C296 404 308 420 308 470Z" ${st(7,K,p.c1)}/><path d="M166 336Q200 372 234 336" ${st(5,p.c2)}/><circle cx="200" cy="360" r="8" ${st(4,K,p.c2)}/>`,
robe:p=>`${corps(p,p.peau)}<path d="M128 394L140 348M272 394L260 348" ${st(19)}/><path d="M128 394L140 348M272 394L260 348" ${st(8,p.c1)}/><path d="M92 470C92 424 104 402 124 390Q200 436 276 390C296 402 308 424 308 470Z" ${st(7,K,p.c1)}/><path d="M116 436Q200 474 284 436" ${st(5,p.c2)}/>`,
leopard:p=>`${corps(p,p.peau)}<path d="M92 470C92 416 104 400 122 388Q160 416 200 416Q240 416 278 388C296 400 308 416 308 470Z" ${st(7,K,p.c1)}/>${[[120,424],[148,446],[184,440],[222,450],[258,428],[284,452],[112,458]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="6" transform="rotate(${i*37} ${x} ${y})" ${st(4.5,p.c2,'#c98432')}/>`).join('')}<path d="M170 340Q200 366 230 340" ${st(4.5,'#fff')}/>`};
/* Tenues du soir et de nuit */
Object.assign(habits,{
costume:p=>`${corps(p,p.c1)}<path d="M156 328L200 440L244 328Z" ${st(7,K,'#fff')}/><path d="M156 328L128 366L160 384L200 446M244 328L272 366L240 384L200 446" ${st(7,K,p.c1)}/><path d="M200 352l-26 -13v26zM200 352l26 -13v26z" ${st(5,K,p.c2)}/><circle cx="200" cy="352" r="6" ${st(4,K,p.c2)}/><path d="M292 392h34" ${st(6,p.c2)}/>`,
soiree:p=>`${corps(p,p.peau)}<path d="M88 470C88 412 104 402 120 384Q160 410 200 398L282 342L300 352L284 392C298 406 312 420 312 470Z" ${st(7,K,p.c1)}/>${[...Array(26)].map((_,i)=>{const x=108+(i*53)%186,y=412+(i*29)%50;return `<circle class="${i%3?'':'scint'}" cx="${x}" cy="${y}" r="${2.5+i%3}" fill="${p.c2}"/>`}).join('')}<path d="M168 338Q200 366 232 338" ${st(6,'#fff')}/><path d="M168 338Q200 366 232 338" ${st(3,'#9fe0ee')}/>`,
pyjama:p=>`${corps(p,p.c1)}${(p.g?[106,142,258,294]:[82,120,280,318]).map(x=>`<path d="M${x} 396V470" ${st(6,p.c2)}/>`).join('')}<path d="M160 326L200 388L240 326Z" ${st(7,K,p.peau)}/><path d="M160 326L144 352L182 392ZM240 326L256 352L218 392Z" ${st(6,K,p.c1)}/><path d="M200 396V470" ${st(5)}/><circle cx="200" cy="420" r="5" fill="${p.c2}"/>`});
const TENUE={soir:{A0:['costume','#e9e2f7','#d92b4b'],B0:['costume','#223a6b','#ffd45c'],E0:['costume','#3a3340','#9fe0ee'],A1:['soiree','#1f8f8a','#c9fff3'],B1:['soiree','#d92b4b','#ffd6a0'],E1:['soiree','#3d5fb5','#d6e6ff'],KE:['soiree','#e0488a','#ffe27a']},
nuit:{A0:['pyjama','#5a78c9','#c9d7ff'],B0:['pyjama','#e8a13c','#fff0cf'],A1:['pyjama','#e889a4','#ffe3ea'],B1:['pyjama','#8a5bb0','#e6d0f7']}};
/* Bras, mains et accessoires */
const bras=(p,d,f=1)=>{const m=/costume|pyjama/.test(p.habit)?p.c1:p.peau;return `<path d="${d}" ${st(p.g?46:56)}/><path d="${d}" ${st(p.g?33:43,m)}/>`};
const main=(p,x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s*(p.g?.9:1.08)} ${p.g?.9:1.08})"><path d="M-21 14C-29 -2 -23 -14 -17 -14C-16 -27 -6 -31 -1 -26C5 -33 14 -29 15 -20C24 -21 28 -10 24 2C24 18 14 27 0 27C-10 27 -17 23 -21 14Z" ${st(6,K,p.peau)}/><path d="M-3 -10V-22M10 -8V-19" ${st(3.5,p.ombre)}/></g>`;
const objet={
tel:`<g transform="rotate(12)"><rect x="-25" y="-92" width="50" height="86" rx="10" ${st(6,K,'#2b2440')}/><rect x="-15" y="-84" width="20" height="24" rx="7" fill="#ffd45c"/><circle cx="-5" cy="-77" r="4" fill="${K}"/><circle cx="-5" cy="-67" r="4" fill="${K}"/></g>`,
verre:`<g transform="rotate(6)"><path d="M10 -58L30 -112L46 -118" ${st(8)}/><path d="M10 -58L30 -112L46 -118" ${st(3.5,'#fff')}/><path d="M-27 -84H27L18 -10H-18Z" ${st(6,K,'#d6f4fa')}/><path d="M-24 -64H24L17 -13H-17Z" fill="#ff8a4a"/><path d="M-21 -40H21L17 -13H-17Z" fill="#ff5f7a"/><circle cx="-25" cy="-84" r="14" ${st(5,K,'#ffd45c')}/></g>`,
crepe:`<g><path d="M-6 -12L40 -6" ${st(16)}/><path d="M-78 -40Q-30 -18 22 -40L14 -18Q-28 0 -70 -18Z" ${st(6,K,'#5b5470')}/><path d="M-72 -42Q-60 -60 -28 -54Q8 -60 18 -42Q-28 -24 -72 -42Z" ${st(5,K,'#ffd98a')}/><path d="M-50 -46Q-40 -52 -26 -46" ${st(4,'#c98432')}/></g>`,
rose:`<g transform="rotate(10)"><path d="M0 0Q-6 -40 2 -74" ${st(11)}/><path d="M0 0Q-6 -40 2 -74" ${st(5,'#2f9a72')}/><path d="M-22 -92C-26 -114 30 -120 26 -92C24 -74 -18 -72 -22 -92Z" ${st(6,K,'#d92b4b')}/><path d="M-8 -94Q2 -106 12 -94Q4 -86 -8 -94" ${st(4,'#8c1f36')}/></g>`};
const OBJ={A0:'tel',A1:'tel',B0:'crepe',B1:'crepe',KE:'verre',E0:'rose',E1:'rose'};
const gestes=(p,m,o)=>{
  if(m=='choc')return ['',`${bras(p,'M44 450L104 300')}${bras(p,'M356 450L296 300')}${main(p,116,262,14)}${main(p,284,262,-14,-1)}`];
  if(m=='gene')return [`${bras(p,p.g?'M322 430L352 312L252 232':'M364 420L388 306L252 230')}`,''];
  if(m=='blase')return ['',`${bras(p,p.g?'M88 452Q180 372 286 392':'M50 452Q180 372 306 392')}${bras(p,p.g?'M312 452Q222 392 122 402':'M350 452Q222 392 104 402')}${main(p,p.g?116:96,398,-80,.95)}`];
  if(m=='triste')return ['',`${bras(p,p.g?'M330 450L276 300':'M364 450L282 300')}<path d="M234 214Q262 196 286 218Q296 246 268 254Q236 250 234 214Z" ${st(5,K,'#fff')}/>${main(p,272,262,-18,-1)}`];
  if(o&&/drague|rire|sourire/.test(m))return ['',`${bras(p,p.g?'M330 452L322 356':'M372 452L334 356')}<g transform="translate(${p.g?320:334} ${m=='drague'?322:334})">${objet[o]}</g>${main(p,p.g?320:334,m=='drague'?328:340,0,-1)}`];
  return ['','']};
const corps=(p,c)=>p.g?`<path d="M74 470C74 384 118 352 172 336L228 336C282 352 326 384 326 470Z" ${st(7,K,c)}/>`:`<path d="M34 470C36 374 100 344 162 326L238 326C300 344 364 374 366 470Z" ${st(7,K,c)}/>`;
const oeil=(p,X,m)=>{
  const s=X<200?-1:1,g=m=='blase'?6:m=='gene'?-5:0,h={choc:17,blase:7,drague:9,triste:11}[m]||13;
  if(m=='rire'||(m=='drague'&&s>0))return `<path d="M${X-16} 172Q${X} ${m=='rire'?152:182} ${X+16} 172" ${st(6)}/>`;
  const forme=m=='blase'?`M${X-18} 168H${X+18}Q${X} ${168+h*2.4} ${X-18} 168Z`:`M${X-18} 171Q${X} ${171-h*1.7} ${X+18} 171Q${X} ${171+h*1.5} ${X-18} 171Z`,cy=m=='blase'?174:170;
  return `<path d="${forme}" fill="#fff"/><g clip-path="url(#o${p.id}${s>0?1:0})"><circle cx="${X+g}" cy="${cy}" r="${m=='choc'?8:9.5}" fill="${p.iris}"/><circle cx="${X+g}" cy="${cy}" r="4.8" fill="#1d0a12"/><circle cx="${X+g+3}" cy="${cy-4}" r="2.6" fill="#fff"/></g><clipPath id="o${p.id}${s>0?1:0}"><path d="${forme}"/></clipPath><path d="${forme}" ${st(3)}/><path d="${m=='blase'?`M${X-20} 168H${X+20}`:`M${X-19} 171Q${X} ${170-h*1.7} ${X+19} 171`}" ${st(p.g?7:5.5)}/>${p.g?`<path d="M${X+s*17} ${m=='blase'?167:168}l${s*10} -8M${X+s*12} ${m=='blase'?166:162}l${s*7} -9" ${st(4)}/>`:''}`};
const sourcil=(p,m)=>{const c=p.tif=='#f6d77c'?'#b98a3a':p.tif=='#c98a3c'?'#94602a':p.tif=='#b5452a'?'#8c3520':K,w=p.g?6:9;
  const L={triste:['M150 146Q166 134 186 134','M250 146Q234 134 214 134'],choc:['M150 134Q168 120 188 130','M250 134Q232 120 212 130'],blase:['M150 146L188 150','M212 142Q232 128 250 138'],drague:['M150 146L188 148','M212 138Q232 124 250 136'],gene:['M150 144Q168 132 188 138','M250 144Q232 132 212 138'],rire:['M150 140Q168 126 188 136','M250 140Q232 126 212 136']}[m]||['M150 144Q168 132 188 140','M250 144Q232 132 212 140'];
  return L.map(d=>`<path d="${d}" ${st(w,c)}/>`).join('')};
const bouche=(p,m)=>{const l=p.levres||'#a8443f',e=p.g?1:0;
  const B={rire:`<path d="M168 214Q200 220 232 214Q226 248 200 248Q174 248 168 214Z" ${st(5,K,'#8c1f36')}/><path d="M174 218Q200 224 226 218L222 227Q200 232 178 227Z" fill="#fff"/>`,
  sourire:`<path d="M172 216Q200 240 228 216" ${st(e?9:6,e?l:K)}/>${e?`<path d="M172 216Q200 234 228 216" ${st(3.5)}/>`:''}`,
  drague:`<path d="M178 224Q206 236 230 212" ${st(e?9:6,e?l:K)}/>${e?`<path d="M178 223Q206 232 230 212" ${st(3.5)}/>`:''}`,
  choc:`<ellipse cx="200" cy="228" rx="12" ry="16" ${st(e?8:5,e?l:K,'#8c1f36')}/>`,
  blase:`<path d="M180 226L222 222" ${st(e?9:6,e?l:K)}/>${e?`<path d="M180 225L222 221" ${st(3)}/>`:''}`,
  triste:`<path d="M178 232Q200 214 222 232" ${st(e?9:6,e?l:K)}/>`,
  gene:`<path d="M176 222Q184 230 192 222T208 222T224 222" ${st(6)}/>`};
  return B[m]||`<path d="M180 222Q200 230 220 222" ${st(e?9:6,e?l:K)}/>${e?`<path d="M180 221Q200 227 220 221" ${st(3)}/>`:''}`};
const dessin=(id,m='neutre',ten='',acc)=>{
  const p={...Q[id],id},V=TENUE[ten]?.[id];if(V)[p.habit,p.c1,p.c2]=V;if(ten=='soir')p.lunettes=0;const [av,ap]=gestes(p,m,acc==null?OBJ[id]:acc);
  const tete=p.g?'M136 150C136 84 264 84 264 150C268 212 236 262 200 262C164 262 132 212 136 150Z':'M134 150C134 80 266 80 266 150C270 204 256 240 226 258Q200 270 174 258C144 240 130 204 134 150Z';
  return `<svg viewBox="0 0 400 420" style="overflow:visible" role="img" aria-label="${p.nom}, air ${({rire:'hilare',sourire:'souriant',drague:'charmeur',choc:'choqué',blase:'blasé',triste:'triste',gene:'gêné'})[m]||'calme'}">${arriere[p.coupe]?.(p.tif)||''}${av}
  <g transform="translate(0 -42)"><path d="M164 250V336Q200 366 236 336V250Z" ${st(7,K,p.ombre)}/>${habits[p.habit](p)}</g>
  ${[134,266].map(x=>`<ellipse cx="${x}" cy="180" rx="13" ry="19" ${st(6,K,p.peau)}/>`).join('')}
  <path d="${tete}" ${st(7,K,p.peau)}/>
  ${p.barbe==1?`<path d="M136 176C138 222 146 246 174 257Q200 268 226 257C254 246 262 222 264 176C256 200 246 206 232 204Q200 196 168 204C154 206 144 200 136 176Z" fill="${p.tif}"/><path d="M176 212Q200 204 224 212Q230 238 200 240Q170 238 176 212Z" fill="${p.peau}"/>`:p.barbe?`<path d="M138 190C142 226 150 244 174 256Q200 267 226 256C250 244 258 226 262 190C254 216 240 232 200 238C160 232 146 216 138 190Z" fill="${p.tif}" opacity=".28"/>`:''}
  <g fill="#ff6f63" opacity="${m=='gene'||m=='rire'?.45:.2}"><ellipse cx="156" cy="204" rx="15" ry="9"/><ellipse cx="244" cy="204" rx="15" ry="9"/></g>
  ${p.taches?[[150,196],[160,190],[170,197],[232,197],[242,190],[252,196]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#c97a55"/>`).join(''):''}
  <path d="M198 178Q188 200 202 202" ${st(4.5,p.ombre=='#653a25'||p.ombre=='#6f3f29'?'#4a2718':'#a8623c')}/>
  <g class="${/rire|blase/.test(m)?"":"yeux"}">${oeil(p,169,m)}${oeil(p,231,m)}</g>${sourcil(p,m)}<g class="bouche">${bouche(p,m)}</g>
  ${m=='triste'?`<path d="M244 190q10 16 0 20q-10-4 0-20z" ${st(3,K,'#b3def7')}/>`:''}
  ${devant[p.coupe](p.tif)}
  ${p.creoles?[124,276].map(x=>`<circle cx="${x}" cy="216" r="15" ${st(9)}/><circle cx="${x}" cy="216" r="15" ${st(4.5,'#ffd45c')}/>`).join(''):''}
  ${p.lunettes?`<g transform="translate(0 -14) rotate(-4 200 90)"><path d="M146 92h48v12a24 20 0 0 1-48 0zM206 92h48v12a24 20 0 0 1-48 0z" ${st(6,K,'#ff9d4a')}/><path d="M194 96h12M146 96l-16 10M254 96l14 10" ${st(6)}/><path d="M156 98l10 14M216 98l10 14" ${st(4,'#ffe3c2')}/></g>`:''}${ap}</svg>`};
/* Personnages en images (rendu 3D). Pour en ajouter un : img/<nom>-<humeur>.webp, plus -b (bouche qui parle) et -y (yeux fermés) */
const IMG={KE:{f:'kelly',h:['drague','gene','choc','rire','tel','boit','coeur','secret','vexe'],y:['drague','gene','boit','secret','vexe'],muet:['boit'],haut:{vexe:44},ecoute:'boit'},
A1:{f:'ines',h:['drague','gene','choc','rire','blase','triste'],y:['drague','gene','blase','triste'],muet:[],haut:{}},
B1:{f:'naomi',h:['drague','gene','choc','rire','blase','triste'],y:['drague','gene','blase','triste'],muet:[],haut:{}},
E1:{f:'clara',h:['drague','gene','choc','rire','blase','triste'],y:['drague','gene','blase','triste'],muet:[],haut:{}},
A0:{f:'kenzo',h:['drague','gene','choc','rire','blase','triste'],y:['drague','gene','blase'],muet:[],haut:{}},
B0:{f:'malik',h:['drague','gene','choc','rire','blase','triste'],y:['drague','gene','blase'],muet:[],haut:{}},
E0:{f:'enzo',h:['drague','gene','choc','rire','blase','triste'],y:['drague','gene','blase'],muet:[],haut:{}},
C:{f:'charline',h:['neutre','fier','blase','peur','triste'],y:['neutre','triste'],muet:[],haut:{}},
O:{f:'bob',h:['neutre','content','gene','choc','peur','triste'],y:['neutre','gene'],muet:[],haut:{}}},NOMR={C:'Charline',O:'Bob'},VERS={sourire:'drague',neutre:'drague',fier:'drague',blase:'gene',triste:'gene',peur:'choc'};
const src=(i,h,s='')=>`/villa/img/${IMG[i].f}-${h}${s}.webp`;
const image=(i,m)=>{const h=IMG[i].h.includes(m)?m:VERS[m]||IMG[i].h[0],dy=-(IMG[i].haut[h]||0),t=(s,c)=>`<image href="${src(i,h,s)}" x="4" y="${dy}" width="392" height="469"${c?` class="${c}"`:''}/>`;return `<svg viewBox="0 0 400 420" style="overflow:visible" role="img" aria-label="${NOMR[i]||Q[i].nom}">${t('')}${IMG[i].muet.includes(h)?'':t('-b','ouvre')}${IMG[i].y.includes(h)?t('-y','ferme'):''}</svg>`};
/* Ne précharge que les personnages de la partie en cours */
const garde=[],prets={},charge=L=>{for(const i of L)if(IMG[i]&&!prets[i]){prets[i]=1;for(const h of IMG[i].h)for(const s of['',...(IMG[i].muet.includes(h)?[]:['-b']),...(IMG[i].y.includes(h)?['-y']:[])]){const a=new Image();a.src=src(i,h,s);a.decode?.().catch(()=>{});garde.push(a)}}};
return {R3:1,/* 1 quand les images de Charline ET de Bob sont dans img/ */Q,IMG,charge,dessin:(i,...a)=>IMG[i]?image(i,a[0]):dessin(i,...a)};
})();
