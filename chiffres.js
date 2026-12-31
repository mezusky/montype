/* Mon type : le modèle de calcul du quiz, avec les couples du recensement 2022. */
(()=>{
const POP=[[2223,2013,2001,2007,2136,2131,2090,2205,2177],[2077,1922,1994,2060,2222,2243,2157,2255,2255]]; // milliers, 15-19 à 55-59 ans
const COUPLE=[[2.5,2.5,5.3,9,13.5,18.7,24.4,30.5,36.5,42.2,47.1,51.7,56.2,59.1,62.4,64.8,66.2,67.9,68.9,69.6,69.5,69.1,70.4,70.3,70.5,70.4,70.5,70,69.8,69.3,69,68.7,68.3,68.1,67.9,67.8,67.9,68.2,68.2,68.6,68.7,69],[8,8,10.6,16.3,22.5,29.5,36.9,43.6,49.6,55.2,59.1,62.1,65.1,67.2,69.1,70.3,70.8,71.4,71.8,72,72,70.9,71,70.6,70.1,69.6,68.7,68.4,67.9,66.8,65.9,65.3,65.1,64.6,64.4,64.3,64,63.8,63.3,63.4,63.3,63]];
const SIZE=[[[177.8,8.2],[174.4,7]],[[164.2,6.1],[162.1,6.4]]]; // [moyenne, écart-type] : nés après 1977, puis avant
const QP=[.1,.2,.3,.4,.5,.6,.7,.8,.9,.95,.99];
const QV=[[1534,1741,1916,2105,2328,2609,2993,3579,4737,6171,11743],[1506,1660,1799,1951,2128,2353,2664,3132,4028,5099,8776]];
const TAIL=[2.5,2.96], FLOOR=1400, MEAN=[2891,2514];
const MAGE=[[1640,2630,3190,3430,3597],[1590,2440,2760,2820,2817]]; // <25, 25-39, 40-49, 50-54, 55+
const JOB=[[.49,.835,.82],[.43,.781,.78]]; // 18-24, 25-49, 50-59
const REL=['Sans religion','Catholique','Autre chrétien','Musulman','Autre religion'];
const TYPE=[ // nom, précision, % (Ifop 2025, hors sans réponse), religion (ordre de REL), yeux, cheveux
['[Blanc|Blanche]','',65.3,[56,33,9,1.5,.5],[33,44.5,22.5],[84,12,4]],
['[Noir|Noire]','Afrique, Antilles…',6.3,[24.2,25.4,21.4,28.1,.9],[97,2.8,.2],[99.6,.2,.2]],
['Arabe ou [maghrébin|maghrébine]','Turc compris',7.1,[18.5,1.8,1.7,76,2],[80,16,4],[97,2,1]],
['[Métis|Métisse]','',3.3,[42,22,13,22,1],[75,20,5],[95,4,1]],
['Asiatique','Chine, Vietnam, Japon…',.9,[62,6,4,1,27],[98,1.8,.2],[99.6,.3,.1]],
['[Indien|Indienne]','Inde, Pakistan, Sri Lanka…',.3,[29,10.5,9.5,23.5,27.5],[94,5,1],[99.6,.3,.1]],
['Autre','Latino, Polynésien…',3.6,[51,29,9,10,1],[70,22,8],[94,5,1]]];
const PAY=[0,1,1500,1750,2000,2250,2500,2750,3000,3500,4000,5000,6000,7500,10000,15000,20000,30000,50000,83333,250000];
const BMI=[[2.2,44.2,36.9,16.7],[6.7,52,23.9,17.4]], EXC=[.49,.76,.97,1.1,1.18]; // 18-24, 25-34, 35-44, 45-54, 55+
const DIP=[[[75,20,15],[74.9,51.9,39.7],[66.4,45,30.8],[61,41.2,25],[41.5,28.3,17.5]],[[80,25,18],[79.7,58.8,48],[73.2,54.4,37.1],[67.2,47.4,29],[48,31.8,17.5]]]; // bac, bac+2, bac+3 et plus
const NOKID=[[98,87,65,38,26,21],[94.1,72.7,40.5,22.4,16,15]]; // <25, 25-29, 30-34, 35-39, 40-44, 45+
const SMOKE=[[28.2,30.6,32.5,29.1],[22,23.7,25.9,25.8]]; // 18-29, 30-39, 40-49, 50-59 : quotidien + occasionnel
const WEEKLY=[51,28], NEST=[[58.3,23.6,5.6,3.5,3],[48,12.8,4,3,2.5]], INK=[22,31,26,10];
const EARN=[827,1040,1548,2682]; // salaire mensuel moyen au-dessus du plancher : CAP ou moins, bac, bac+2, bac+3 et plus
const SIGNS=['Bélier','Taureau','Gémeaux','Cancer','Lion','Vierge','Balance','Scorpion','Sagittaire','Capricorne','Verseau','Poissons'];

/* ---------- Modèle ---------- */
const cdf=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.39894228*Math.exp(-z*z/2),p=d*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>0?1-p:p};
const above=(s,age,pay)=>{ // part des personnes en emploi qui gagnent au moins `pay`
  if(!pay)return 1;
  const b=age<25?0:age<40?1:age<50?2:age<55?3:4, k=(MAGE[s][b]-FLOOR)/(MEAN[s]-FLOOR), v=FLOOR+(pay-FLOOR)/k, Q=QV[s];
  if(v<=FLOOR)return 1;
  if(v>=Q[10])return .01*(Q[10]/v)**TAIL[s];
  let i=0;while(v>Q[i])i++;
  const v0=i?Q[i-1]:FLOOR,p0=i?QP[i-1]:0;
  return 1-(p0+(QP[i]-p0)*(v-v0)/(Q[i]-v0));
};
const HMIN=145,HMAX=210;
const mix=(l,v)=>l.length?l.reduce((t,i)=>t+v[i],0)/100:1;
const calc=c=>{
  const s=c.sex;let base=0,sum=0;
  for(let a=c.a0;a<=c.a1;a++){
    const w=POP[s][Math.floor(a/5)-3]*200;base+=w;
    const d=a<25?0:Math.min(4,Math.floor((a-15)/10)), f=Math.max(0,Math.min(5,Math.floor((a-20)/5)));
    let p=1;
    if(c.solo==1)p*=1-COUPLE[s][a-18]/100;
    if(c.kid){const n=NOKID[s][f]/100;p*=c.kid==1?n:1-n}
    const [m,sd]=SIZE[s][a<49?0:1],lo=c.h0>HMIN?cdf((c.h0-m)/sd):0,hi=c.h1<HMAX?cdf((c.h1+1-m)/sd):1;
    p*=Math.max(0,hi-lo);
    if(c.body.length){const [t,,o,b]=BMI[s],e=EXC[d],v=[t,100-t-(o+b)*e,o*e,b*e];p*=c.body.reduce((x,i)=>x+v[i],0)/100}
    if(c.sport)p*=(a<25?.75:a<40?.66:.58)*(c.sport==2?.74:1);
    if(c.hair&&!s){const b=a<30?.15+.015*Math.max(0,a-20):.3+.01*(a-30);p*=c.hair==1?1-b:b}
    const [b1,b2,b3]=DIP[s][d];
    if(c.pay){const x=PAY[c.pay];p*=JOB[s][a<25?0:a<50?1:2]*above(s,a,x);
      if(c.dip){const f=[100-b1,b1-b2,b2-b3,b3],m=f.reduce((t,q,i)=>t+q*EARN[i],0)/100,A=f.map((q,i)=>q*above(s,a,FLOOR+(x-FLOOR)*m/EARN[i]));p*=A.slice(c.dip).reduce((t,q)=>t+q,0)/A.reduce((t,q)=>t+q,0)}}
    else if(c.dip)p*=DIP[s][d][c.dip-1]/100;
    if(c.nest)p*=1-NEST[s][Math.min(4,f)]/100;
    if(c.smoke){const q=SMOKE[s][a<30?0:a<40?1:a<50?2:3]/100;p*=c.smoke==1?1-q:q}
    if(c.drink)p*=c.drink==1?WEEKLY[s]/100:c.drink==2?1-WEEKLY[s]/100:.15;
    if(c.ink){const q=INK[a<25?0:a<35?1:a<50?2:3]/100*(s?1.11:.89);p*=c.ink==1?q:1-q}
    sum+=w*p;
  }
  let t=0,ok=0;
  TYPE.forEach(([,,share,r,ey,ti],i)=>{const tot=r.reduce((x,y)=>x+y);r.forEach((v,j)=>{const x=share*v/tot;t+=x;if((!c.typ.length||c.typ.includes(i))&&(!c.rel.length||c.rel.includes(j)))ok+=x*mix(c.eye,ey)*mix(c.tint,ti)})});
  let n=sum*ok/t;if(c.astro.length)n*=c.astro.length/12;
  if(n<1)n=0;
  return {base,n,p:n/base};
};
const VIDE={sex:0,a0:18,a1:59,solo:0,kid:0,h0:145,h1:210,body:[],eye:[],tint:[],sport:0,hair:0,dip:0,pay:0,nest:0,smoke:0,drink:0,ink:0,typ:[],rel:[],astro:[]};
const CRIT=[ // clé, texte pour les hommes, texte pour les femmes, réglage
['libre','Ne vit pas en couple','Ne vit pas en couple',s=>({solo:1})],
['taille','Mesure 1,80 m ou plus','Mesure 1,70 m ou plus',s=>({h0:s?170:180})],
['paie','Gagne 3 000 € net ou plus','Gagne 3 000 € net ou plus',s=>({pay:PAY.indexOf(3000)})],
['tabac','Ne fume pas','Ne fume pas',s=>({smoke:1})],
['enfant','N’a pas d’enfant','N’a pas d’enfant',s=>({kid:1})],
['sport','Fait du sport chaque semaine','Fait du sport chaque semaine',s=>({sport:1})],
['etudes','A un bac+3 ou plus','A un bac+3 ou plus',s=>({dip:3})]];
const compte=(sex,a0,a1,cles)=>calc(Object.assign({},VIDE,{sex,a0,a1},...CRIT.filter(c=>cles.includes(c[0])).map(c=>c[3](sex))));
window.MT={POP,COUPLE,CRIT,calc,VIDE,PAY,compte};
})();
