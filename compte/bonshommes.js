/* Mon type : les bonshommes et l'amphi. Tout est dessiné en code. Couleurs de bonbon exprès : personne n'est « quelqu'un ». */
window.BON=(()=>{
const P='#411329',R='#d92b4b',ROSE='#ffb9ca',CREME='#fff0e0',W0='#ffffff',MENTHE='#b4ead0',LILAS='#dcbcf3',CIEL='#b3def7',CORAIL='#ff9d94';
const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const trait=(x,c,l)=>{x.strokeStyle=c;x.lineWidth=l;x.lineCap=x.lineJoin='round';x.stroke()};
const rond=(x,a,b,r,c)=>{x.beginPath();x.arc(a,b,r,0,7);if(c){x.fillStyle=c;x.fill()}};
const ligne=(x,...p)=>{x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1])};
const coeur=(x,X,Y,s,c=R,b=.3)=>{if(s<=0)return;x.save();x.translate(X,Y);x.scale(s,s);x.beginPath();x.moveTo(0,.9);x.bezierCurveTo(-1.5,-.2,-.8,-1.2,0,-.4);x.bezierCurveTo(.8,-1.2,1.5,-.2,0,.9);if(b)trait(x,P,b);x.fillStyle=c;x.fill();x.restore()};

/* Le visage. k : taille de tête, f : émotion, g : où il regarde */
const face=(x,a,b,k,f='neutre',g=[0,0],iris)=>{
  x.save();x.translate(a,b);x.scale(k,k);const gx=g[0]*.03,gy=g[1]*.025,e=.078,l=.036;
  const pt=()=>{for(const s of[-1,1]){x.beginPath();x.ellipse(s*e+gx,-.01+gy,.026,.036,0,0,7);x.fillStyle=P;x.fill()}};
  const gros=(r,p=.024)=>{for(const s of[-1,1]){rond(x,s*(e+.008)+gx*.4,-.02,r,W0);trait(x,P,.026);if(iris)rond(x,s*(e+.008)+gx*1.3,-.02+gy,p*1.7,iris);rond(x,s*(e+.008)+gx*1.3,-.02+gy,p,P)}};
  const sour=(d,h=-.095)=>{for(const s of[-1,1]){ligne(x,s*.045+gx*.5,h+d*.03,s*.125+gx*.5,h-d*.03);trait(x,P,l*.9)}};
  const arcs=(up)=>{for(const s of[-1,1]){x.beginPath();x.arc(s*e+gx,up?.015:-.03,.04,up?PI*1.1:PI*.1,up?PI*1.9:PI*.9);trait(x,P,l)}};
  const bou=(d,la=.055)=>{x.beginPath();if(d>0)x.arc(gx,.055,la,PI*.15,PI*.85);else if(d<0)x.arc(gx,.135,la,PI*1.18,PI*1.82);else{x.moveTo(gx-.04,.09);x.lineTo(gx+.04,.09)}trait(x,P,l)};
  const joues=()=>{x.globalAlpha*=.75;for(const s of[-1,1])rond(x,s*.14,.055,.032,CORAIL);x.globalAlpha/=.75};
  const F={
    neutre(){pt();bou(0)},content(){pt();bou(1);joues()},
    rire(){arcs(1);joues();x.beginPath();x.arc(gx,.055,.07,0,PI);x.closePath();x.fillStyle=R;x.fill();trait(x,P,.026)},
    amour(){for(const s of[-1,1])coeur(x,s*.082,-.015,.052,R,0);joues();bou(1)},
    triste(){pt();sour(-1);bou(-1)},peur(){gros(.056,.018);sour(-1,-.115);ligne(x,gx-.06,.1,gx-.03,.08,gx,.1,gx+.03,.08,gx+.06,.1);trait(x,P,l*.85)},
    choc(){gros(.066,.018);x.beginPath();x.ellipse(gx,.115,.032,.045,0,0,7);x.fillStyle=P;x.fill()},
    effort(){for(const s of[-1,1]){ligne(x,s*.115,-.045,s*.055,-.012,s*.115,.018);trait(x,P,l)}x.beginPath();x.rect(gx-.055,.07,.11,.05);x.fillStyle=W0;x.fill();trait(x,P,.026);ligne(x,gx,.07,gx,.12);trait(x,P,.02)},
    ko(){for(const s of[-1,1]){ligne(x,s*e-.03,-.04,s*e+.03,.02);trait(x,P,l);ligne(x,s*e+.03,-.04,s*e-.03,.02);trait(x,P,l)}x.beginPath();x.ellipse(.02,.12,.028,.04,0,0,7);x.fillStyle=R;x.fill();bou(0)},
    fier(){for(const s of[-1,1]){ligne(x,s*e-.034+gx,-.015,s*e+.034+gx,-.015);trait(x,P,l)}x.beginPath();x.moveTo(-.04,.085);x.quadraticCurveTo(.03,.12,.075,.06);trait(x,P,l)},
    louche(){gros(.05,.024);ligne(x,-.03,.1,.04,.09);trait(x,P,l)},siffle(){gros(.05,.022);rond(x,.03,.1,.022,P)},
    enerve(){pt();sour(1,-.08);bou(-1,.05)},ferme(){arcs(0);bou(0)},gene(){gros(.05,.022);joues();x.beginPath();x.rect(-.05,.075,.1,.036);x.fillStyle=W0;x.fill();trait(x,P,.024)},
    lit(){gros(.054,.022);x.beginPath();x.ellipse(gx,.1,.02,.022,0,0,7);x.fillStyle=P;x.fill()}
  };(F[f]||F.neutre)();x.restore();
};
/* Ce qu'ils portent sur la tête */
const porte=(x,a,b,T,k,c=R)=>{
  x.save();x.translate(a,b);x.scale(T/.215,T/.215);if(['casquette','bonnet','perruque','bandeau','boucles'].includes(k))x.translate(0,-.035);const plein=()=>{trait(x,P,.05);x.fillStyle=c;x.fill()};
  if(k=='casquette'){x.beginPath();x.arc(0,-.05,.2,PI,0);x.closePath();plein();x.beginPath();x.roundRect(.02,-.09,.28,.055,.03);plein()}
  if(k=='bonnet'){x.beginPath();x.arc(0,-.05,.205,PI,0);x.closePath();plein();x.beginPath();x.roundRect(-.22,-.1,.44,.075,.03);trait(x,P,.05);x.fillStyle=CREME;x.fill();rond(x,0,-.27,.055);trait(x,P,.05);x.fillStyle=CREME;x.fill()}
  if(k=='chignon'){rond(x,0,-.26,.085);plein();x.beginPath();x.arc(0,0,.215,PI*1.13,PI*1.87);x.quadraticCurveTo(0,-.1,-.19,-.09);x.closePath();plein()}
  if(k=='boucles')for(const[i,j]of[[-.17,-.1],[-.1,-.19],[0,-.22],[.1,-.19],[.17,-.1]]){rond(x,i,j,.07);trait(x,P,.05)}
  if(k=='boucles')for(const[i,j]of[[-.17,-.1],[-.1,-.19],[0,-.22],[.1,-.19],[.17,-.1]])rond(x,i,j,.07,c);
  if(k=='houppe'){x.beginPath();x.moveTo(-.09,-.18);x.quadraticCurveTo(-.12,-.36,.02,-.32);x.quadraticCurveTo(.14,-.3,.1,-.18);x.closePath();plein()}
  if(k=='noeud'){for(const s of[-1,1]){x.beginPath();x.moveTo(0,-.23);x.lineTo(s*.13,-.31);x.lineTo(s*.13,-.15);x.closePath();plein()}rond(x,0,-.23,.03,c)}
  if(k=='casque'){x.beginPath();x.arc(0,0,.235,PI*1.02,PI*1.98);trait(x,P,.085);trait(x,c,.04);for(const s of[-1,1]){x.beginPath();x.roundRect(s*.225-.045,-.07,.09,.15,.04);plein()}}
  if(k=='lunettes'){for(const s of[-1,1]){rond(x,s*.085,-.01,.065);trait(x,P,.03)}}
  if(k=='soleil'){for(const s of[-1,1]){x.beginPath();x.roundRect(s*.09-.075,-.06,.15,.1,.035);x.fillStyle=P;x.fill()}ligne(x,-.2,-.05,.2,-.05);trait(x,P,.035);ligne(x,-.12,-.03,-.09,.01);trait(x,W0,.02)}
  if(k=='moustache'){x.beginPath();x.moveTo(0,.055);x.quadraticCurveTo(.09,.03,.14,.09);x.quadraticCurveTo(.06,.11,0,.075);x.quadraticCurveTo(-.06,.11,-.14,.09);x.quadraticCurveTo(-.09,.03,0,.055);x.fillStyle=c;x.fill()}
  if(k=='perruque'){x.beginPath();x.arc(0,-.02,.245,PI*.97,PI*2.03);x.quadraticCurveTo(.13,-.13,.03,-.07);x.quadraticCurveTo(-.12,-.13,-.245,0);x.closePath();plein()}
  if(k=='bandeau'){ligne(x,-.19,-.1,.19,-.1);trait(x,P,.09);trait(x,c,.055)}
  if(k=='toque'||k=='papier'){x.translate(0,-.17);x.beginPath();x.rect(-.13,-.04,.26,.1);plein();x.beginPath();x.moveTo(-.31,-.06);x.lineTo(0,-.17);x.lineTo(.31,-.06);x.lineTo(0,.05);x.closePath();plein();if(k=='papier'){ligne(x,-.16,-.07,.1,-.07);trait(x,ROSE,.02);ligne(x,-.08,-.03,.14,-.09);trait(x,ROSE,.02)}ligne(x,0,-.06,.24,.01,.24,.13);trait(x,R,.035)}
  x.restore();
};
/* Un bonhomme. X, Y : aux pieds. h : hauteur. l : carrure, te : tête, m : pas de marche, f : visage, a : accessoires [[nom, couleur]] */
const bon=(x,X,Y,h,o={})=>{
  x.save();x.translate(X,Y);x.rotate(o.rot||0);x.scale(h*(o.sx||1),h*(o.sy||1));
  const c=o.c||W0,L=o.l||1,T=.215*(o.te||1),bas=o.assis?0:.13;
  const bras=()=>(o.bras||[]).forEach((b,i)=>{if(!b)return;const s=b[2]??(i?1:-1);ligne(x,.19*s*L,-.52,b[0],b[1]);trait(x,P,.17);trait(x,c,.095)});
  if(!o.assis)for(const s of[-1,1]){const v=o.m===undefined?0:sin(o.m+(s>0?PI:0)),u=o.m===undefined?0:Math.max(0,cos(o.m+(s>0?PI:0)));ligne(x,s*.1*L,-.17,s*.1*L+v*.13,-.035-u*.07);trait(x,P,.16);trait(x,c,.085)}
  if(o.dos)bras();
  x.beginPath();x.roundRect(-.24*L,-.65,.48*L,.65-bas,[.2,.2,.09,.09]);trait(x,P,.08);x.fillStyle=c;x.fill();
  if(o.habit)o.habit(x,L);
  const a=o.tx||0,b=-.8+(o.ty||0);
  rond(x,a,b,T);trait(x,P,.08);x.fillStyle=c;x.fill();
  if(o.reflet){x.beginPath();x.arc(a,b,T*.68,-2.4,-1.5);trait(x,W0,.04)}
  if(o.rouge){x.globalAlpha=o.rouge;rond(x,a,b,T*.98,'#ff6f63');x.globalAlpha=1}
  if(!o.sans)face(x,a+(o.g?o.g[0]*.012:0),b+.01,T/.215*1.12,o.f,o.g,o.iris);
  if(o.cils)for(const s of[-1,1]){ligne(x,a+s*.125,b-.055,a+s*.165,b-.085);trait(x,P,.026);rond(x,a+s*T*.98,b+.1,.032,R);trait(x,P,.022)}
  (o.a||[]).forEach(q=>porte(x,a,b,T,q[0],q[1]));
  if(o.larme){const v=o.larme%1;x.globalAlpha=1-v*.7;x.beginPath();x.moveTo(a+.1,b+.02+v*.2);x.quadraticCurveTo(a+.15,b+.12+v*.2,a+.1,b+.12+v*.2);x.quadraticCurveTo(a+.05,b+.12+v*.2,a+.1,b+.02+v*.2);trait(x,P,.02);x.fillStyle=CIEL;x.fill();x.globalAlpha=1}
  if(!o.dos)bras();
  x.restore();
};
/* La troupe : gabarits, couleurs, têtes */
const CC=[W0,ROSE,CREME,MENTHE,LILAS,CIEL,W0,CORAIL,CREME],AC=['#7a2748',R,'#8a5bb0','#2f8f7a','#c9582b','#6b3f2a'],
TETES=[null,'casquette',null,'chignon','boucles',null,'houppe','lunettes','noeud',null,'bonnet','casque','moustache','perruque',null,'soleil'];
const profil=i=>{const t=TETES[(i*7+3)%16];return {c:CC[(i*5+1)%9],l:[1,.86,1.18,1,1.3,.92][(i*11+2)%6],k:[1,1.12,.9,1.04,.95,1.16,.86][(i*3+1)%7],te:[1,1.08,.94,1.02][(i*13)%4],a:t?[[t,AC[(i*3+2)%6]]]:[]}};

