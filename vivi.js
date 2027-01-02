// Disegni dal vivo per "Fallo tu": ogni funzione riceve il contesto, l'avanzamento p (0-1) e il tempo in secondi
const VIVI=(()=>{const N='#111',cl=x=>Math.min(1,Math.max(0,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},mi=(a,b,k)=>a+(b-a)*k,seg=(p,a,b)=>sm((p-a)/(b-a)),rim=x=>{x=cl(x);return x<=0?0:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
const F=(c,d,f,s=N,w=2)=>{const q=typeof d==='string'?new Path2D(d):d;if(f){c.fillStyle=f;c.fill(q)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(q)}};
const giro=(c,f)=>{c.save();f();c.restore()};
const cavo=(c,d,w,a,b,sp=9)=>{const q=typeof d==='string'?new Path2D(d):d;c.lineCap='butt';c.strokeStyle=N;c.lineWidth=w+3.4;c.stroke(q);c.strokeStyle=a;c.lineWidth=w;c.stroke(q);};
// ---------- mare, kiter e vela: a = quanta potenza ha la vela, via = la vela si stacca e se ne va
const mare=(c,a,via,t,col)=>{const L=262;giro(c,()=>{c.beginPath();c.rect(0,0,1280,330);c.clip();
 let ACQUA=()=>{c.fillStyle='#e8f1f4';c.fillRect(0,L,1280,80);const v=mi(12,150,a);for(let r=0;r<4;r++){const y=L+r*17,q=new Path2D();for(let x=-60;x<=1340;x+=8){const h=Math.sin((x+t*v*(1-r*.12))*.021+r*1.9)*(2.2+r*.8);x===-60?q.moveTo(x,y+h):q.lineTo(x,y+h)}F(c,q,null,r?'#9fb7c0':N,r?1.3:2)}};
 // vela
 const giu=1-a,gk=via>0?0:giu,kx=mi(930,1010,gk)+via*620,ky=mi(82,238,gk)-via*70+Math.sin(t*1.7)*5*(1-gk)+Math.sin(t*3)*2*gk,rot=mi(-.18,.12,gk)+via*2.4+Math.sin(t*1.3)*.05,U=(x,y)=>[kx+Math.cos(rot)*x-Math.sin(rot)*y,ky+Math.sin(rot)*x+Math.cos(rot)*y];
 const fl=gk*Math.sin(t*5)*5,al=mi(78,16,gk),in_=mi(22,-9,gk),bo=mi(44,6,gk);
 // kiter: due pose, in planata e in acqua
 const P=(x0,y0,x1,y1)=>[mi(x0,x1,giu),mi(y0,y1,giu)+Math.sin(t*2.6)*2.2],ma=P(318,176,330,226),sp=P(262,170,296,226),ba=P(248,214,292,262),gi=P(282,232,300,284),pi=P(262,262,286,306),te=P(258,146,296,203),tv0=P(214,262,236,300),tv1=P(322,250,330,312);
 giro(c,()=>{c.lineCap=c.lineJoin='round';const tr=(w,...pt)=>{const q=new Path2D();pt.forEach((p,k)=>k?q.lineTo(...p):q.moveTo(...p));F(c,q,null,N,w)};tr(8,tv0,tv1);tr(13,ba,gi,pi);tr(16,sp,ba);tr(8,sp,ma);tr(4,[ma[0]-7,ma[1]-22],[ma[0]+7,ma[1]+22]);c.beginPath();c.arc(...te,12,0,7);c.fillStyle=N;c.fill()});
 c.globalAlpha=.86;ACQUA();c.globalAlpha=1;
 // cavi
 for(const s of[-1,1]){const e=U(s*92,bo),m=[(ma[0]+e[0])/2,(ma[1]+e[1])/2+mi(0,58,giu)];if(via<.02){const q=new Path2D();q.moveTo(...ma);q.quadraticCurveTo(...m,...e);F(c,q,null,N,1.3)}else{const q=new Path2D();q.moveTo(...e);q.quadraticCurveTo(e[0]-90,e[1]+70+Math.sin(t*4+s)*14,e[0]-190,e[1]+44+Math.sin(t*3)*22);F(c,q,null,N,1.3)}}
 giro(c,()=>{c.translate(kx,ky);c.rotate(rot);const d=`M-104 ${bo} C-70 ${-al+fl} 66 ${-al-fl} 104 ${bo} C66 ${-in_-fl} -66 ${-in_+fl} -104 ${bo}Z`;F(c,d,col,N,2.4);for(const x of[-58,-20,20,58]){const u=1-(x/104)**2;F(c,`M${x} ${bo-(al+bo)*u*.735} L${x*.94} ${bo-(in_+bo)*u*.735}`,null,N,1.6)}});
 // spruzzi
 if(a>.05)for(let k=0;k<16;k++){const q=(t*1.4+k/16)%1,x=226-q*150-k%3*8,y=L-Math.sin(q*3.1)*(16+k%5*9)*a;c.beginPath();c.arc(x,y,2.6*(1-q)*a+.6,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle=N;c.lineWidth=1.1;c.stroke()}
})};
// ---------- Jelly Fish in sezione: i profili sono quelli del disegno originale
const CORDA='#e3262e',CORPO='M60 14C72 52 132 112 193 142Q205 143 205 132V86H366L380 71H818V56H214Q205 56 205 47V14Z',MANO='M260 97V146Q262 157 276 159C318 162 344 162 362 156C404 142 414 106 490 104L858 92C912 90 924 118 962 204Q980 232 998 208L1041 150V136H975C940 116 916 74 872 73H475L425 72C414 92 412 113 392 114H335V122Q334 146 306 146H290Q274 145 274 128V99Z',SPOLA='M262 14C256 34 270 50 304 50C322 50 322 33 338 33H378C398 33 396 51 416 51H826C878 52 908 66 935 86V28H921V14Z',TAPPO='M993 130C1022 112 1044 70 1050 26V14H1012V28H993Z',VERDE='#86c940',NERO='#23262b',MEDIO='#4a4f57';
const jelly=(c,p,t)=>{c.lineJoin=c.lineCap='round';// come nel video originale: chiusa, la manopola tocca la testa; scorre di 75 e i perni escono solo quando il loro bordo trova la cavita'
 const s=-51+75*seg(p,.03,.42),cx=Math.min(19,Math.max(0,4+s)),pe=(19-Math.sqrt(361-cx*cx))+9*sm((s-14)/9),d=-8+8*sm(pe/19)+Math.pow(cl((p-.36)/.5),1.7)*1150,a=1-seg(p,.42,.86);mare(c,a,0,t,VERDE);
 giro(c,()=>{c.translate(60,566);c.scale(.92,.92);c.beginPath();c.rect(-80,-240,1420,480);c.clip();
  // dentro: ombra scura della cavita'
  F(c,`M205 -60H${1040+s}V60H205Z`,'#f1f1ef',null);
  giro(c,()=>{const f=Math.min(812+d,1420);F(c,`M-90 -8H${f-34}Q${f-8} -7 ${f} 0Q${f-8} 7 ${f-34} 8H-90Z`,CORDA)});
  const due=f=>{giro(c,()=>{c.scale(1,-1);f(1)});giro(c,()=>f(0))};
  giro(c,()=>{c.translate(d,0);cavo(c,'M1118 20C1190 34 1260 58 1420 96',13,CORDA);due(()=>{F(c,SPOLA,MEDIO);F(c,TAPPO,MEDIO)});F(c,'M822 0L866 44L918 0L866 -44Z','#e4e4e1');cavo(c,'M1036 0H1420',32,'#2f6db3');F(c,'M930 -8H1036V8H930Q920 0 930 -8Z','#fff');F(c,'M953 -48H973V60H953Z','#fff');for(let y=14;y<58;y+=5)F(c,`M953 ${y+2}L973 ${y-2}`,null,N,1);F(c,'M941 -60Q941 -64 946 -64H980Q985 -64 985 -60V-46H941ZM955 -64V-46M971 -64V-46','#fff',N,1.7);F(c,'M943 42H983V56H943ZM955 42V56M971 42V56','#fff',N,1.7)});
  due(()=>F(c,CORPO,NERO));due(()=>giro(c,()=>{c.translate(s,0);F(c,MANO,VERDE);for(let x=0;x<6;x++)F(c,`M${395+x*14} 72a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0Z`,'#fff',N,1.3)}));
  for(const g of[-1,1])giro(c,()=>{c.translate(331,g*(73+pe));c.scale(1,g);const K=new Path2D('M-18 -22a18 18 0 0 1 36 0V22a18 18 0 0 1 -36 0Z');F(c,K,'#ffee00',null);giro(c,()=>{c.clip(K);c.fillStyle='#e2cf00';c.fillRect(8,-44,12,90);c.fillStyle='#fff9a6';c.fillRect(-13,-44,5,90)});F(c,K,null,N,2);F(c,'M-2.6 41V-12a2.6 2.6 0 0 1 5.2 0V41Z','#fff',N,1.4);F(c,'M-23 17H-2.6M2.6 17H23M-23 17Q-25 19.5 -23 22H-2.6M2.6 22H23Q25 19.5 23 17','#ffee00',N,1.6)});
  giro(c,()=>{c.scale(1,-1);const q=new Path2D(CORPO);c.scale(1,-1);const T=new Path2D();T.addPath(q,new DOMMatrix([1,0,0,-1,0,0]));giro(c,()=>{const m=new Path2D();m.addPath(new Path2D(CORPO));c.clip(m);F(c,new Path2D('M145 62a31 31 0 1 0 .1 0Z'),'#fff');F(c,new Path2D('M145 79a14 14 0 1 0 .1 0Z'),NERO)});c.beginPath();c.rect(0,0,203,160);c.clip();F(c,new Path2D(CORPO),null,N,2)});F(c,'M-60 0H1400',null,'rgba(0,0,0,0)',1);
  // freccia: dove si spinge
  const o=1-seg(p,.02,.2);if(o>0)giro(c,()=>{c.globalAlpha=o;const u=Math.sin(t*3)*9;F(c,`M${560+u} -152H${690+u}M${664+u} -174L${690+u} -152L${664+u} -130`,null,N,6)})})};
// ---------- Shrimp: i due ganci restano uniti finche' il manicotto li copre
const ARA='#ff4a1c',
 // profili presi dalle tavole: due denti per gancio, tubo interno nero, quattro anelli
 TESTA='M186 -20C204 -60 286 -84 372 -84H380Q386 -84 386 -78V-46H513A21 21 0 0 1 534 -25V0A21 21 0 0 1 492 0A22 22 0 0 0 448 0V25A21 21 0 0 1 406 25V-9A10 10 0 0 0 386 -9V78Q386 84 380 84H372C286 84 204 60 186 20Z',
 GANCIO='M449 0A21 21 0 0 1 491 0A22 22 0 0 0 535 0V-25A21 21 0 0 1 577 -25V8A11 11 0 0 0 599 8V-35A11 11 0 0 1 610 -46H672A20 20 0 0 1 692 -26V26A20 20 0 0 1 672 46H470A21 21 0 0 1 449 25Z',
 GUSCIO='M390 56V78Q390 84 396 84H700C748 84 772 104 790 152Q800 184 819 172C858 134 884 84 892 36V34H872V56Z',TUBO='M390 50H706V13H894V34H872V56H390Z',
 shrimp=(c,p,t)=>{c.lineJoin=c.lineCap='round';const s=334*seg(p,.03,.4),ap=sm((p-.42)/.13),z=Math.pow(cl((p-.56)/.4),1.7),v=z*1200,a=1-seg(p,.54,.86),gy=66*ap*(1-sm((v-90)/220)),gr=-.07*ap*(1-sm((v-90)/220));mare(c,a,Math.pow(cl((p-.54)/.42),1.5),t,ARA);
 // due mezzitoni, uno chiaro in alto e uno scuro in basso, dentro la sagoma
 const pezzo=(d,f,ch,sc)=>{const q=new Path2D(d);F(c,q,f,null);giro(c,()=>{c.clip(q);c.fillStyle=ch;c.fillRect(150,-34,760,7);c.fillStyle=sc;c.fillRect(150,30,760,60)});F(c,q,null,N,2)};
 giro(c,()=>{c.translate(40,560);c.beginPath();c.rect(-60,-220,1320,440);c.clip();
  // interno del manicotto
  giro(c,()=>{c.translate(v+s,0);F(c,'M390 -50H706V50H390Z','#e9e9e6',null);F(c,'M706 -13H894V13H706Z','#e9e9e6',null)});
  // lato fermo: cima, ogiva, due denti verso il basso
  pezzo(TESTA,NERO,'#3d434c','#1a1d21');F(c,'M184 -12H300Q312 -12 312 0Q312 12 300 12H184Z','#e9e9e6',N,1.6);
  F(c,'M-70 44C40 44 96 8 186 -8H286Q296 -8 296 0Q296 8 286 8H190C104 24 46 60 -70 60Z',CORDA,N,2);
  F(c,'M330 -11a11 11 0 1 0 .1 0Z','#fff',N,1.8);F(c,'M330 -5a5 5 0 1 0 .1 0Z','#e9e9e6',N,1.2);
  // lato della vela: cima, gancio giallo con quattro anelli
  giro(c,()=>{c.translate(v,0);const x1=706+s,bo=Math.max(704,392+s),m1=Math.min(gy,33);cavo(c,`M684 ${gy}C${mi(684,bo,.55)} ${gy} ${mi(684,bo,.6)} ${m1} ${bo+10} ${m1}C${bo+110} ${m1} ${x1-170} 0 ${x1+6} 0H1180C1240 0 1300 -8 1420 -30`,14,CORDA);
   giro(c,()=>{c.translate(692,gy);c.rotate(gr);c.translate(-692,0);pezzo(GANCIO,'#ffee00','#fff9a6','#e2cf00');F(c,'M692 -9H662Q652 -9 652 0Q652 9 662 9H692','#e9e9e6',N,1.6);F(c,'M700 -7H666Q659 -7 659 0Q659 7 666 7H700Z',CORDA,null);F(c,'M700 -7H666Q659 -7 659 0Q659 7 666 7H700',null,N,1.6);
    for(let k=0;k<4;k++)F(c,`M${611+k*10.5} -50a3.6 3.6 0 0 1 7.2 0V50a3.6 3.6 0 0 1 -7.2 0Z`,NERO,N,1)});
   // manicotto in sezione: guscio arancione, tubo e passacavo neri
   giro(c,()=>{c.translate(s,0);for(const g of[1,-1])giro(c,()=>{c.scale(1,g);const q=new Path2D(GUSCIO);F(c,q,ARA,null);giro(c,()=>{c.clip(q);c.fillStyle=g>0?'#d93a10':'#ff7a52';c.fillRect(384,g>0?72:73,330,g>0?14:5)});F(c,q,null,N,2);F(c,TUBO,NERO,N,1.6)})})});
  const o=1-seg(p,.02,.2);if(o>0)giro(c,()=>{c.globalAlpha=o;const u=Math.sin(t*3)*9;F(c,`M${470+u} -118H${600+u}M${574+u} -140L${600+u} -118L${574+u} -96`,null,N,6)})})};
// ---------- Ape Street Food: arriva, si apre, si serve
const ROSSO='#c5161d',vaso=(c,x,y,k,f,s)=>giro(c,()=>{c.translate(x,y);c.scale(k,k);F(c,'M-14 -24H14V-15H-14ZM-12 -15C-12 -8 -20 -8 -20 2V18Q-20 24 -14 24H14Q20 24 20 18V2C20 -8 12 -8 12 -15Z',f,s,2)});
const omino=(c,x,y,h,col,t,pr)=>giro(c,()=>{c.translate(x,y+Math.abs(Math.sin(t))*-3*pr);const g=Math.sin(t)*13*pr;c.lineCap='round';F(c,`M-7 ${-h*.44}L${-7-g} 0M7 ${-h*.44}L${7+g} 0`,null,N,11);F(c,`M-19 ${-h*.4}V${-h*.74}Q-19 ${-h*.84} 0 ${-h*.84}T19 ${-h*.74}V${-h*.4}Z`,col,N,2.4);c.beginPath();c.arc(0,-h*.92,h*.082,0,7);c.fillStyle=N;c.fill()});
const ape=(c,p,t)=>{c.lineJoin=c.lineCap='round';const g=seg(p,0,.3),dx=(1-g)*790,ap=seg(p,.34,.62),lu=seg(p,.56,.68),TX=1160+dx,SC=.78;
 F(c,'M0 672H1280',null,N,2.4);
 // striscia della strada
 for(let k=-1;k<9;k++)F(c,`M${k*170-((g*790)%170)+90} 700h70`,null,'#bbb',4);
 giro(c,()=>{c.translate(TX,672-713*SC);c.scale(-SC,SC);c.translate(0,Math.sin(t*22)*1.6*(1-g)*(dx>1?1:0));
  F(c,'M310 560H712V612H310Z',N);F(c,'M190 567V596M280 567V592',null,N,5);
  // cabina
  F(c,'M688 320V548L716 625H862Q922 618 929 588L934 470L928 420L900 334Q894 306 860 305H700Z','#fff',N,2.8);F(c,'M686 322Q690 297 724 296H858Q892 299 894 318Q880 326 850 320H686Z',ROSSO,N,2.8);
  F(c,'M738 326H838L856 424H738Z','#dfe9ec',N,2.6);F(c,'M850 326Q884 322 892 336L920 414Q888 424 872 420Z','#dfe9ec',N,2.6);F(c,'M788 326V424',null,N,2.6);F(c,'M734 436H842Q862 438 862 460V600Q860 620 840 620H734Z',null,N,2.4);F(c,'M744 466H772',null,N,5);
  F(c,'M928 592C930 536 946 516 968 520C996 528 1008 548 1008 572Q972 566 944 594Z',ROSSO,N,2.8);F(c,'M930 476a16 18 0 1 0 .1 0Z','#ffee00',N,2.6);
  if(dx>1||lu<1)F(c,'M950 486L1060 452V536L950 500Z','rgba(255,238,0,.28)',null);
  // vano
  F(c,'M192 210H659Q687 210 687 238V539Q687 567 659 567H192Q164 567 164 539V238Q164 210 192 210Z','#fff',N,3);F(c,'M164 244V238Q164 210 192 210H659Q687 210 687 238V244Z',ROSSO,N,3);
  F(c,'M200 252H651V404H200Z',`rgb(${mi(40,255,lu)|0},${mi(34,246,lu)|0},${mi(30,214,lu)|0})`,N,2.8);
  if(ap>.02){F(c,'M330 268H520V404H330Z','#e8c998',N,1.6);F(c,'M212 330H300V404H212ZM562 340H640V404H562Z','#fff',N,2);for(let k=0;k<3;k++)vaso(c,232+k*28,316,.5,ROSSO,N);
   const su=rim((p-.6)/.1);if(su>0){giro(c,()=>{c.beginPath();c.rect(200,252,451,152);c.clip();c.translate(430,404+(1-su)*150);F(c,'M-30 0V-54Q-30 -72 0 -72T30 -54V0Z','#fff',N,2.6);F(c,'M-16 0V-46H16V0Z',ROSSO,N,2);c.beginPath();c.arc(0,-92,19,0,7);c.fillStyle=N;c.fill();F(c,'M-20 -104Q-24 -128 0 -126T20 -104Z','#fff',N,2.4)});
    // la crepe che salta
    const j=(t*.8)%1,h=Math.sin(Math.min(1,j*1.6)*Math.PI)*70;F(c,'M486 400H556M556 398H586',null,N,7);giro(c,()=>{c.translate(520,392-h);c.scale(1,Math.max(.14,Math.abs(Math.cos(j*1.6*Math.PI*2))*.5));c.beginPath();c.arc(0,0,30,0,7);c.fillStyle='#f4cf86';c.fill();c.strokeStyle=N;c.lineWidth=2.4;c.stroke()})}}
  F(c,'M196 404H655V535H196Z',ROSSO,N,2.8);F(c,'M184 398H667V412H184Z','#fff',N,2.6);
  // fiancata: ruota sul bordo alto
  const th=Math.PI*ap,cs=Math.cos(th),sn=Math.sin(th),yb=246+288*cs,al=1+.13*sn,X=x=>425.5+(x-425.5)*al,ys=v=>246+(yb-246)*v,xs=(x,v)=>425.5+(x-425.5)*(1+.13*sn*v);
  F(c,`M196 246H655L${X(655)} ${yb}H${X(196)}Z`,ap<.5?'#fff':'#fff',N,3);
  if(Math.abs(cs)>.08){if(ap<.5)for(let r=0;r<3;r++)for(let k=0;k<5;k++){const f=[[0,0,0,0,1],[1,0,1,0,0],[0,1,0,0,1]][r][k],v0=.05+r*.315,x0=214+k*87.5,v1=v0+.27;F(c,`M${xs(x0,v0)} ${ys(v0)}H${xs(x0+74,v0)}L${xs(x0+74,v1)} ${ys(v1)}H${xs(x0,v1)}Z`,f?ROSSO:'#fff',f?N:ROSSO,2);giro(c,()=>{c.translate(xs(x0+37,(v0+v1)/2),ys((v0+v1)/2));c.scale(1,cs);vaso(c,0,2,1.15,null,f?'#fff':ROSSO)})}
   else{for(let k=0;k<7;k++)for(let r=0;r<2;r++){const v0=.05+r*.21,x0=208+k*62.5;F(c,`M${xs(x0,v0)} ${ys(v0)}H${xs(x0+56,v0)}L${xs(x0+56,v0+.18)} ${ys(v0+.18)}H${xs(x0,v0+.18)}Z`,null,'#999',1.4)}giro(c,()=>{c.translate(xs(425.5,.72),ys(.72));c.scale(-1,-cs);c.fillStyle=ROSSO;c.font='800 104px Geist,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('crêpes',0,2)})}}
  // ruote
  const gr=g*790/58/SC;for(const [x,y,r] of[[455,655,58],[955,632,54]]){if(x===455)F(c,'M378 636Q380 568 436 568H474Q528 570 534 636L510 632Q498 596 455 596T404 636Z',ROSSO,N,2.8);giro(c,()=>{c.translate(x,y);c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=N;c.fill();c.beginPath();c.arc(0,0,r*.66,0,7);c.fillStyle='#fff';c.fill();c.rotate(gr);for(let k=0;k<6;k++){c.rotate(Math.PI/3);F(c,`M${r*.2} 0H${r*.56}`,null,N,5)}c.beginPath();c.arc(0,0,r*.2,0,7);c.fillStyle='#bbb';c.fill();c.strokeStyle=N;c.lineWidth=2;c.stroke()})}});
 // chi arriva a mangiare
 [[620,186,'#ffee00',.66],[545,170,'#fff',.7],[470,192,'#555',.75],[402,120,'#ffee00',.79],[338,178,'#fff',.84],[262,188,ROSSO,.88]].forEach(([x,h,co,q],k)=>{const u=seg(p,q,q+.12);if(u>0){const xx=mi(-80,x,u);omino(c,xx,700+(k%2)*8,h,co,t*9+k,u<.99?1:0)}});
 if(lu>.9)for(let k=0;k<3;k++){const q=(t*.35+k/3)%1;giro(c,()=>{c.globalAlpha=Math.sin(q*Math.PI)*.6;F(c,`M${668+k*12} ${470-q*70}q10 -10 0 -20t0 -20`,null,N,2.4)})}};
return{jelly,shrimp,ape}})();
