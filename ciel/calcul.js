/* Calcul du ciel de naissance. Positions : Astronomy Engine (licence MIT). Tout reste sur l'appareil. */
const CIEL=(()=>{
const R=Math.PI/180,n=x=>((x%360)+360)%360,A=()=>window.Astronomy;
const P=[['soleil','Sun'],['lune','Moon'],['mercure','Mercury'],['venus','Venus'],['mars','Mars'],['jupiter','Jupiter'],['saturne','Saturn'],['uranus','Uranus'],['neptune','Neptune'],['pluton','Pluto']];
/* Heure locale -> temps universel, avec les vrais changements d'heure de l'époque */
const ecart=(t,z)=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric',era:'short'}).formatToParts(new Date(t)).map(x=>[x.type,x.value]));return Date.UTC(+p.year,p.month-1,+p.day,+p.hour,+p.minute,+p.second)-t};
const utc=(a,m,j,h,mi,z)=>{const l=Date.UTC(a,m-1,j,h,mi),c=[...new Set([ecart(l-864e5,z),ecart(l+864e5,z)])].map(e=>l-e).filter(t=>t+ecart(t,z)==l).sort((x,y)=>x-y);return {t:c[0]??l-ecart(l-864e5,z),double:c.length>1,absente:!c.length}};
const lon=(b,T)=>A().Ecliptic(A().GeoVector(b,T,true)).elon;
/* Angles et maisons de Placidus */
const angles=(T,la,lo)=>{const ob=A().e_tilt(T).tobl*R,th=n(A().SiderealTime(T)*15+lo),q=th*R,f=la*R;
  const mc=n(Math.atan2(Math.sin(q),Math.cos(q)*Math.cos(ob))/R),asc=n(Math.atan2(Math.cos(q),-(Math.sin(q)*Math.cos(ob)+Math.tan(f)*Math.sin(ob)))/R);
  if(Math.abs(la)>=66)return {asc,mc,c:Array.from({length:12},(_,i)=>n(Math.floor(asc/30)*30+30*i)),entiers:1};
  const cusp=(off,k,nuit)=>{let ra=n(th+off);for(let i=0;i<60;i++){const l=Math.atan2(Math.sin(ra*R),Math.cos(ra*R)*Math.cos(ob)),d=Math.asin(Math.sin(ob)*Math.sin(l)),ad=Math.asin(Math.max(-1,Math.min(1,Math.tan(f)*Math.tan(d))))/R;ra=nuit?n(th+180-(90-ad)*k):n(th+(90+ad)*k)}return n(Math.atan2(Math.sin(ra*R),Math.cos(ra*R)*Math.cos(ob))/R)};
  const m11=cusp(30,1/3),m12=cusp(60,2/3),m2=cusp(120,2/3,1),m3=cusp(150,1/3,1);
  return {asc,mc,c:[asc,m2,m3,n(mc+180),n(m11+180),n(m12+180),n(asc+180),n(m2+180),n(m3+180),mc,m11,m12]}};
const maison=(l,c)=>{for(let i=0;i<12;i++)if(n(l-c[i])<n(c[(i+1)%12]-c[i]))return i+1;return 1};
const ASP=[['conjonction',0,8],['sextile',60,4],['carre',90,7],['trigone',120,7],['opposition',180,8]];
return {n,utc,calcule({a,m,j,h,mi,la,lo,z,heure}){const u=utc(a,m,j,heure?h:12,heure?mi:0,z),T=A().MakeTime(new Date(u.t)),T2=A().MakeTime(new Date(u.t+36e5)),p={};
  for(const [k,b] of P){const l=lon(b,T),l2=lon(b,T2);p[k]={l,s:Math.floor(l/30),d:l%30,r:((l2-l+540)%360)-180<0}}
  const g=heure?angles(T,la,lo):null;if(g)for(const k in p)p[k].m=maison(p[k].l,g.c);
  /* Nœud nord moyen (Meeus) et nœud sud, juste en face */
  const c=T.tt/36525,nn=n(125.0445479-1934.1362891*c+.0020754*c*c+c*c*c/467441),nd=l=>({l,s:Math.floor(l/30),d:l%30,m:g?maison(l,g.c):undefined}),nord=nd(nn),sud=nd(n(nn+180));
  /* Sans l'heure : la Lune change-t-elle de signe ce jour-là ? */
  let lune2=null;if(!heure){const x=[0,24].map(H=>Math.floor(lon('Moon',A().MakeTime(new Date(utc(a,m,j,0,0,z).t+H*36e5)))/30));if(x[0]!=x[1])lune2=x}
  const asp=[],K=Object.keys(p).filter(k=>heure||k!='lune');K.forEach((x,i)=>K.slice(i+1).forEach(y=>{let d=Math.abs(p[x].l-p[y].l);if(d>180)d=360-d;for(const [N,an,o] of ASP){const L=o+(x=='soleil'||x=='lune'||y=='lune'?1:0),e=Math.abs(d-an);if(e<=L)asp.push({x,y,t:N,e,f:1-e/L})}}));
  asp.sort((x,y)=>y.f-x.f);
  return {p,g,asp,lune2,u,nord,sud,heure:!!heure}},
/* Les passages de Jupiter, Saturne et Uranus sur la carte de naissance, pendant un an */
annee(R,debut,jours=365){const out=[],C=['venus','lune','soleil','mars'].filter(k=>k!='lune'||R.heure);
  for(const [k,b] of [['jupiter','Jupiter'],['saturne','Saturn'],['uranus','Uranus']]){const L=[];for(let i=0;i<=jours;i++)L.push(lon(b,A().MakeTime(new Date(debut+i*864e5))));
    for(const c of k=='uranus'?C:[...C,k])for(const [N,an] of c==k?[['conjonction',0]]:ASP){const e=L.map(l=>{let d=Math.abs(l-R.p[c].l);if(d>180)d=360-d;return Math.abs(d-an)});let i=0;while(i<=jours){if(e[i]>1.5){i++;continue}let a=i;while(i<=jours&&e[i]<=1.5)i++;let m=a;for(let q=a;q<i;q++)if(e[q]<e[m])m=q;if(e[m]<.35)out.push({k,c,t:N,de:debut+a*864e5,a:debut+(i-1)*864e5,fort:debut+m*864e5,coupe:a==0})}}}
  return out},
/* Le ciel à un instant donné, posé sur une carte de naissance */
direct(R,t){const T=A().MakeTime(new Date(t)),p={};for(const [k,b] of P){const l=lon(b,T),l2=lon(b,A().MakeTime(new Date(t+36e5)));p[k]={l,s:Math.floor(l/30),d:l%30,r:((l2-l+540)%360)-180<0,m:R.g?maison(l,R.g.c):undefined}}
  const o=[],C=['venus','lune','soleil','mars'].filter(k=>k!='lune'||R.heure),ORB={soleil:1.2,mercure:1.2,venus:1.2,mars:1.5,jupiter:2.5,saturne:2.5,uranus:2.5},ang=(l,c)=>{let d=Math.abs(l-R.p[c].l);return d>180?360-d:d};
  for(const k in ORB){const b=P.find(x=>x[0]==k)[1];for(const c of C)for(const [N,an] of ASP){const e=Math.abs(ang(p[k].l,c)-an);if(e>ORB[k])continue;const bord=s=>{let i=0;while(i<260&&Math.abs(ang(lon(b,A().MakeTime(new Date(t+s*(i+1)*864e5))),c)-an)<=ORB[k])i++;return t+s*i*864e5};o.push({k,c,t:N,e,de:bord(-1),a:bord(1)})}}
  return {p,nord:R.nord,sud:R.sud,heure:true,t,pas:o}},
/* Deux cartes : les angles entre les planètes de l'un et celles de l'autre */
croise(X,Y){const o=[],N=R=>({...Object.fromEntries(Object.entries(R.p).map(([k,v])=>[k,v.l])),noeud:R.nord.l}),a=N(X),b=N(Y);for(const x in a)for(const y in b){if(x=='lune'&&!X.heure||y=='lune'&&!Y.heure)continue;let d=Math.abs(a[x]-b[y]);if(d>180)d=360-d;for(const [t,an] of ASP){const L=t=='sextile'?3:t=='conjonction'?7:5.5,e=Math.abs(d-an);if(e<=L)o.push({x,y,t,f:1-e/L})}}return o}}
})();