/* L'amphi : des rangs courbes, on regarde les gens en face */
const plan=(w,R0)=>{
  const L=[];for(let r=0;r<R0;r++){const s=.84+.32*r/4,pas=11.6*s,n=Math.floor((w-5)/pas),y=21+r*16.6;for(let c=0;c<n;c++){const X=w/2+(c-(n-1)/2)*pas;L.push({r,X,s,y})}}
  let q=7;const al=()=>(q=q*16807%2147483647)/2147483647,o=[...L.keys()];for(let i=L.length-1;i>0;i--){const j=Math.floor(al()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
  L.forEach((p,i)=>{p.rang=o[i];p.p=profil(o[i]);p.v=0;p.at=al()*.55;p.d=(p.X<w/2?-1:1);p.du=.75+(w/2-Math.abs(p.X-w/2))/95});
  return {w,R:R0,L};
};
const creux=(w,X)=>5*((X-w/2)/(w/2))**2;
const reste=(A,p)=>q=>q.rang<p*A.L.length&&p*A.L.length>=.5;
/* Chaque tête n'est dessinée qu'une fois puis recopiée : fluide même sur un petit téléphone */
let vign=new Map(),ech=0;
const copie=(x,q,X,Y,h,f,g,bras,rot)=>{
  const z=Math.hypot(x.getTransform().a,x.getTransform().b),k=q.rang+f+g+(bras?1:0);if(Math.abs(z-ech)>.01){vign=new Map();ech=z}
  let v=vign.get(k);if(!v){if(vign.size>1500)vign=new Map();const c=document.createElement('canvas');c.width=Math.ceil(h*1.5*z);c.height=Math.ceil(h*1.75*z);const y=c.getContext('2d');y.scale(z,z);bon(y,h*.75,h*1.55,h,{...q.p,assis:1,f,g:[g,0],bras});vign.set(k,v=c)}
  if(rot){x.save();x.translate(X,Y);x.rotate(rot);x.drawImage(v,-h*.75,-h*1.55,v.width/z,v.height/z);x.restore()}else x.drawImage(v,X-h*.75,Y-h*1.55,v.width/z,v.height/z);
};
const amphi=(x,A,p)=>{
  const {w,L}=A,parti=L.some(q=>q.v>.02&&q.v<.98),mood=p>.72?'content':p>.4?'neutre':p>.12?'gene':'peur';
  for(let r=0;r<A.R;r++){
    const G=L.filter(q=>q.r==r),k=G[0].s,y=G[0].y;
    x.fillStyle='#41132930';for(const q of G)if(q.v>.12){x.beginPath();x.roundRect(q.X-4.1*k,y+creux(w,q.X)-7.5*k,8.2*k,9*k,[3,3,0,0]);x.fill()}
    for(const passe of[1,0])for(const q of G){
      const mv=q.v>.001;if(mv!=!!passe||q.v>=1)continue;
      const lev=cl(q.v/.16),av=cl((q.v-.16)/.84),X=q.X+q.d*av*(w/2-Math.abs(q.X-w/2)+9),h=20*k*q.p.k,b=av>0?Math.abs(sin(av*q.du*13))*1.3:0;
      x.globalAlpha=1-cl((q.v-.93)/.07);
      copie(x,q,X,y+creux(w,X)+h*.36-lev*5-b,h,mv?['enerve','ferme','enerve','triste'][q.rang%4]:mood,mv?q.d:parti?(q.rang%2?1:-1):0,mv&&q.rang%5==0?[q.d<0?null:[-.36,-.9],q.d<0?[.36,-.9]:null]:null,av>0?q.d*.07:0);
      x.globalAlpha=1;
    }
    const cb=(d)=>{for(let i=0;i<=16;i++){const X=-2+(w+4)*(d>0?i:16-i)/16,Y=y+creux(w,X)+(d>0?0:10.5*k);i||d<0?x.lineTo(X,Y):x.moveTo(X,Y)}};
    x.beginPath();cb(1);cb(-1);x.closePath();x.fillStyle='#94304f';x.fill();
    x.beginPath();for(let i=0;i<=16;i++){const X=-2+(w+4)*i/16;x[i?'lineTo':'moveTo'](X,y+creux(w,X)+.5)}trait(x,'#d46a83',1.8);
  }
};
let cv,cx,A=null,but=1,raf=0,vu=0;const calme=matchMedia('(prefers-reduced-motion:reduce)');
const dessin=()=>{const W=cv.clientWidth,H=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!W||!H)return;const u=H/100,w=W/u;
  if(cv.width!=Math.round(W*d)||cv.height!=Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
  if(!A||Math.abs(A.w-w)>1){A=plan(w,5);const g=reste(A,but);A.L.forEach(q=>q.v=g(q)?0:1)}
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.scale(d*u,d*u);amphi(cx,A,but)};
const tour=n=>{raf=0;const dt=Math.min(.05,(n-vu)/1000);vu=n;if(!A)return dessin();const g=reste(A,but);let bouge=0;
  for(const q of A.L){const ici=g(q);if(ici){q.w=0;if(q.v>0){q.v=Math.max(0,q.v-dt/q.du*1.5);bouge=1}}else if(q.v<1){bouge=1;q.w=(q.w||0)+dt;if(q.w>q.at)q.v=Math.min(1,q.v+dt/q.du)}}
  dessin();if(bouge)raf=requestAnimationFrame(tour)};
const amphiVise=p=>{but=p;if(!A)dessin();if(calme.matches){if(A){const g=reste(A,p);A.L.forEach(q=>q.v=g(q)?0:1)}dessin()}else if(!raf){vu=performance.now();raf=requestAnimationFrame(tour)}};
return {P,R,ROSE,CREME,W0,MENTHE,LILAS,CIEL,CORAIL,trait,rond,ligne,coeur,face,porte,bon,profil,
  init(c){cv=c;cx=c.getContext('2d');new ResizeObserver(dessin).observe(c)},vise:amphiVise,
  bande(x,W,H,p){const u=H/61,B=plan(W/u,3),g=reste(B,p);B.L.forEach(q=>q.v=g(q)?0:1);x.save();x.beginPath();x.rect(0,-10,W,H+10);x.clip();x.scale(u,u);amphi(x,B,p);x.restore()}};
})();
