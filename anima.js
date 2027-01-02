// DISEGNI CHE PRENDONO VITA. Un solo motore per tutte le schede:
// 1) la matita traccia le linee seguendo i muri; 2) si tocca una stanza (o una casa) e quella diventa vera.
// La mappa img/anima/NOME.webp?v=38911f tiene tre dati: rosso = tratto, verde = istante in cui passa la matita, blu = numero della stanza x 15.
// i dati si leggono come bitmap, senza correzioni di colore; se non si puo', come immagine normale
const animaDati=u=>{const im=()=>new Promise((o,x)=>{const i=new Image();i.onload=()=>o(i);i.onerror=x;i.src=u});return u.startsWith('data:')||!self.createImageBitmap?im():fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'})).catch(im)};
const ANIMA={
volte:{map:'volte-m',foto:'img/casa-con-le-volte-2.jpg?v=38911f',w:1920,h:1080,c:[[0,0],[560,330],[400,590],[900,330],[1300,230],[850,720],[1280,520],[1600,560],[1390,790],[350,840],[1160,900]],giro:[3,1,2,5,4,8,7,6,10,9]},
scala:{map:'scala-m',foto:'img/anima/scala.jpg?v=38911f',w:1594,h:1364,c:[[0,0],[1174,950]],giro:[1],dito:1},
facT1:{map:'fac-t1',foto:'img/facciate-torino-1c.jpg?v=38911f',w:1500,h:2493,c:[[0,0],[750,1246],[750,1246],[750,1246],[750,1246],[750,1246],[750,1246]],giro:[1,2,3,4,5,6],pausa:650,tipo:'fac'},
facT2:{map:'fac-t2',foto:'img/facciate-torino-2c.jpg?v=38911f',w:1500,h:2493,c:[[0,0],[750,1246],[750,1246],[750,1246],[750,1246],[750,1246],[750,1246]],giro:[1,2,3,4,5,6],pausa:650,tipo:'fac'},
facT3:{map:'fac-t3',foto:'img/facciate-torino-3c.jpg?v=38911f',w:1500,h:1631,c:[[0,0],[750,815],[750,815],[750,815],[750,815],[750,815],[750,815]],giro:[1,2,3,4,5,6],pausa:650,tipo:'fac'},
facM1:{map:'fac-m1',foto:'img/facciate-milano-1c.jpg?v=38911f',w:1700,h:1546,c:[[0,0],[850,773],[850,773],[850,773],[850,773],[850,773]],giro:[1,2,3,4,5],pausa:650,tipo:'fac'},
facS1:{map:'fac-s1',foto:'img/la-scala-sospesa-c.jpg?v=38911f',w:1700,h:1546,c:[[0,0],[850,773],[850,773],[850,773],[850,773],[850,773],[850,773]],giro:[1,2,3,4,5,6],pausa:650,tipo:'fac'},
col1:{map:'col-1',foto:'img/casa-a-colori-1.jpg?v=38911f',w:1600,h:1068,c:[[0,0],[230,300],[900,800]],giro:[1,2],pausa:1500,tipo:'col'},
col3:{map:'col-3',foto:'img/casa-a-colori-3.jpg?v=38911f',w:1600,h:1068,c:[[0,0],[300,330],[800,900]],giro:[1,2],pausa:1500,tipo:'col'},
col4:{map:'col-4',foto:'img/casa-a-colori-4.jpg?v=38911f',w:1600,h:1068,c:[[0,0],[300,300],[900,700]],giro:[1,2],pausa:1500,tipo:'col'},
col6:{map:'col-6',foto:'img/casa-a-colori-6.jpg?v=38911f',w:1300,h:1947,c:[[0,0],[300,700],[800,1500]],giro:[1,2],pausa:1500,tipo:'col'},
gtt:{map:'gtt',foto:'img/cortile-gtt-1.jpg?v=38911f',w:1433,h:806,c:[[0,0],[720,560]],giro:[1],dito:1,tipo:'gtt'},
garden:{map:'garden',foto:'img/center-garden-4.jpg?v=38911f',w:1613,h:750,c:[[0,0],[748,79],[555,208],[1006,207],[620,410],[870,470],[1070,430],[295,433],[555,588]],giro:[1,2,3,4,5,6,7,8],pausa:420,tipo:'garden',nomi:{it:['Portico','Emporio','Serra fredda','Arredo giardino','Decor','Serra calda','Zoogarden','Bio'],en:['Porch','General store','Cold greenhouse','Garden furniture','Decor','Heated greenhouse','Zoogarden','Organic'],mq:[1008,576,432,644,453,656,720,256]}},
rocchetto1:{map:'rocchetto-1',w:1600,h:1012},rocchetto2:{map:'rocchetto-2',w:1600,h:1012}};
const ANIMT={it:{d:'Disegno',v:{volte:'Casa',scala:'Foto',fac:'Colore',col:'Casa',gtt:'Progetto',garden:'Tutti i reparti'},
 rh:'Accendi le case',rp:'Tredici case su due piani. Toccane una per vedere dove sta: tre salgono al piano di sopra con la loro scala.',p:['Piano primo','Piano secondo'],n:'Casa',l:['al piano primo','al piano secondo','su due piani'],k:['una camera','due camere']},
en:{d:'Drawing',v:{volte:'Home',scala:'Photo',fac:'Colour',col:'Home',gtt:'Project',garden:'All departments'},
 rh:'Switch on the homes',rp:'Thirteen homes on two floors. Tap one to see where it is: three of them climb to the floor above with their own staircase.',p:['First floor','Second floor'],n:'Home',l:['on the first floor','on the second floor','on two floors'],k:['one bedroom','two bedrooms']}};
const animaQuadro=(n,alt)=>{const a=ANIMA[n];return `<div class="dsv" data-anima="${n}" style="aspect-ratio:${a.w}/${a.h}">${a.foto?`<img class="nz" src="${a.foto}" width="${a.w}" height="${a.h}" alt="${alt}">`:''}<canvas width="${a.w}" height="${a.h}" ${a.foto?'aria-hidden="true"':`role="img" aria-label="${alt}"`}></canvas></div>`};
// un disegno con i due tasti Disegno / Casa
const anima=(n,alt)=>{const t=ANIMT[L],a=ANIMA[n];return `<div class="anm" data-solo style="--ra:${(a.w/a.h).toFixed(3)}">${animaQuadro(n,alt)}<div class="cvb"><button type="button" aria-pressed="false">${a.tipo==='fac'?(L==='it'?'Linea':'Line'):t.d}</button><button type="button" aria-pressed="true">${t.v[a.tipo||n]}</button></div></div>`};
// le tredici case di San Rocchetto: [piano, camere]
const LUCI=[[0,0],[0,0],[2,0],[2,0],[0,0],[0,0],[0,0],[1,0],[1,1],[1,0],[1,0],[2,0],[1,0]];
const rocLuci=()=>{const t=ANIMT[L];return `<div class="sos sa3 su4"><div class="cy"><p><b class="ho">${t.rh}</b>${t.rp}</p></div></div><div class="anm luc"><div class="cvb">${LUCI.map((x,k)=>`<button type="button" aria-pressed="false" aria-label="${t.n} ${k+1}">${k+1}</button>`).join('')}<output aria-live="polite">&nbsp;</output></div><div class="lpp">${t.p.map((p,k)=>`<figure>${animaQuadro('rocchetto'+(k+1),p)}<figcaption>${p}</figcaption></figure>`).join('')}</div></div>`};
const animaVivo=(q,n)=>{const a=ANIMA[n],c=q.querySelector('canvas'),g=c.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!g)return null;
 const S=(k,t)=>{const s=g.createShader(k);g.shaderSource(s,t);g.compileShader(s);return s},P=g.createProgram();
 g.attachShader(P,S(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
 g.attachShader(P,S(g.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D m,z,f;uniform float t,r[16],ha,nitido;uniform vec2 d,s[16];
void main(){vec3 q=texture2D(m,u).rgb;int k=int(floor(texture2D(z,u).b*17.+.5));float ink=min(1.,q.r*nitido)*smoothstep(q.g-.004,q.g+.004,t*1.02);
float R=0.;vec2 c=vec2(0.);for(int i=0;i<16;i++)if(i==k){R=r[i];c=s[i];}
float dd=distance(u*d,c)/max(d.x,d.y),b=R*1.35,v=(k==0||ha<.5)?R:(1.-smoothstep(b-.021,b-.019,dd))*step(.001,R),o=k==0?0.:(1.-smoothstep(.002,.007,abs(dd-b+.02)))*step(.001,R)*step(R,.98);
vec3 giallo=vec3(1.,.933,0.),carta=mix(vec3(1.),giallo,ha>.5?0.:v);vec3 x=mix(carta,vec3(.07),ink);
if(ha>.5)x=mix(x,texture2D(f,u).rgb,v);x=mix(x,giallo,ha>.5?o*.85:0.);gl_FragColor=vec4(x,1.);}`));
 g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);
 const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const U=k=>g.getUniformLocation(P,k),T=(i,im,fi)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);const pic=fi===g.LINEAR;if(pic)g.generateMipmap(g.TEXTURE_2D);for(const [p,v] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,pic?g.LINEAR_MIPMAP_LINEAR:fi],[g.TEXTURE_MAG_FILTER,fi]])g.texParameteri(g.TEXTURE_2D,p,v)};
 const r=new Float32Array(16),va=new Float32Array(16),s=new Float32Array(32);(a.c||[]).forEach((x,k)=>s.set(x,k*2));let t=0,ta=0,gira=0,prima=0,ids=null;
 const vel=a.dito?1/2.4:a.foto?1/1.15:1/.4;
 const misura=()=>{const w=Math.round(Math.min(a.w*1.25,c.clientWidth*Math.min(2,devicePixelRatio||1)));if(w&&c.width!==w){c.width=w;c.height=Math.round(w*a.h/a.w)}};
 const dis=()=>{misura();g.uniform1f(U('nitido'),Math.min(2.4,Math.max(.72,.8*a.w/c.width)));g.viewport(0,0,c.width,c.height);g.uniform1f(U('t'),t);if(a.foto){let m=0,n=0;for(let k=1;k<a.c.length;k++){m+=r[k];n++}r[0]=m/n}g.uniform1fv(U('r'),r);g.uniform2fv(U('s'),s);g.drawArrays(g.TRIANGLES,0,3)};
 const passo=q=>{if(!c.isConnected){g.getExtension('WEBGL_lose_context')?.loseContext();gira=0;return}const e=Math.min(.05,(q-prima)/1000);prima=q;let vivo=false;if(t<ta){t=Math.min(ta,t+e/3.4);vivo=true}for(let k=1;k<16;k++)if(r[k]!==va[k]){const u=e*vel;r[k]=r[k]<va[k]?Math.min(va[k],r[k]+u):Math.max(va[k],r[k]-u*1.6);vivo=true}dis();gira=vivo?requestAnimationFrame(passo):0};
 const via=()=>{if(!gira){prima=performance.now();gira=requestAnimationFrame(passo)}};
 const IM=animaDati;
 const pronto=Promise.all([IM(`img/anima/${a.map}.webp?v=38911f`),a.foto?q.querySelector('img').decode().then(()=>q.querySelector('img')):null]).then(([m,f])=>{T(0,m,g.LINEAR);T(1,m,g.NEAREST);if(f)T(2,f,g.LINEAR);['m','z','f'].forEach((k,i)=>g.uniform1i(U(k),k==='f'&&!f?0:i));g.uniform1f(U('ha'),f?1:0);g.uniform2f(U('d'),a.w,a.h);
  const k=document.createElement('canvas');k.width=a.w/4;k.height=a.h/4;const x=k.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;x.drawImage(m,0,0,k.width,k.height);ids=[x.getImageData(0,0,k.width,k.height).data,k.width,k.height];dis();q.classList.add('ok');new ResizeObserver(()=>c.isConnected&&dis()).observe(c)});
 return {pronto,a,r:va,ora:r,via,traccia:v=>{ta=v;if(v<t)t=v;via()},finito:()=>t>=.999,subito:()=>{t=ta;r.set(va);dis()},centro:(k,x,y)=>s.set([x,y],k*2),
  punto:e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;let k=0;if(ids){const p=(X,Y)=>{const i=(Math.min(ids[2]-1,Math.max(0,Y|0))*ids[1]+Math.min(ids[1]-1,Math.max(0,X|0)))*4;return Math.round(ids[0][i+2]/15)};for(const [u,v] of [[0,0],[4,0],[-4,0],[0,4],[0,-4]])if(!k)k=p(x*ids[1]+u,y*ids[2]+v)}return [k,x*a.w,y*a.h]}}};
const animaAvvia=R=>{pareteAvvia(R);R.querySelectorAll('.anm').forEach(s=>{if(s.dataset.via)return;s.dataset.via=1;const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,Q=[...s.querySelectorAll('.dsv')],D=Q.map(q=>animaVivo(q,q.dataset.anima)),B=[...s.querySelectorAll('.cvb button:not([data-no])')],NO=[...s.querySelectorAll('[data-no]')],o=s.querySelector('output'),luci=s.classList.contains('luc');
 if(D.some(d=>!d)){Q.forEach(q=>q.classList.add('no'));return}
 let tocco=false,giro=0;const T=()=>ANIMT[L],dopo=(f,ms)=>{const g=giro;setTimeout(()=>{if(g===giro&&s.isConnected)f()},ms)};
 // San Rocchetto: una casa accesa alla volta, sui due piani insieme
 const luce=k=>{B.forEach((b,j)=>b.setAttribute('aria-pressed',j+1===k));D.forEach(d=>{d.r.fill(0);if(k)d.r[k]=1;d.via()});if(k){const x=LUCI[k-1];o.textContent=`${T().n} ${k}, ${T().l[x[0]]}, ${T().k[x[1]]}`}};
 const d=D[0],tasti=()=>{const n=d.a.giro.filter(k=>d.r[k]).length;B.forEach((b,j)=>b.setAttribute('aria-pressed',j?n===d.a.giro.length:!n));NO.forEach(b=>b.setAttribute('aria-pressed',n<d.a.giro.length&&!!d.r[+b.dataset.no]))};
 const uno=k=>{giro++;d.traccia(1);d.r.fill(0);d.r[k]=1;d.via();tasti();const m=d.a.nomi;o.textContent=`${m[L][k-1]}, ${m.mq[k-1].toLocaleString(L)} mq`};
 const tutte=v=>{giro++;d.a.giro.forEach((k,j)=>dopo(()=>{d.r[k]=v;d.via();tasti()},v?j*(d.a.pausa||260):0));if(o&&!luci)o.textContent='\u00a0'};
 if(luci){B.forEach((b,j)=>{const f=()=>{tocco=true;giro++;D.forEach(d=>d.traccia(1));luce(j+1)};b.addEventListener('click',f);sopra(b,f)});
  Q.forEach((q,j)=>{const f=e=>{const k=D[j].punto(e)[0];if(k){tocco=true;giro++;D.forEach(d=>d.traccia(1));luce(k)}};q.addEventListener('click',f);q.addEventListener('pointermove',e=>{const k=D[j].punto(e)[0];q.style.cursor=k?'pointer':'';if(e.pointerType==='mouse'&&k&&!D[j].r[k]&&D[j].finito())f(e)})})}
 else{B[0].addEventListener('click',()=>{tocco=true;tutte(0);d.traccia(0);dopo(()=>d.traccia(1),650)});B[1].addEventListener('click',()=>{tocco=true;d.traccia(1);tutte(1)});}
 NO.forEach(b=>{const f=()=>{tocco=true;uno(+b.dataset.no)};b.addEventListener('click',f);sopra(b,f)});
 const parti=()=>Promise.all(D.map(d=>d.pronto)).then(()=>{if(tocco||!s.isConnected)return;if(calmo){D.forEach(d=>d.traccia(1));if(luci)luce(3);else d.a.giro.forEach(k=>d.r[k]=1);D.forEach(d=>d.subito());return}
  D.forEach((d,j)=>dopo(()=>d.traccia(1),j*500));if(luci){for(let k=1;k<=13;k++)dopo(()=>luce(k),3700+k*420);dopo(()=>luce(3),3700+14.5*420)}else dopo(()=>tutte(1),3600)}).catch(()=>Q.forEach(q=>q.classList.add('no')));
 if(!luci)B.forEach((b,j)=>b.setAttribute('aria-pressed',!j));
 new IntersectionObserver((e,w)=>{if(!e[e.length-1].isIntersecting)return;w.disconnect();parti()},{threshold:.35}).observe(Q[0])})};
// PARETI: stessa inquadratura, materiali diversi. Si tocca la parete e il materiale nuovo si allarga dal dito.
const parete=(p,N,K,w,h,alt)=>`<div class="prt" data-prt style="--ra:${(w/h).toFixed(3)}"><div class="prq" style="aspect-ratio:${w}/${h}">${K.map((k,j)=>`<img class="nz" src="img/${p[0]}-${k}.jpg?v=38911f" width="${w}" height="${h}" alt="${j?'':alt}">`).join('')}</div><div class="cvb">${N.map((n,k)=>`<button type="button" aria-pressed="${!k}">${n}</button>`).join('')}</div></div>`;
const pareteAvvia=R=>R.querySelectorAll('[data-prt]').forEach(s=>{if(s.dataset.via)return;s.dataset.via=1;const q=s.querySelector('.prq'),I=[...q.querySelectorAll('img')],B=[...s.querySelectorAll('button')],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;let k=0,tocco=false,vista=false,z=1;const filo=document.createElement('i');q.append(filo);I.forEach((m,j)=>m.style.zIndex=j?0:1);
 const va=(n,x=50,y=45)=>{n=(n+I.length)%I.length;if(n===k)return;k=n;B.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));z+=2;filo.style.zIndex=z-1;I[k].style.zIndex=z;if(calmo)return;const o={duration:1300,easing:'cubic-bezier(.45,0,.3,1)'},c=(r)=>`circle(${r} at ${x}% ${y}%)`;I[k].animate([{clipPath:c('0%')},{clipPath:c('150%')}],o);filo.animate([{clipPath:c('.6%'),opacity:1},{clipPath:c('151%'),opacity:1}],o)};
 B.forEach((b,j)=>b.addEventListener('click',()=>{tocco=true;va(j)}));
 new IntersectionObserver(e=>vista=e[e.length-1].isIntersecting,{threshold:.5}).observe(q);if(calmo)return;let n=0,giri=0;const t=setInterval(()=>{if(!s.isConnected||tocco||giri>=I.length)return clearInterval(t);if(!vista||document.hidden){n=0;return}if(++n>=11){n=0;giri++;va(k+1,giri%2?14:86,40)}},200)});
