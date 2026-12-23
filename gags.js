/* Mon type : les gags. Chaque fonction reçoit t (0 à 1) et s (secondes). Hauteur de scène : 100. */
window.GAGS=(()=>{
const {P,R,ROSE,CREME,W0,MENTHE,LILAS,CIEL,CORAIL,trait:tr,rond:rd,ligne:li,coeur:co,face:fa,porte:po,bon:bo}=BON;
let cv,scene,x,w=160,raf=0,cur=null,fx=null,fg=null,porte=0,vu=0,att=0,seul=false;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lin=(t,a,b)=>cl((t-a)/(b-a)),e=(t,a,b)=>{const v=lin(t,a,b);return v*v*(3-2*v)},mix=(a,b,v)=>a+(b-a)*v,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs;
const arc=(t,a,b,h)=>{const v=lin(t,a,b);return 4*h*v*(1-v)},reb=v=>v<.7?(v/.7)**2:1-.2*sin((v-.7)/.3*PI),entre=(t,a,b)=>t>=a&&t<b;
const trait=(c,l)=>tr(x,c,l),rond=(a,b,r,c)=>rd(x,a,b,r,c),ligne=(...p)=>li(x,...p),coeur=(a,b,s,c)=>co(x,a,b,s,c),bon=(a,b,h,o)=>bo(x,a,b,h,o);
const alpha=(a,f)=>{const v=x.globalAlpha;x.globalAlpha=v*cl(a);f();x.globalAlpha=v};
const place=(a,b,r,k,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(k,k);f();x.restore()};
const SOL=95;
const nuage=(X,Y,r,a,c=W0)=>alpha(a,()=>{for(const[i,j,k]of[[-1,0,.75],[0,-.35,1],[1,0,.8],[.2,.25,.7]])rond(X+i*r,Y+j*r,r*k,c)});
const etoile=(X,Y,r,c=W0)=>{x.beginPath();for(let i=0;i<10;i++){const q=i*PI/5-PI/2,k=i%2?r*.45:r;x[i?'lineTo':'moveTo'](X+cos(q)*k,Y+sin(q)*k)}x.closePath();trait(P,1.6);x.fillStyle=c;x.fill()};
const etourdi=(X,Y,s)=>{for(let i=0;i<3;i++){const q=s*6+i*2.1;etoile(X+cos(q)*9,Y+sin(q)*3,2.6,i%2?ROSE:W0)}};
const goutte=(X,Y,r)=>{x.beginPath();x.moveTo(X,Y-r*1.7);x.quadraticCurveTo(X+r*1.3,Y,X,Y+r);x.quadraticCurveTo(X-r*1.3,Y,X,Y-r*1.7);trait(P,1.3);x.fillStyle=CIEL;x.fill()};
const note=(X,Y,k=1)=>place(X,Y,0,k,()=>{ligne(2,0,2,-9,7,-7);trait(P,1.8);rond(0,0,2.6,P)});
const billet=(X,Y,r,k=1,aile=-1)=>place(X,Y,r,k,()=>{
  if(aile>=0)for(const s of[-1,1]){x.beginPath();x.moveTo(s*7,-2);x.quadraticCurveTo(s*15,-9-aile*7,s*18,-4-aile*8);x.quadraticCurveTo(s*15,0,s*7,2);x.closePath();trait(P,1.6);x.fillStyle=W0;x.fill()}
  x.beginPath();x.roundRect(-10,-5.5,20,11,1.5);trait(P,2.2);x.fillStyle='#7fd3a4';x.fill();x.beginPath();x.rect(-7.8,-3.5,15.6,7);trait('#2c7a55',.8);rond(0,0,3.2,'#dff7e8');x.fillStyle='#1d5c3f';x.font='900 5.6px Gabarito,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('€',0,.4)});
const texte=(m,X,Y,t,c=P)=>{x.fillStyle=c;x.font=`900 ${t}px Gabarito,system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(m,X,Y)};
/* Les douze signes, en déguisement. Repère : pieds en 0,0, tête en 0,-.8, hauteur 1 */
/* Bulle dessinée dans la scène */
const dire=(m,X,Y,t,a,b)=>{if(!entre(t,a,b))return;const k=e(t,a,a+.012),T=7.6;x.font=`700 ${T}px Gabarito,system-ui,sans-serif`;const L=[];let l='';for(const q of m.split(' ')){const n=l?l+' '+q:q;if(x.measureText(n).width>76&&l&&!/^[?!:]/.test(q)){L.push(l);l=q}else l=n}L.push(l);
  const W=Math.max(...L.map(q=>x.measureText(q).width))+14,H=L.length*9+8,bx=cl(X,W/2+3,w-W/2-3),by=Math.max(H+3,Y-6);alpha(k,()=>{x.beginPath();x.moveTo(cl(X-4,bx-W/2+8,bx+W/2-14),by-1);x.lineTo(cl(X,bx-W/2+10,bx+W/2-10),by+6);x.lineTo(cl(X+4,bx-W/2+14,bx+W/2-8),by-1);x.closePath();trait(P,2.6);x.beginPath();x.roundRect(bx-W/2,by-H,W,H,6);trait(P,2.6);x.fillStyle=W0;x.fill();x.beginPath();x.moveTo(cl(X-4,bx-W/2+8,bx+W/2-14),by-1.5);x.lineTo(cl(X,bx-W/2+10,bx+W/2-10),by+5.4);x.lineTo(cl(X+4,bx-W/2+14,bx+W/2-8),by-1.5);x.closePath();x.fill();x.fillStyle=P;x.textAlign='center';x.textBaseline='middle';L.forEach((q,i)=>x.fillText(q,bx,by-H+9+i*9))})};
const SG=['Bélier','Taureau','Gémeaux','Cancer','Lion','Vierge','Balance','Scorpion','Sagittaire','Capricorne','Verseau','Poissons'],
SC=[CREME,'#d9a27c',LILAS,CORAIL,'#ffd2a1',ROSE,MENTHE,'#c9a0e8',CIEL,'#e6ded8',CIEL,MENTHE];
const signe=(i,X,Y,h,o={},s=0)=>{
  const dans=f=>place(X,Y,o.rot||0,h,f),F=(c,l=.045)=>{trait(P,l);x.fillStyle=c;x.fill()},ch=(...q)=>{x.beginPath();x.moveTo(q[0],q[1]);for(let k=2;k<q.length;k+=4)x.quadraticCurveTo(q[k],q[k+1],q[k+2],q[k+3])};
  const deux=f=>{for(const k of[-1,1]){x.save();x.scale(k,1);f(k);x.restore()}};
  if(i==2)bon(X+h*.3*cos(o.rot||0),Y+h*.3*sin(o.rot||0),h*.94,{...o,c:CIEL,a:[['houppe','#6b3f2a']],bras:null});
  dans(()=>{
    if(i==4){for(let k=0;k<13;k++){const q=k/13*PI*2;rond(cos(q)*.27,-.8+sin(q)*.27,.1);trait(P,.09)}for(let k=0;k<13;k++){const q=k/13*PI*2;rond(cos(q)*.27,-.8+sin(q)*.27,.1,'#c9622b')}rond(0,-.8,.27,'#c9622b')}
    if(i==7){ch(.15,-.12,.62,-.1,.55,-.55,.5,-.98,.24,-1.12);trait(P,.17);trait('#8a5bb0',.095);x.beginPath();x.moveTo(.3,-1.2);x.quadraticCurveTo(.06,-1.24,.02,-1.02);x.quadraticCurveTo(.14,-1.06,.26,-1.02);x.closePath();F(R)}
    if(i==9)deux(()=>{ch(.05,-.95,.08,-1.25,.34,-1.36,.2,-1.18,.17,-.94);x.closePath();F('#8a6a55')});
    if(i==1)deux(()=>{ch(.1,-.93,.34,-.92,.34,-1.2,.24,-1.06,.05,-1);x.closePath();F(CREME)});
  });
  bon(X-(i==2?h*.24:0),Y,h,{...o,c:SC[i],a:i==2?[['houppe','#6b3f2a']]:i==6?[]:[],bras:i==3?null:i==6&&!o.vol?[[-.42,-.62],[.42,-.62]]:i==8&&!o.vol?[[-.3,-.42],[.4,-.55]]:i==10&&!o.vol?[null,[.36,-.62]]:o.bras});
  dans(()=>{
    if(i==0)deux(()=>{x.beginPath();x.arc(.25,-.84,.125,-2.6,2.7);trait(P,.15);trait('#a5714a',.09);x.beginPath();x.arc(.25,-.84,.035,0,5);trait('#a5714a',.05)});
    if(i==0)for(const[a,c]of[[-.1,-.98],[0,-1.03],[.1,-.98]]){rond(a,c,.075);trait(P,.045)}if(i==0)for(const[a,c]of[[-.1,-.98],[0,-1.03],[.1,-.98]])rond(a,c,.075,W0);
    if(i==1){x.beginPath();x.arc(0,-.7,.055,.1,PI-.1);trait(P,.06);trait('#e7b93f',.03)}
    if(i==3)deux(()=>{ligne(.2,-.45,.4,-.6);trait(P,.17);trait(CORAIL,.095);x.beginPath();x.moveTo(.46,-.76);x.arc(.46,-.76,.16,-1.15,-1.95+PI*2);x.closePath();F(R)});
    if(i==3)deux(()=>{ligne(.08,-.98,.1,-1.1);trait(P,.045);rond(.1,-1.13,.045,W0);trait(P,.03);rond(.1,-1.13,.018,P)});
    if(i==4)deux(()=>{rond(.15,-1,.065,SC[4]);trait(P,.045)});
    if(i==5){for(let k=0;k<5;k++){const a=(k-2)*.095,c=-.99-.035*(2-abs(k-2));for(let z=0;z<5;z++)rond(a+cos(z*1.257)*.04,c+sin(z*1.257)*.04,.032,k%2?W0:R);rond(a,c,.024,'#ffb347')}x.beginPath();x.ellipse(0,-1.2,.17,.05,0,0,7);trait(P,.07);trait('#ffe08a',.035)}
    if(i==6&&!o.vol){const q=sin(s*3)*.09;ligne(-.46,-1.14+q,.46,-1.14-q);trait(P,.07);trait('#e7b93f',.035);ligne(0,-1.02,0,-1.17);trait(P,.06);deux(k=>{const y=-1.14-q*k;ligne(.3,y+.3,.42,y,.54,y+.3);trait(P,.025);x.beginPath();x.arc(.42,y+.3,.13,0,PI);x.closePath();F('#e7b93f')})}
    if(i==8&&!o.vol){x.beginPath();x.arc(.36,-.55,.3,-1.25,1.25);trait(P,.085);trait('#a5714a',.045);ligne(.455,-.835,.455,-.265);trait(P,.02);ligne(.2,-.55,.86,-.55);trait(P,.045);x.beginPath();x.moveTo(.95,-.55);x.lineTo(.82,-.62);x.lineTo(.82,-.48);x.closePath();F(R,.03)}
    if(i==9){x.beginPath();x.moveTo(-.07,-.62);x.lineTo(0,-.46);x.lineTo(.07,-.62);x.closePath();F(W0,.035)}
    if(i==10&&!o.vol){place(.42,-.66,1.9,1,()=>{x.beginPath();x.moveTo(-.07,-.2);x.lineTo(.07,-.2);x.quadraticCurveTo(.2,0,.09,.16);x.lineTo(-.09,.16);x.quadraticCurveTo(-.2,0,-.07,-.2);x.closePath();F('#c9622b')});x.beginPath();x.moveTo(.6,-.6);x.quadraticCurveTo(.76,-.55,.74,0);trait(P,.13);trait('#4fa8e0',.085);x.beginPath();x.ellipse(.72,0,.17,.04,0,0,7);F('#4fa8e0',.03)}
    if(i==11){for(const[a,c,k,q]of[[0,-1.05,1,'#ff8f5a'],[.02,-1.215,-1,'#4fa8e0']]){x.save();x.translate(a,c+sin(s*9+k)*.012);x.scale(k,1);x.beginPath();x.moveTo(.14,0);x.lineTo(.29,-.09);x.lineTo(.29,.09);x.closePath();F(q);x.beginPath();x.ellipse(0,0,.19,.085,0,0,7);F(q);rond(-.09,-.02,.026,W0);rond(-.095,-.02,.013,P);x.restore()}}
  });
};

const GARS={h:38,c:LILAS,l:.9,a:[['houppe','#6b3f2a'],['moustache','#6b3f2a']]},FILLE={h:33,c:'#ffc2d2',l:.92,a:[['chignon','#c9582b']],cils:1};
const G={
taille:[3.6,(t,s,o)=>{
  const c=w/2-6,h=27,n=28,b=SOL-3*n-1,ch=t>.66,wob=e(t,.46,.66)*sin(t*62)*.06;
  x.beginPath();x.rect(c-42,b,11,SOL-b);trait(P,3);x.fillStyle=CREME;x.fill();for(let y=b+6,i=0;y<SOL;y+=6,i++){ligne(c-42,y,c-(i%2?38:35),y);trait(P,1.1)}
  ligne(c-42,b,c+30,b);trait(P,5.4);trait(R,2.8);
  x.beginPath();x.roundRect(c+28,b-4,41,17,4);trait(P,2.4);x.fillStyle=W0;x.fill();texte(o.txt||'1,85 m',c+48.5,b+5,11,R);
  [[W0,[['casquette',R]]],[MENTHE,[]],[LILAS,[['lunettes']]]].forEach(([k,a],i)=>{
    const d=.02+i*.13,v=e(t,d,d+.12);if(t<d)return;
    if(!ch){const L=wob*i*22;return bon(mix(-14,c,v)+L,mix(SOL,SOL-i*n,v)-arc(t,d,d+.12,14+i*8),h,{c:k,a,rot:wob*i*1.2,m:v<1?s*16:undefined,rouge:i==0?e(t,.34,.6)*.75:0,f:t>.5?['effort','peur','peur'][i]:i==2&&v==1?'effort':t>.3&&i==0?'effort':'content',bras:i==2&&t>.42?[[-.2,-1.12],[.2,-1.12]]:i<2&&t>.3?[[-.42,-.86],[.42,-.86]]:null})}
    const q=reb(lin(t,.66,.74+i*.03)),D=[-17,24,56][i],z=[-1.55,1.55,1.6][i],Y=mix(SOL-i*n,SOL-7,q);
    bon(c+D*e(t,.66,.8),Y,h,{c:k,a,rot:z*e(t,.66,.77),f:t>.77?'ko':'choc',bras:[[-.42,-.8],[.42,-.8]]});
    if(t>.79)etourdi(c+D+(i?1:-1)*h*.8,SOL-20,s+i);
  });
  if(t>.74)[-24,20,52].forEach(d=>nuage(c+d,SOL-3,5+lin(t,.74,.9)*4,.85*(1-lin(t,.8,.93))));
}],
salaire:[4.4,(t,s)=>{
  const c=w/2-4,h=62,out=e(t,.54,.62),go=lin(t,.8,1),X=c+go*go*(w/2+36),Y=SOL-(entre(t,.26,.5)?abs(sin(s*8))*6:0);
  const F=t<.18?'fier':t<.5?'choc':'triste',vol=9;
  const B=t<.18?[[-.4,-.36],[.44,-.82]]:t<.5?[[-.4+sin(s*17)*.08,-1.02],[.4+sin(s*15)*.08,-1.02]]:out<1?[[-.32,-.26],[.32,-.26]]:[[-.4,-.22],[.4,-.22]];
  bon(X,Y,h,{c:W0,f:F,g:entre(t,.18,.5)?[sin(s*5),-1.4]:t>.62&&t<.78?[1,-.8]:[0,.6],bras:B,m:go?s*13:undefined,larme:t>.7?s*.9:0,habit:(q,L)=>{q.fillStyle=R;q.beginPath();q.moveTo(-.03,-.6);q.lineTo(.03,-.6);q.lineTo(.05,-.32);q.lineTo(0,-.26);q.lineTo(-.05,-.32);q.closePath();tr(q,P,.03);q.fill()}});
  if(out>0)for(const k of[-1,1])place(X+k*h*.22,Y-h*.25,0,1,()=>{x.beginPath();x.moveTo(0,-4*out);x.lineTo(k*13*out,-2);x.lineTo(k*12*out,11*out);x.lineTo(0,6*out);x.closePath();trait(P,2.6);x.fillStyle=CREME;x.fill();ligne(k*3*out,1,k*9*out,4*out);trait(ROSE,1.2)});
  for(let i=0;i<vol;i++){const a=.17+i*.034,v=lin(t,a,a+.24);if(v>=1)continue;
    const d=(i-(vol-1)/2)/vol*2,X0=c+h*.46+(i%3-1)*3,Y0=SOL-h*.92-(i%3)*2;
    if(!v){if(t<.17+i*.034)billet(X0,Y0,-.5+i*.13,.95)}else billet(mix(X0,c+d*w*.52,v)+sin(s*7+i)*4,mix(Y0,-16,v*v*.4+v*.6),sin(s*6+i*2)*.3,1.12,abs(sin(s*18+i)))}
  const m=lin(t,.6,.84);if(m>0&&m<1){const a=c+h*.34+m*w*.26+sin(s*12)*5,b=SOL-22-m*62+sin(s*17)*4;for(const k of[-1,1]){x.beginPath();x.ellipse(a+k*3.4,b-3,4,2+abs(sin(s*40))*1.8,k*.6,0,7);trait(P,1.1);x.fillStyle=W0;x.fill()}rond(a,b,3,P)}
}],
tabac:[4.6,(t,s)=>{
  const c=w/2+10,h=62,cache=t>.38,vu_=entre(t,.24,.38),pan=reb(lin(t,.18,.27)),X=c;
  const V=(X1,k,o)=>bon(X1,SOL,k,o);
  V(c+48,46,{c:MENTHE,a:[['chignon','#8a5bb0']],f:t<.3?'effort':cache&&t<.8?'louche':t>.8?'enerve':'content',g:[-1,0],tx:t<.3?sin(s*20)*.03:0,bras:t<.3?[[-.05,-.72],null]:null});
  const fum=(a,b,n,k,al)=>{for(let i=0;i<n;i++){const v=(s*.55+i/n)%1;alpha(al*(1-v)*.95,()=>rond(a+sin(v*6+i*2)*5*k,b-v*46,(3+v*8)*k,i%2?'#e9e2e6':'#cfc4cb'))}};
  if(cache)fum(X-h*.36,SOL-h*.42,7,.7+e(t,.55,.8)*.7,1);
  if(cache)place(X-h*.4,SOL-h*.4,2.5,1,()=>cig(1));
  function cig(k=1){ligne(0,0,17,0);trait(P,7.4);trait(W0,4.6);ligne(0,0,4,0);trait('#e8a05a',4.6);if(k){ligne(16.5,0,18,0);trait(R,4.8);rond(18.6,0,2+sin(s*20)*.5,'#ff7a3c')}}
  const siff=cache&&t<.84;
  bon(X,SOL-(vu_?arc(t,.24,.31,9):0),h,{c:CREME,a:[['houppe','#6b3f2a']],dos:cache,f:t<.24?'fier':vu_?'choc':siff?'siffle':'gene',g:vu_?[-1,-1]:siff?[1,-1.3]:[-.5,0],bras:t<.24?[null,[.34,-.72]]:cache?[[-.34,-.38],[-.2,-.36,1]]:[[-.4,-.7],[.4,-.7]],ty:siff?abs(sin(s*5))*-.012:0});
  if(!cache){const a=X+h*.1,b=SOL-h*.71;fum(a+19,b-2,8,1,1);place(a,b,.1,1,cig)}
  if(pan>0)place(c-50,mix(-40,31,pan),sin(t*26)*.05*(1-lin(t,.3,.6)),1,()=>{ligne(0,-60,0,-19);trait(P,2.4);rond(0,0,20,W0);trait(P,3);x.beginPath();x.arc(0,0,16.5,0,7);trait(R,5);place(-9,1,0,1,()=>cig(0));ligne(-11.5,-11.5,11.5,11.5);trait(R,4.6)});
  if(siff)for(let i=0;i<3;i++){const v=(s*.7+i/3)%1;alpha(1-v,()=>note(X+h*.2+v*17,SOL-h*.78-v*24,1))}
  if(t>.7)for(let i=0;i<2;i++){const v=(s*1.2+i/2)%1;alpha(1-v,()=>goutte(X+(i?-1:1)*h*.27,SOL-h*.9+v*14,2.2))}
}],
sport:[3.8,(t,s)=>{
  const c=w/2-10,h=58,des=e(t,.06,.17),bas=e(t,.24,.33),haut=e(t,.36,.54),fl=reb(lin(t,.6,.67)),dur=entre(t,.36,.6),rouge=e(t,.24,.55)*.8*(1-e(t,.75,.95));
  x.beginPath();x.roundRect(c-37,SOL-3,82,6,3);trait(P,2.4);x.fillStyle=LILAS;x.fill();
  const r=des*(1.3+.2*bas-.14*haut)+(t>.6?.2*fl:0)+(dur?sin(t*190)*.02:0),X=c-h*.44*des,Y=SOL-des*17*(1-fl*.32);
  if(des>.6&&t<.6){const a=X+sin(r)*h*.56,b=Y-cos(r)*h*.56+6;ligne(a,b,a+(dur?sin(s*50)*.8:0),SOL-3);trait(P,h*.17);trait(W0,h*.095)}
  bon(X,Y,h,{c:W0,rot:Math.min(r,1.57),a:[['bandeau',R]],rouge,sx:1-.2*fl,f:t<.08?'fier':fl?'ko':dur||bas?'effort':'content'});
  if(bas&&t<.62)for(let i=0;i<4;i++){const v=(s*1.5+i/4)%1;alpha(1-v,()=>goutte(X+h*(.75+.1*i)+v*9*(i%2?1:-1),Y-20-v*16,2))}
  if(t>.62){nuage(c+4,SOL-4,6+8*lin(t,.62,.8),.9*(1-lin(t,.66,.84)));etourdi(X+h*.83,SOL-34,s)}
  bon(c+59,SOL,44,{c:MENTHE,a:[['casquette','#7a2748']],f:t<.36?'content':t<.6?'louche':t<.72?'choc':'ferme',g:[-1,.6],bras:t<.22?[null,[.3,-.95]]:t>.72?[[-.06,-.72],null]:null,tx:t>.76?sin(s*7)*.05:0});
}],
course:[4,(t,s)=>{
  const c=w/2+26,h=52,v=mix(9,30,e(t,.05,.5)),tombe=t>.56,f=lin(t,.56,.7),q=reb(lin(t,.7,.78));
  x.beginPath();x.roundRect(c-38,SOL-7,76,9,4.5);trait(P,3);x.fillStyle='#7a2748';x.fill();for(let i=0;i<7;i++){const a=(i*11+76-(s*v*5)%77+77)%77;ligne(c-37+a*.97,SOL-7,c-39+a*.97,SOL-3);trait(ROSE,1.6)}
  ligne(c+34,SOL-6,c+40,SOL-52);trait(P,7);trait(W0,3.6);ligne(c+27,SOL-48,c+41,SOL-52);trait(P,6);trait(R,3);
  x.beginPath();x.roundRect(c+33,SOL-68,17,14,3);trait(P,2.6);x.fillStyle=MENTHE;x.fill();for(let i=0;i<3;i++){ligne(c+37+i*4.5,SOL-57,c+37+i*4.5,SOL-60-(t>.12+i*.15?5:0));trait(P,2.2)}
  const X=tombe?mix(c-14,c-w/2+64,f):c+mix(4,-14,e(t,.3,.56)),Y=tombe?mix(SOL-8,SOL-8,f)-4*26*f*(1-f)+q*0:SOL-8-abs(sin(s*v*.5))*2.5;
  bon(X,Y,h,{c:CIEL,a:[['bandeau',R]],m:tombe?undefined:s*v,rot:tombe?-1.55-PI*2*(1-f)*0-(1-f)*-1.4:.1+e(t,.3,.5)*.12,rouge:e(t,.2,.5)*.7*(1-e(t,.8,1)),f:t<.2?'fier':t<.4?'effort':!tombe?'peur':f<1?'choc':'ko',bras:tombe?[[-.42,-.9],[.42,-.9]]:[[-.3+sin(s*v)*.14,-.42],[.3+sin(s*v)*.14,-.42]]});
  if(t>.24&&!tombe)for(let i=0;i<3;i++){const z=(s*2+i/3)%1;alpha(1-z,()=>goutte(X-10-z*18,SOL-52-i*6+z*8,2))}
  if(f>0&&f<1)for(let i=0;i<3;i++){ligne(X+22,Y-10-i*11,X+40,Y-10-i*11);trait(W0,2.4)}
  if(f==1){nuage(X-18,SOL-5,8,.9*(1-lin(t,.72,.86)));etourdi(X-h*.6,SOL-27,s)}
}],
calvitie:[3.8,(t,s)=>{
  const c=w/2,h=50,H='#6b3f2a',k=.46,on=t>=k,X=t<k?mix(c-48,c-22,e(t,.24,k)):mix(c-22,c-6,e(t,.68,.82)),Y=SOL-arc(t,k-.1,k+.1,20)-(on&&t>.56&&t<.68?abs(sin(s*11))*5:0);
  const l=entre(t,.03,.62)?Math.min(lin(t,.03,.1),1-lin(t,.54,.62)):0;if(l){x.beginPath();x.moveTo(c-31,-5);x.lineTo(c-13,-5);x.lineTo(c+4,SOL);x.lineTo(c-48,SOL);x.closePath();x.fillStyle=`rgba(255,255,255,${.5*l})`;x.fill()}
  [[30,ROSE,'#e2b77c'],[60,MENTHE,'#c9582b']].forEach(([d,q,hh],i)=>bon(c+d,SOL,h,{c:q,a:[['perruque',hh]],f:t<.24?'fier':on&&t<.7?'choc':t>.84?'louche':'fier',g:[-1,0]}));
  bon(X,Y,h,{c:W0,reflet:!on,a:on?[['perruque',H]]:[],f:t<.18?'triste':t<k?'choc':t<.7?'rire':'fier',g:t<k?[.3,-1.5]:[0,0],m:entre(t,.24,k-.1)||entre(t,.68,.82)?s*17:undefined,larme:t<.18?s:0,bras:entre(t,.2,.54)?[[-.28,-1.12],[.28,-1.12]]:entre(t,.54,.68)?[[-.44,-.98],[.44,-.98]]:entre(t,.84,.94)?[null,[.2,-.98]]:null});
  if(!on){const v=lin(t,.04,k);place(mix(c-22,c-22,v)+sin(v*10)*13*(1-v),mix(-16,SOL-20-h*.8,v),sin(v*10)*.5*(1-v),h,()=>po(x,0,0,.215,'perruque',H))}
  if(entre(t,k,.66))for(let i=0;i<6;i++){const q=i/6*PI*2,v=lin(t,k,.64);alpha(1-v,()=>etoile(X+cos(q)*(18+v*18),Y-h*.8+sin(q)*(15+v*14),2.8,i%2?W0:ROSE))}
}],
enfants:[3.9,(t,s)=>{
  const c=w/2,h=64,pop=a=>{const v=lin(t,a,a+.08);return v<=0?0:v>=1?1:1.25*sin(v*2.2)/1.01},A=pop(.24),B=pop(.4),C=pop(.55),D=t>.62;
  const saut=i=>abs(sin(s*7+i*1.3))*5;
  if(C)bon(c,SOL-h*.95-16*C+16-saut(2)*.3,25,{c:ROSE,f:'rire',a:[['noeud',R]],bras:[[-.42,-1],[.42,-1]]});
  if(A)bon(c-34*A,SOL-(A==1?saut(0):0),35,{c:MENTHE,f:'rire',a:[['casquette','#8a5bb0']],rot:-.1,bras:[[-.42,-1],null]});
  if(B)bon(c+34*B,SOL-(B==1?saut(1):0),31,{c:CIEL,f:'rire',a:[['houppe','#c9582b']],rot:.1,bras:[null,[.42,-1]]});
  if(B==1){const a=c+34+13,b=SOL-31-saut(1);x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+5+sin(s*3)*3,b-13,a+5+sin(s*3)*4,b-23);trait(P,1.2);x.beginPath();x.ellipse(a+5+sin(s*3)*4,b-32,7.5,9.5,0,0,7);trait(P,2);x.fillStyle=R;x.fill();ligne(a+2+sin(s*3)*4,b-36,a+3+sin(s*3)*4,b-34);trait(W0,1.6)}
  bon(c,SOL,h,{c:W0,l:1.05,f:t<.1?'siffle':D?'triste':t>.24?'peur':'gene',sans:0,g:t<.24?[sin(s*5),0]:entre(t,.24,.4)?[-1.4,.4]:entre(t,.4,.55)?[1.4,.4]:[0,-1.6],bras:D?[[-.09,-.8],[.09,-.8]]:t>.1?[[-.48,-.4],[.48,-.4]]:null,tx:D?sin(s*24)*.012:0});
  if(t>.12&&t<.62)for(const k of[-1,1]){const v=(s*1.3+(k>0?.5:0))%1;alpha(1-v,()=>goutte(c+k*h*.29,SOL-h*.92+v*14,2.2))}
}],
astro:[5,(t,s,o)=>{
  const c=w/2,z=(o.signe??4)%12,x0=c-53,x1=c-3,x2=c+51,sx=c-28,h=43,X=t<.8?mix(-44,sx,e(t,.16,.34)):mix(sx,w+60,e(t,.82,1)),Y=19+sin(s*4)*1.4-e(t,.82,1)*16,on=entre(t,.36,.8),q=on?Math.min(lin(t,.36,.41),1-lin(t,.74,.8)):0;
  const nom=(a,i,ok,al)=>alpha(al,()=>{const m=SG[i].toUpperCase();let f=8.6;x.font=`900 ${f}px Gabarito,system-ui,sans-serif`;let l=x.measureText(m).width;if(l>40){f*=40/l;l=40}const y=SOL-66-(ok&&t>.84?abs(sin(s*8))*3:0);x.beginPath();x.roundRect(a-l/2-4,y-6.5,l+8,13,5);trait(P,2.2);x.fillStyle=ok?R:W0;x.fill();texte(m,a,y+.7,f,ok?W0:P)});
  if(q){x.beginPath();x.moveTo(X-14,Y+5);x.lineTo(X+14,Y+5);x.lineTo(X+50,SOL+2);x.lineTo(X-50,SOL+2);x.closePath();x.fillStyle=`rgba(255,255,255,${.6*q})`;x.fill()}
  [[x0,(z+3)%12,.42],[x1,(z+7)%12,.54]].forEach(([a,i,d],k)=>{const v=e(t,d,d+.18);if(v>=1)return;signe(i,mix(a,X,v),mix(SOL,Y+16,v),mix(h,8,v),{rot:v*(k?5:-5),vol:v>0,f:v>0?'choc':t>.2?'peur':'content',g:[0,t>.2?-1.4:0],bras:v>0?[[-.45,-.9],[.45,-.9]]:null},s);nom(a,i,0,1-lin(t,.34,.4))});
  const l=on?e(t,.4,.48)*(1-e(t,.74,.8)):0;signe(z,x2-([8,10].includes(z)?10:z==7?4:0)-6*l+(l?sin(s*40)*.8:0),SOL,h,{rot:-.2*l,f:l>.1?'effort':t>.82?'rire':t>.2?'peur':'content',g:[-1,-1],bras:t>.82?[[-.42,-1],[.42,-1]]:null},s);nom(x2,z,1,1);
  place(X,Y,sin(s*3)*.04,.85,()=>{x.beginPath();x.ellipse(0,-5,15,14,0,PI,0);trait(P,2.8);x.fillStyle=CIEL;x.fill();x.beginPath();x.ellipse(0,0,32,8.5,0,0,7);trait(P,2.8);x.fillStyle=R;x.fill();[-20,0,20].forEach((d,i)=>rond(d,1.5,2.6,(Math.floor(s*8)+i)%3?ROSE:W0))});
}],
diplome:[4.2,(t,s)=>{
  const c=w/2,h=50,mis=t>.42,out=e(t,.52,.7),X=mix(c-52,c-12,out),pl=lin(t,.12,.32),up=e(t,.33,.42),gl=e(t,.82,.88);
  [[26,ROSE,[['toque',P],['lunettes']]],[60,LILAS,[['toque',P],['moustache','#6b3f2a']]]].forEach(([d,k,a],i)=>{const l=t>.72+i*.07;bon(c+d,SOL,h,{c:k,a,f:l?'louche':'fier',g:[l?-1.4:0,0],tx:l?-.02:0,bras:[null,[.3,-.42]]});place(c+d+h*.31,SOL-h*.42,.5,1,()=>{ligne(-6,0,6,0);trait(P,7);trait(W0,4.4);ligne(0,-2.4,0,2.4);trait(R,2.4)})});
  bon(X,SOL,h,{c:W0,a:mis?[]:[],f:t<.12?'triste':t<.42?'fier':t<.7?'siffle':gl?'gene':'gene',g:t<.12?[1.4,0]:t<.42?[0,1]:t>.72?[1.2,0]:[-1,-1],m:out>0&&out<1?s*13:undefined,bras:mis?(t<.5?[[-.32,-1],[.32,-1]]:gl?[null,[.34,-1]]:null):t>.1?[[-.12,mix(-.42,-1.08,up)],[.2,mix(-.42,-1.08,up)]]:null});
  if(mis)place(X+gl*2,SOL-h*.8+gl*5,-.12+sin(s*9)*.03-gl*.22,h,()=>po(x,0,0,.215,'papier',W0));
  else if(t>.1){const a=X+3,b=SOL-h*mix(.44,1.12,up);if(pl<1)place(a,b,sin(pl*22)*.3,1,()=>{const u=13*(1-pl*.25),v=16*(1-pl*.72);x.beginPath();x.rect(-u,-v,u*2,v*2);trait(P,2.4);x.fillStyle=W0;x.fill();for(let i=-2;i<3;i++){ligne(-u*.7,i*v*.32,u*(i%2?.4:.7),i*v*.32);trait('#b9aab2',1.2)}});else place(a,b+h*.17,-.12,h,()=>po(x,0,0,.215,'papier',W0))}
}],
yeux:[4.8,(t,s,o)=>{
  const V='#4f9a62',M='#8a5a34',B='#3f8fd0',bon_=o.iris??V,mau=[M,B,V].filter(q=>q!=bon_),n=4,X=i=>w*(.13+.246*i),arrets=[[.08,.2,0],[.3,.42,1],[.52,.78,2]];
  let L=mix(-34,X(0),e(t,0,.08));for(const[a,b,i]of arrets){if(t>=a)L=X(i);if(t>=b)L=mix(X(i),i<2?X(i+1):w+44,e(t,b,i<2?b+.1:.96))}
  const ir=[mau[0],mau[1],bon_,M],cs=[W0,MENTHE,LILAS,ROSE],ac=[['houppe','#c9582b'],['chignon','#7a2748'],['boucles','#6b3f2a'],['casquette',R]];
  for(let i=0;i<n;i++){const fait=t>[.2,.42,.78,2][i],ici=abs(L-X(i))<14;bon(X(i)+(i==3&&t>.44?e(t,.44,.7)*18:0),SOL,46,{c:cs[i],a:[ac[i],...(fait&&i<2?[['soleil']]:[])],f:fait?(i==2?'rire':'triste'):i==3?'peur':'content',g:[L>X(i)?1:-1,-.4],bras:i==2&&fait?[[-.42,-1],[.42,-1]]:null,m:i==3&&entre(t,.44,.7)?s*12:undefined})}
  const j=[0,1,2,3].reduce((a,i)=>abs(L-X(i))<abs(L-X(a))?i:a,0),Y=48,non=entre(t,.13,.2)||entre(t,.35,.42),oui=entre(t,.58,.78),l=L+(non?sin(s*42)*2.4:0),r=29;
  ligne(l+20,Y+21,l+33,Y+38);trait(P,10);trait(R,5.6);
  x.save();rond(l,Y,r,'#ffd9cf');x.clip();const d=(X(j)-L)*1.7;rond(l+d,Y+4,27,cs[j]);trait(P,3);fa(x,l+d,Y+6,150,oui?'content':'gros',[0,0]);
  for(const k of[-1,1]){const a=l+d+k*12.5,b=Y+1;rond(a,b,9.6,W0);trait(P,2.4);rond(a+(non?0:sin(s*3)*1.2),b,6.4,ir[j]);rond(a+(non?0:sin(s*3)*1.2),b,3,P);rond(a+2,b-2.4,1.6,W0);if(oui)for(let q=0;q<2;q++){const v=(s*1.4+q*.5+(k>0?.25:0))%1;alpha(1-v,()=>etoile(a+(q?8:-8),b-6-v*6,2.6))}}
  x.restore();x.beginPath();x.arc(l,Y,r,0,7);trait(P,6.4);trait(CREME,2.6);x.beginPath();x.arc(l,Y,r-6,-2.7,-1.9);trait(W0,2.6);
  if(non){ligne(l+19,Y-31,l+31,Y-19);trait(P,6.6);trait(R,3.6);ligne(l+31,Y-31,l+19,Y-19);trait(P,6.6);trait(R,3.6)}
  if(oui)coeur(l+25,Y-26,7.5+sin(s*9));
}],
cheveux:[3.8,(t,s,o)=>{
  const c=w/2,h=48,H=o.teinte||'#c9582b',B=c+20,HH=34,pl=lin(t,.18,.34),ded=entre(t,.34,.52),so=e(t,.52,.62),k=ded?sin(s*60)*1.3:0,Q=BB=>{x.save();x.beginPath();x.rect(-9,-90,w+20,90+SOL-HH+3);x.clip();BB();x.restore()};
  x.beginPath();x.ellipse(B+k,SOL-HH,25,5,0,0,7);trait(P,3.4);x.fillStyle=H;x.fill();
  if(t<.18)bon(c-44,SOL,h,{c:W0,f:t<.07?'content':'fier',g:[1,0],sy:1-.14*sin(lin(t,.08,.18)*PI),bras:t>.06?[[-.12,-1.12],[.18,-1.12]]:null});
  else if(pl<1)Q(()=>bon(mix(c-44,B,pl),mix(SOL,SOL-24,pl)-150*pl*(1-pl)-h*.85*sin(pl*PI/2)*pl+h*pl*pl*.9,h,{c:W0,f:'rire',rot:PI*e(t,.2,.32),bras:[[-.12,-1.12],[.18,-1.12]]}));
  else if(so>0)Q(()=>bon(B,SOL-24+(1-so)*34-arc(t,.52,.7,15),h,{c:W0,a:[['perruque',H]],f:t<.62?'ferme':t<.7?'choc':'amour',bras:t>.7?[[-.44,-1],[.44,-1]]:null,tx:t>.72?.03*sin(s*8):0}));
  x.beginPath();x.moveTo(B-25+k,SOL-HH);x.quadraticCurveTo(B+k,SOL-HH+9,B+25+k,SOL-HH);x.lineTo(B+19,SOL);x.lineTo(B-19,SOL);x.closePath();trait(P,3.6);x.fillStyle=CREME;x.fill();
  x.fillStyle=H;x.beginPath();x.moveTo(B-17+k,SOL-HH+3);x.quadraticCurveTo(B-8+k,SOL-HH+7,B-2+k,SOL-HH+4.6);x.lineTo(B-4+k,SOL-15);x.quadraticCurveTo(B-7,SOL-9,B-10+k,SOL-16);x.lineTo(B-11+k,SOL-21);x.quadraticCurveTo(B-13,SOL-17,B-15+k,SOL-22);x.closePath();x.fill();
  if(ded)for(let i=0;i<3;i++){const v=(s*2.2+i/3)%1;alpha(1-v,()=>{rond(B-10+i*10,SOL-HH-3-v*9,3.4*(1-v*.4),H);trait(P,1.2)})}
  const g=(a,m)=>{const v=lin(t,a,a+.16);if(v>0&&v<1)for(let i=0;i<m;i++){const d=(i/(m-1)-.5)*2;rond(B+d*(38+i*5%17)*v,SOL-HH-4*(16+i*7%19)*v*(1-v)+v*v*30,2.4+i%3-v*1.4,H);trait(P,1.2)}};g(.33,11);g(.53,11);
  bon(c+63,SOL,40,{c:MENTHE,a:[['noeud','#7a2748']],f:t<.34?'content':ded?'peur':t>.68?'rire':'choc',g:[-1,0],bras:t>.7?[[-.2,-.85+sin(s*18)*.08],[.2,-.85-sin(s*18)*.08]]:null});
}],
/* ---- Et toi, tu passes ? ---- */
recale:[4.8,(t,s,o)=>{ // le jury, la trappe
  const c=w/2-26,h=54,tr=e(t,.58,.62),ch=lin(t,.62,.76),oh=entre(t,.44,.62);
  const pan=(X,Y,m,k)=>place(X,Y,0,1,()=>{ligne(0,0,0,14);trait(P,3.4);rond(0,-7,12,m?'#2f9e6e':R);trait(P,2.4);texte(m?'OUI':'NON',0,-6.4,9,W0)});
  [[c+58,FILLE,.3],[c+88,GARS,.4]].forEach(([X,q,a],i)=>{const v=e(t,a,a+.05);bon(X,SOL,q.h*1.12,{...q,f:v<1?'louche':t>.64?'rire':'fier',g:[-1.2,0],bras:v>0?[[-.36,-.6-.45*v],null]:null});if(v>0)pan(X-q.h*.42,SOL-q.h*1.12*(.62+.45*v)-8,o.score&&i==0&&o.score>=.5,1)});
  const g=20*tr;x.beginPath();x.rect(c-21,SOL-1,42,8);x.fillStyle=P;if(tr)x.fill();ligne(c-23,SOL,c-23+(tr?3:22),SOL+g*.5);trait(P,4);ligne(c+23,SOL,c+23-(tr?3:22),SOL+g*.5);trait(P,4);
  x.save();x.beginPath();x.rect(-20,-60,w+40,60+SOL+1);x.clip();bon(c,SOL+ch*ch*120,h,{c:CIEL,a:[['houppe','#6b3f2a']],f:t<.3?'fier':t<.44?'gene':oh?'choc':'peur',g:t<.58?[1.1,0]:[0,1.2],bras:ch>0?[[-.24,-1.15],[.24,-1.15]]:t<.28?[[-.4,-.36],[.4,-.36]]:oh?[[-.42,-.78],[.42,-.78]]:null});x.restore();
  if(ch>.8)nuage(c,SOL-4,7,.9*(1-lin(t,.76,.92)));
}],
miroir:[5,(t,s)=>{ // coup de foudre avec soi-même
  const c=w/2,h=58,so=e(t,.1,.2),am=t>.4,go=lin(t,.8,1),X=c-24+go*go*(w*.5+50),A={c:CIEL,a:[['houppe','#6b3f2a']]};
  bon(X,SOL,h,{...A,f:t<.12?'neutre':t<.3?'choc':am?'amour':'content',g:[1,0],m:go?s*13:undefined,bras:so?[null,[.4,-.55]]:null,tx:am&&!go?.03*sin(s*5):0});
  if(so)place(X+h*.72,SOL-h*.62,go?sin(s*13)*.05:0,so,()=>{ligne(0,24,0,38);trait(P,8);trait('#c9582b',4.4);x.beginPath();x.ellipse(0,0,20,26,0,0,7);trait(P,8);trait('#ffd36b',4);x.fillStyle='#dff1fb';x.fill();x.save();x.clip();place(0,46,0,1,()=>bon(0,0,52,{...A,f:am?'amour':'content',g:[-1,0],tx:am?-.03*sin(s*5):0}));ligne(-12,-10,-4,-19);trait(W0,2.6);x.restore()});
  if(am)for(let i=0;i<5;i++){const v=(s*.6+i/5)%1;alpha(1-v,()=>coeur(X+h*.38+sin(v*6+i*2)*12,SOL-h*.9-v*34,4+i%3))}
}],
/* ---- Scènes rares ---- */
rare_lettre:[8.4,(t,s,o)=>{
  const [A,B]=o.elle?[GARS,FILLE]:[FILLE,GARS],xa=w*.24,xb=w*.68,hk=1.42,don=e(t,.3,.36),tam=entre(t,.62,.68),mort=e(t,.76,.81);
  bon(xb+mort*24,SOL-mort*11,B.h*hk,{...B,rot:-mort*1.5,f:mort?'ko':t<.3?'fier':'content',g:[-1,0],bras:don<1||t<.4?[[-.4-.12*don,-.5],null]:null});
  bon(xa,SOL,A.h*hk,{...A,f:t<.34?'neutre':t<.62?'louche':t<.76?'fier':'rire',g:[1,0],bras:t>.36?[null,[tam?.42:.34,tam?-.4+.12*sin(s*30):-.62]]:null});
  const ex=mix(xb-B.h*hk*.5,xa+A.h*hk*.56,don),ey=SOL-B.h*hk*.48;if(t>.12&&t<.9)place(ex,ey,-.06,1,()=>{x.beginPath();x.rect(-13,-9,26,18);trait(P,2.6);x.fillStyle=W0;x.fill();ligne(-13,-9,0,2,13,-9);trait(P,1.8);if(t>.66){place(0,2,-.25,1,()=>{x.beginPath();x.rect(-12,-5,24,10);trait(R,1.8);texte('REFUSÉ',0,.6,5.6,R)})}});
  if(mort==1)etourdi(xb+24-B.h*hk*.8,SOL-32,s);
  dire(o.elle?'Toujours là, Charline ?':'Toujours là, Bob ?',xa,SOL-A.h*hk*1.16,t,.02,.15);dire('Non. Je présente ma démission.',xb,SOL-B.h*hk*1.16,t,.16,.38);dire(o.elle?"T'étais même pas retenue.":"T'étais même pas retenu.",xa,SOL-A.h*hk*1.16,t,.42,.62);
}],
rare_valise:[8.4,(t,s,o)=>{
  const [A,B]=o.elle?[GARS,FILLE]:[FILLE,GARS],xa=w*.2,hk=1.36,ar=e(t,.02,.14),fu=lin(t,.7,.8),xb=mix(w*.5,w*.62,ar)+fu*w*.62,ou=t>.76;
  bon(xa,SOL,A.h*hk,{...A,f:t<.44?'louche':t<.7?'fier':'rire',g:[1,0]});
  bon(xb,SOL,B.h*hk,{...B,f:t<.4?'siffle':t<.7?'gene':'peur',g:t<.7?[-1,-.6]:[1,0],m:(ar>0&&ar<1)||fu>0&&fu<1?s*(fu?22:9):undefined,rot:fu?.14:0,bras:[null,[.36,-.34]]});
  const vx=ou?w*.8:xb+B.h*hk*.4;place(vx,SOL,ou?.2:fu?sin(s*18)*.1:0,1,()=>{x.beginPath();x.arc(0,-19,5,PI,0);trait(P,3);x.beginPath();x.roundRect(-14,-19,28,19,4);trait(P,3);x.fillStyle=R;x.fill();if(ou){ligne(-14,-19,-22,-38);trait(P,7);trait(R,4)}});
  if(ou)[[-26,CIEL,0],[-8,ROSE,1],[12,MENTHE,2],[-40,'#ffd36b',3]].forEach(([d,q,i])=>{const v=lin(t,.76,.86+i*.01);place(vx+d*v,SOL-5-60*v*(1-v)*1.6,v*(i+2)*2,1,()=>{if(i==3){bon(0,6,14,{c:'#c9935f',f:'content',a:[['boucles','#c9935f']]})}else{x.beginPath();x.rect(-6,-5,12,10);trait(P,2);x.fillStyle=q;x.fill()}})});
  dire(o.elle?'Toujours là, Charline ?':'Toujours là, Bob ?',xa,SOL-A.h*hk*1.16,t,.12,.24);dire('Je préfère partir avant la prochaine question.',Math.min(xb,w-46),SOL-B.h*hk*1.16,t,.26,.48);dire("Pour une fois que tu anticipes quelque chose.",xa,SOL-A.h*hk*1.16,t,.5,.7);
}],
rare_mur:[9,(t,s,o)=>{
  const [A,B]=o.elle?[GARS,FILLE]:[FILLE,GARS],z=mix(1.3,1.62,e(t,.62,.74)),xa=w*.3,xb=w*.7,ri=t>.8,j=ri?abs(sin(s*16))*2.5:0;
  bon(xa,SOL-j,A.h*z,{...A,f:ri?'rire':t<.3?'neutre':'louche',g:t<.26?[1,0]:[0,.4],bras:t>.58&&t<.8?[null,[.1,-.62]]:null});
  bon(xb,SOL-(ri?abs(sin(s*16+1))*2.5:0),B.h*z,{...B,f:ri?'rire':t<.3?'neutre':'louche',g:t<.26?[-1,0]:[0,.4],bras:t>.28&&t<.55?[[-.42,-.72],null]:null});
  dire(o.elle?'Toujours là, Charline ?':'Toujours là, Bob ?',xa,SOL-A.h*z*1.16,t,.03,.16);dire("Oui. Mais t'as vu ses critères ?",xb,SOL-B.h*z*1.16,t,.18,.42);dire("Attends qu'on lui demande si ça marche dans les deux sens.",xa,SOL-A.h*z*1.16,t,.46,.78);
}],
/* ---- Les fins ---- */
fin_foule:[4.2,(t,s)=>{
  const n=Math.max(7,Math.floor(w/21)),sq=e(t,.7,.78)*(1-e(t,.86,.94));
  for(let r=0;r<3;r++)for(let i=0;i<n;i++){const q=((i*7+r*5)%n)/n,a=.02+q*.46,v=lin(t,a,a+.12);if(!v)continue;const X=(i+.5+(r%2)*.4-.1)*w/n;if(r==2&&abs(X-w/2)<14)continue;bon(X+(X>w/2?1:-1)*sq*5,SOL-46+r*23-(1-reb(v))*100+abs(sin(s*5+i*2+r))*-2.4,40,{...BON.profil(i*3+r*5),l:1,f:sq>.3?'choc':(i+r)%3?'rire':'content',sx:1-sq*.14,bras:(i+r)%4==0?[[-.4,-1],[.4,-1]]:null})}
  const v=lin(t,.6,.7);if(v)bon(w/2,SOL+3-(1-reb(v))*120,48,{c:R,f:t>.78?'amour':'rire',bras:[[-.44,-1],[.44,-1]],sx:t>.7?1+.12*sin(s*20)*(1-lin(t,.7,.86)):1});
  if(t>.74)for(let i=0;i<5;i++){const q=(s*.6+i/5)%1;alpha(1-q,()=>coeur(w*(.12+.19*i),50-q*46,5))}
}],
fin_trio:[4.6,(t,s)=>{
  const c=w/2,h=56,a=e(t,.03,.28),p=t>.5?reb(lin(t,.5,.58)):0,d=mix(64,16,a)+p*22,v=e(t,.28,.36)*(1-lin(t,.5,.53));
  coeur(c,17-sin(s*6)*1.5,11*v);if(p)for(const k of[-1,1]){const q=lin(t,.51,.72);alpha(1-q,()=>coeur(c+k*(8+q*26),18+q*q*50,6,ROSE))}
  const o=k=>({m:a>0&&a<1?s*12:undefined,rot:p?k*.1:-k*.05*a,f:p?(t<.64?'choc':'enerve'):a==1?'amour':'content',g:[p?-k*1.4:-k,0]});
  bon(c-d,SOL,h,{c:W0,a:[['houppe','#6b3f2a']],...o(-1)});bon(c+d,SOL,h,{c:ROSE,a:[['chignon','#7a2748']],...o(1)});
  if(p)bon(c,SOL+64*(1-p)-(t>.6?abs(sin(s*6))*3.5:0),h*1.03,{c:MENTHE,a:[['bonnet',R]],f:'rire',bras:t>.58?[[-.62,-.62],[.62,-.62]]:null});
}],
fin_survivants:[4,(t,s)=>{
  const c=w/2,q=e(t,.3,.52);[-2,2,-1,1,0].forEach((k,i)=>{const X=mix(c+k*w*.2,c+k*17,q),tb=t>.12?sin(s*44+k*2)*(.5+q*.7):0;bon(X+tb,SOL,k?46:50,{c:[LILAS,MENTHE,ROSE,CIEL,W0][i],a:[[['casquette',R]],[['chignon','#c9582b']],[['lunettes']],[['boucles','#6b3f2a']],[]][i],m:q>0&&q<1?s*14+i:undefined,f:t<.12?'neutre':t<.3?(i%2?'choc':'gene'):'peur',g:t<.3?[sin(s*7+k)>0?1.3:-1.3,0]:[0,0],rot:-k*.05*q,bras:q>.9?(k==0?[[-.1,-.68],[.1,-.68]]:k==-1?[null,[.4,-.55]]:k==1?[[-.4,-.55],null]:null):null})});
  if(q>.6)for(let i=0;i<4;i++){const v=(s*1.1+i/4)%1;alpha(1-v,()=>goutte(c+(i-1.5)*24,SOL-52+v*13,2.2))}
}],
fin_recul:[5.4,(t,s)=>{
  const c=w/2+14,h=60,dr=e(t,.04,.32),lent=lin(t,.56,.8),vite=lin(t,.86,.98),X=c+lent*w*.17+vite*vite*(w*.5+34);
  const lx=c-50,L=dr*100;
  x.beginPath();x.moveTo(lx-13,14);x.lineTo(lx-13,Math.min(SOL-3,14+L));if(L>80)x.quadraticCurveTo(lx-13,SOL,lx-6,SOL);x.lineTo(lx+13+(L>80?(L-80)*1.5:0),Math.min(SOL,14+L));if(L>80)x.lineTo(lx+13+(L-80)*1.5,SOL-3);x.lineTo(lx+13,Math.min(SOL-4,14+L));x.lineTo(lx+13,14);x.closePath();trait(P,2.6);x.fillStyle=W0;x.fill();
  for(let i=0;i<9;i++){const y=22+i*8;if(y<10+L&&y<SOL-6){coeur(lx-8,y-.6,1.7,R);ligne(lx-4,y,lx+(i%3?8:4),y);trait('#c9aab3',1.8)}}
  x.beginPath();x.roundRect(lx-17,8,34,8,4);trait(P,2.6);x.fillStyle=R;x.fill();
  if(vite>0)for(let i=0;i<3;i++)alpha(1-vite,()=>{ligne(X-34-i*4,SOL-14-i*15,X-56-i*6,SOL-14-i*15);trait(W0,2.6)});
  bon(X,SOL,h,{c:CREME,a:[['bonnet','#8a5bb0']],f:t<.12?'content':t<.36?'lit':t<.56?'choc':'gene',g:t<.12?[0,0]:t<.36?[-1.4,mix(-1.4,1.6,(t-.12)*7%1)]:t<.56?[-1.2,1]:lent<1?[-1.3,0]:[1.4,0],m:lent>0&&lent<1?s*7:vite?s*24:undefined,rot:vite?.18:0,bras:entre(t,.36,.56)?[[-.3,-.94],[.3,-.94]]:t>=.56&&!vite?[[-.42,-.72],[.42,-.72]]:vite?[[-.36,-.8],[.36,-.8]]:null,ty:entre(t,.36,.42)?-.03:0});
  if(t>.4)for(let i=0;i<2;i++){const v=(s*1.2+i/2)%1;alpha((1-v)*(vite?0:1),()=>goutte(X+(i?-1:1)*h*.28,SOL-h*.92+v*14,2.2))}
}],
fin_valise:[7.4,(t,s)=>{
  const c=w/2,h=58,pr=t>.2,m=e(t,.23,.36),cd=c+52,nuit=lin(t,.485,.495),m2=lin(t,.52,.66),X=c-14+m*30+m2*(w*.5+20),marche=(m>0&&m<1)||(m2>0&&m2<1),tir=entre(t,.44,.51);
  const val=(a,b,r=0,o=0)=>place(a,b,r,1,()=>{x.beginPath();x.arc(0,-21,5.5,PI,0);trait(P,3);x.beginPath();x.roundRect(-16,-21,32,21,4);trait(P,3);x.fillStyle=R;x.fill();ligne(-8,-20,-8,-1);trait(CREME,2.4);ligne(8,-20,8,-1);trait(CREME,2.4);coeur(0,-10,3.4,CREME);if(o){ligne(-16,-21,-16+32*cos(o),-21-32*sin(o));trait(P,7.4);trait(R,4)}});
  if(t<.68){const tY=tir?7*sin(lin(t,.44,.51)*PI):0;ligne(cd,-5,cd,24+tY);trait(P,1.8);rond(cd,27+tY,3.6,CREME);trait(P,1.8);
    if(!pr){val(c+25,SOL,0,1.9*(1-e(t,.15,.19)));for(let i=0;i<3;i++){const j=lin(t,.02+i*.04,.07+i*.04);if(j<1&&t>.02+i*.04-.02)place(mix(c+4,c+24,j),SOL-32-22*4*j*(1-j)*.5+j*13,j*3,1,()=>{if(i==1)coeur(0,0,5,ROSE);else{x.beginPath();x.rect(-5,-4,10,8);trait(P,1.8);x.fillStyle=i?MENTHE:CIEL;x.fill()}})}}
    const F=t<.2?'triste':t<.36?'ferme':t<.44?'louche':tir?'fier':'fier';
    bon(X,SOL,h,{c:W0,a:[['casquette','#8a5bb0']],f:F,g:t<.2?[1,1]:entre(t,.36,.44)?[0,0]:[1,-.6],m:marche?s*11:undefined,bras:tir?[[-.36,-.36],[.5,-1.08]]:entre(t,.37,.44)?[[-.4,-.36],[.42,-.95+sin(s*16)*.1]]:pr?[[-.36,-.36],null]:[null,[.4,-.55+sin(s*14)*.1]]});
    if(pr)val(X-h*.38,SOL-1+0,marche?sin(s*11)*.1:0)}
  if(nuit)alpha(nuit*.72*(1-lin(t,.94,1)),()=>{x.fillStyle='#1d0713';x.fillRect(-20,-20,w+40,150)});
  const v=lin(t,.66,.95);if(v>0){const a=mix(-20,w+20,v),b=SOL-14-abs(sin(v*PI*4))*22*(1-v*.4);
    alpha(.4*(1-lin(t,.94,1)),()=>{x.beginPath();x.ellipse(a,SOL,22,5,0,0,7);x.fillStyle=CREME;x.fill()});
    for(let i=0;i<2;i++){const q=(s*.8+i*.5)%1;alpha(.8*sin(q*PI),()=>{x.beginPath();x.moveTo(q*w-22,34+i*22);x.quadraticCurveTo(q*w,27+i*22,q*w+24,34+i*22);trait(W0,2)})}
    place(a,b,v*17,1,()=>{rond(0,0,13,'#c98a5a');for(let i=0;i<6;i++){x.rotate(PI/6);x.beginPath();x.ellipse(0,0,13.4,5+(i%3)*2.6,0,0,7);trait(i%2?P:'#7a4a2a',1.7)}})}
}]};

/* Bob et Charline, le couple du premier rang : l'un reste, l'autre se rapproche de la porte à chaque critère */
const AX=12,BX=31;
let LA=FILLE,LB=GARS,mine=null,fmine=0;
const duo=(dt,n)=>{
  if(fg===null)return false;
  const D=w-14,parti=fg>=10,but=fg<3?BX:parti?w+22:mix(BX+16,D-24,(fg-3)/6);
  if(fx===null)fx=but;const dx=but-fx,m=abs(dx)>.3;if(m)fx+=Math.sign(dx)*Math.min(abs(dx),dt*24);
  const ob=fg<3||seul?0:1;porte+=(ob-porte)*Math.min(1,dt*6);if(abs(ob-porte)<.01)porte=ob;
  if(porte>.02)alpha(porte,()=>{const ou=fx>w+8?0:fg>6?.62:.28;x.beginPath();x.roundRect(D-11,SOL-46,22,46,[3,3,0,0]);trait(P,3);x.fillStyle=P;x.fill();x.beginPath();x.moveTo(D-11,SOL-46);x.lineTo(D+11-22*ou,SOL-46+ou*5);x.lineTo(D+11-22*ou,SOL+ou*3);x.lineTo(D-11,SOL);x.closePath();x.fillStyle='#8a5bb0';x.fill();trait(P,1.8);x.beginPath();x.roundRect(D-13.5,SOL-59,27,10,2.5);trait(P,2.2);x.fillStyle='#2f9e6e';x.fill();texte('SORTIE',D,SOL-53.6,6.6,W0)});
  if(fx<w+12)bon(fx,SOL,LB.h,{...LB,f:m?'louche':fg<3?'neutre':fg<7?'gene':'peur',g:m?[-1.3,0]:fg<3?[-.4,0]:[-1.2,0],m:m?fx*.35:undefined,bras:m?[[-.3,-.7],[.3,-.7]]:fg<3?[[-.1,-.42],[.1,-.42]]:null});
  const mi=mine&&n<fmine;bon(AX,SOL-(mi?abs(sin(n/70))*2.4:0),LA.h,{...LA,f:mi?mine:parti&&!m?'enerve':fx>AX+30?'louche':'content',g:[fx>AX+30?1.2:.3,0],bras:parti&&!m?[[-.36,-.36],[.36,-.36]]:null});
  return m||porte!=ob||mi;
};
const taille=()=>{const d=Math.min(2.5,devicePixelRatio||1),a=cv.clientWidth,b=cv.clientHeight;if(!b)return 0;if(cv.width!=Math.round(a*d)||cv.height!=Math.round(b*d)){cv.width=Math.round(a*d);cv.height=Math.round(b*d)}x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);const u=b/100;w=a/u;x.scale(d*u,d*u);return 1};
const boucle=n=>{
  raf=0;const dt=Math.min(.05,(n-vu)/1000);vu=n;if(!taille())return cur?suite():0;let encore=false;
  if(cur){cur.t0??=n;const s=(n-cur.t0)/1000*cur.v,t=s/cur.g[0];
    if(t>=1){const f=cur.fin;cur=null;scene.classList.remove('dim');f&&f();encore=true}
    else{x.globalAlpha=t>.95?(1-t)/.05:1;const k=Math.min(1,w/158);x.save();if(k<1){x.translate(0,SOL*(1-k));x.scale(k,k);w/=k}cur.g[1](t,s,cur.o);x.restore();x.globalAlpha=1;return suite()}}
  encore=duo(dt,n)||encore;if(encore)suite()};
const suite=()=>{if(!raf)raf=requestAnimationFrame(boucle)};
const calme=matchMedia('(prefers-reduced-motion:reduce)');
/* o.max : durée maximale en secondes, le gag accélère s'il le faut */
const lance=(k,o,fin)=>{cur={g:G[k],o,fin,v:o.max?Math.max(1,G[k][0]/o.max):1};scene.classList.add('dim');vu=performance.now();suite()};
return {
  noms:Object.keys(G),SIGNES:SG,
  signe(c,...q){const a=x;x=c;signe(...q);x=a},
  init(c){cv=c;scene=c.parentNode;x=c.getContext('2d');new ResizeObserver(()=>suite()).observe(c)},
  play(k,o={},fin,delai=0){clearTimeout(att);if(!G[k])return;if(calme.matches){fin&&fin();return}if(delai)att=setTimeout(()=>lance(k,o,fin),delai);else lance(k,o,fin)},
  stop(){clearTimeout(att);cur=null;scene.classList.remove('dim');suite()},
  duo(n,s=false,elle=false){fg=n;seul=s;LA=elle?GARS:FILLE;LB=elle?FILLE:GARS;if(calme.matches){fx=null}if(!raf)vu=performance.now();suite()},
  occupe:()=>!!cur,
  mine(f){if(calme.matches)return;mine=f;fmine=performance.now()+1100;if(!raf)vu=performance.now();suite()},perso:elle=>elle?FILLE:GARS,
  /* positions du duo en pixels, pour les bulles */
  ou(){const u=cv.clientHeight/100;return fg===null?null:{a:{x:AX*u,y:(SOL-LA.h*1.16)*u,r:15*u},b:fx!==null&&fx<w-2?{x:fx*u,y:(SOL-LB.h*1.16)*u,r:18*u}:null}},
  image(k,t,o={}){clearTimeout(att);if(raf)cancelAnimationFrame(raf);raf=0;taille();scene.classList.add('dim');x.globalAlpha=1;G[k][1](t,t*G[k][0],o)}
};
})();
