/* Taux de compatibilité, selon la tradition astrologique.
   Le principe : chaque lien entre les deux cartes a un poids et une part facile (s, de 0 à 1). Le taux est la part facile de l'ensemble.
   Vérifié sur 20 000 couples tirés au hasard : QUANT donne la place d'un taux parmi eux. */
const COMPAT=(()=>{
const EL=['feu','terre','air','eau'],AMI={feu:'air',air:'feu',terre:'eau',eau:'terre'},el=(R,k)=>EL[R.p[k].s%4];
/* [clé, nom, poids dans le total, éléments comparés [a,b,poids], angles {paire: [poids, [facile, collées, carré, opposition]]}]
   Les notes de -4 à 4 suivent la grille publiée par Cafe Astrology ; lune-neptune et soleil-mercure, absents de ce qu'on y a relevé, sont notés par nous. */
const TH=[
['attirance','L’attirance',.25,[['venus','mars',2],['mars','venus',2],['venus','venus',1.2]],{'venus-mars':[1.8,[3,3,2,2]],'venus-venus':[1.2,[3,3,1,3]],'soleil-venus':[1.2,[3,3,-1,-1]],'venus-pluton':[.8,[2,2,-2,-2]],'venus-uranus':[.7,[2,1,-2,-2]]}],
['tendresse','La tendresse',.25,[['lune','lune',2.6],['soleil','lune',1.3],['lune','soleil',1.3]],{'lune-lune':[1.6,[3,3,-3,1]],'lune-venus':[1.6,[3,3,1,1]],'soleil-lune':[1.8,[3,3,-3,2]],'lune-jupiter':[.8,[3,3,1,1]],'lune-neptune':[.5,[2,1,-1,-1]]}],
['dialogue','La conversation',.2,[['mercure','mercure',2.6]],{'mercure-mercure':[1.6,[2,2,-4,-2]],'soleil-mercure':[1,[2,2,-1,-1]],'lune-mercure':[1,[2,2,-2,-2]],'mercure-venus':[.8,[2,2,-1,-1]],'mercure-jupiter':[.7,[3,3,1,1]],'mercure-mars':[.8,[2,-1,-2,-2]],'mercure-saturne':[.8,[1,-2,-2,-2]]}],
['disputes','La façon de se disputer',.15,[['mars','mars',2.2],['mars','lune',1],['lune','mars',1]],{'mars-mars':[1.5,[2,2,-2,-2]],'lune-mars':[1.3,[3,-1,-3,-2]],'soleil-mars':[1,[3,2,-2,-2]],'mars-saturne':[1,[1,-3,-4,-4]],'mars-pluton':[.9,[2,2,-3,-3]],'mars-uranus':[.7,[1,1,-2,-2]]}],
['duree','La solidité',.15,[['soleil','soleil',2]],{'soleil-saturne':[1.4,[3,-2,-2,-2]],'venus-saturne':[1.4,[3,2,-4,-3]],'lune-saturne':[1.2,[3,-3,-4,-3]],'soleil-soleil':[1.3,[3,1,-2,2]],'soleil-jupiter':[.8,[3,3,1,1]],'venus-jupiter':[.8,[2,3,1,1]],'noeud-soleil':[1,[2,4,2,2]],'noeud-lune':[1,[2,4,2,2]],'noeud-venus':[1,[2,2,2,2]]}]];
const RANG={trigone:0,sextile:0,conjonction:1,carre:2,opposition:3};
const brut=(A,B)=>{const X=CIEL.croise(A,B),T=TH.map(([k,n,w,E,P])=>{const L=[];
  for(const [a,b,p] of E){const x=el(A,a),y=el(B,b),r=x==y?0:AMI[x]==y?1:2;L.push({p,s:[.92,.74,.26][r],a,b,r,sa:A.p[a].s,sb:B.p[b].s})}
  for(const x of X){const d=x.x+'-'+x.y,i=x.y+'-'+x.x,c=P[d]?d:P[i]?i:null;if(!c)continue;const s=Math.min(1,(P[c][1][RANG[x.t]]+4)/7);L.push({p:P[c][0]*x.f*(x.t=='sextile'?.7:1),s,a:x.x,b:x.y,t:x.t})}
  return {k,n,w,L,v:L.reduce((t,l)=>t+l.p*l.s,0)/L.reduce((t,l)=>t+l.p,0)}});return {T,v:T.reduce((t,x)=>t+x.w*x.v,0)}};
/* Sans l'heure de naissance, la Lune bouge de 12 degrés dans la journée : on calcule trois heures possibles, et on donne la fourchette */
const calc=(q1,q2)=>{const H=q=>q.heure?[q]:[[0,30],[12,0],[23,30]].map(([h,mi])=>({...q,h,mi,heure:true})),S=[];for(const a of H(q1))for(const b of H(q2))S.push(brut(CIEL.calcule(a),CIEL.calcule(b)));
  const M=S[S.length>>1],P=x=>Math.round(x*100),V=S.map(s=>P(s.v)),moy=f=>P(S.reduce((t,s)=>t+f(s),0)/S.length);
  return {v:moy(s=>s.v),min:Math.min(...V),max:Math.max(...V),T:M.T.map((t,i)=>({...t,v:moy(s=>s.T[i].v),plus:t.L.filter(l=>l.s>=.84||!l.t&&l.s>.7).sort((a,b)=>b.p*b.s-a.p*a.s)[0],moins:t.L.filter(l=>l.s<.5).sort((a,b)=>b.p*(1-b.s)-a.p*(1-a.s))[0]}))}};
const QUANT=[38.1, 40.1, 41.4, 42.5, 43.3, 44, 44.6, 45.3, 45.8, 46.5, 47, 47.5, 48, 48.4, 48.8, 49.2, 49.6, 50, 50.3, 50.6, 50.9, 51.2, 51.5, 51.8, 52, 52.3, 52.6, 52.8, 53, 53.3, 53.5, 53.7, 54, 54.3, 54.5, 54.7, 54.9, 55.1, 55.3, 55.6, 55.8, 56, 56.2, 56.5, 56.7, 56.9, 57.2, 57.4, 57.6, 57.8, 58.1, 58.3, 58.5, 58.8, 59, 59.3, 59.5, 59.8, 60, 60.2, 60.4, 60.6, 60.9, 61.1, 61.3, 61.6, 61.8, 62, 62.3, 62.5, 62.7, 63, 63.2, 63.5, 63.8, 64, 64.3, 64.6, 64.9, 65.2, 65.5, 65.9, 66.2, 66.4, 66.8, 67.3, 67.7, 68.1, 68.6, 69.1, 69.7, 70.4, 71, 71.7, 72.6, 73.5, 74.7, 76, 78.1];
const place=v=>{let i=0;while(i<QUANT.length&&QUANT[i]<v)i++;return Math.max(1,Math.min(99,Math.round(i/QUANT.length*100)))};
return {brut,calc,place,QUANT};
})();
