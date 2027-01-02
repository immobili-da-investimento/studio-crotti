// Via Sostegno: da edificio produttivo a residenza. Piante ridisegnate dal modello dello studio (via-sostegno.json), render dalle tavole.
const SOST={
it:{T:[['Dal lavoro alla casa','A Torino, in via Sostegno, un edificio produttivo diventa un complesso residenziale contemporaneo. È un recupero: si parte da quello che c’è e si cambia la vita che ci sta dentro.'],
['Una facciata che cresce','La nuova facciata dialoga con la città che la circonda. Lo fa con materiali naturali, schermature in legno e piante rampicanti: la luce entra filtrata e il prospetto cambia con le stagioni.'],
['Dal basso verso l’alto','Sotto terra stanno le auto e le cantine. Al piano terra ci sono quattro alloggi, ognuno con il suo giardino. Al primo piano altri quattro, con una scala interna che sale alla terrazza privata sul tetto.'],
['Un tetto da abitare','Sul tetto ogni terrazza ha la sua pergola. Siepi e schermature la separano da quella accanto.'],
['Il lato dei giardini','Sull’altro lato si aprono i giardini privati. Al centro la scala e l’ascensore, chiuso nel vetro, portano a tutti i piani.']],
g:['Disegno','Giorno','Notte'],p:['Interrato','Piano terra','Primo piano','Copertura'],m:['Legno','Intonaco','Serramenti','Pavimentazioni','Verde'],mt:'Cinque materiali',
c:'Progetto di fattibilità, 2026.',a:['La facciata sulla strada','Il lato dei giardini','Pianta']},
en:{T:[['From work to home','In via Sostegno, Turin, an industrial building becomes a contemporary residential complex. It is a conversion: it starts from what is already there and changes the life inside it.'],
['A façade that grows','The new façade speaks to the city around it. It does so with natural materials, timber screens and climbing plants: light comes in filtered, and the front changes with the seasons.'],
['From the bottom up','Below ground there are the cars and the cellars. On the ground floor there are four homes, each with its own garden. On the first floor there are four more, with an internal staircase leading to a private roof terrace.'],
['A roof to live on','On the roof, every terrace has its own pergola. Hedges and screens separate it from the next one.'],
['The garden side','On the other side, the private gardens open up. In the middle, the staircase and the glass lift reach every floor.']],
g:['Drawing','Day','Night'],p:['Basement','Ground floor','First floor','Roof'],m:['Timber','Plaster','Window frames','Paving','Greenery'],mt:'Five materials',
c:'Feasibility study, 2026.',a:['The street front','The garden side','Plan']}};
const fasi=(N,C,cl,ra)=>`<div class="fas ${cl}"><div class="faq" style="aspect-ratio:${ra}">${C.map(c=>`<div class="ly">${c}</div>`).join('')}<i></i></div><div class="cvb">${N.map((n,k)=>`<button type="button" aria-pressed="${!k}">${n}</button>`).join('')}</div></div>`;
const sostegno=(p,im,ti='')=>{const c=SOST[L],t=c.T.map(([h,x])=>`<div class="cy"><p><b class="ho">${h}</b>${x}</p></div>`),n=k=>`img/via-sostegno-${k}.jpg?v=38911f`,G=(a,b,h,w)=>fasi(c.g,['d'+a,a,b].map((k,j)=>`<img class="nz" src="${n(k)}" width="${w}" height="${h}" alt="${c.a[a>2?1:0]}, ${c.g[j].toLowerCase()}">`),'dgn',w+'/'+h);
 return `<div class="sos sa1">${G(1,2,568,1114)}${ti?`<div class="cy">${ti}</div>`:''}${t[0]}</div>
<div class="sos sb1 sbr">${t[1]}<div class="sx-g">${im('via-sostegno-10')}</div><div class="sx-p">${im('via-sostegno-9')}</div></div>
${torre('sostegno')}${PIENA(im,'via-sostegno-7',1712)}${SOT(t[3])}
<div class="sos sb1 sb2">${t[4]}${G(3,4,586,1078)}</div>
<div class="sos sx-m"><h3>${c.mt}</h3>${c.m.map((q,k)=>`<figure><img class="nz" src="${n('m'+(k+1))}" width="286" height="422" alt="${q}" loading="lazy"><figcaption>${q}</figcaption></figure>`).join('')}<p class="no2">${c.c}</p></div>`};
const sostAvvia=R=>R.querySelectorAll('.fas').forEach(s=>{const q=s.querySelector('.faq'),Y=[...q.querySelectorAll('.ly')],B=[...s.querySelectorAll('button')],f=q.querySelector('i'),pi=s.matches('.fap,.fil'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;let k=0,giro=0,tocco=false,corre=false,vista=false,pronto=!s.matches('.fap');
 if(!pronto)fetch('via-sostegno.json?v=1').then(r=>r.json()).then(D=>{Y.forEach((y,j)=>{y.firstElementChild.innerHTML=`<path d="${D[j].a}" class="ar"/><path d="${D[j].l}" class="li"/><path d="${D[j].w}" class="mu"/>`});pronto=true}).catch(()=>{});
 const posa=()=>{Y.forEach((m,j)=>{m.style.opacity=+(j===k);m.style.clipPath='';m.style.zIndex=0});f.style.opacity=0};posa();
 const va=z=>{if(z===k)return;const g=++giro;if(corre)posa();const da=k,fil=pi||(s.matches('.dgn')&&!(da&&z)),dia=!pi&&fil;k=z;B.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));if(calmo)return posa();corre=true;const ms=pi?1500:fil?1700:2600;Y[z].style.zIndex=1;Y[z].style.opacity=+fil;f.style.opacity=+fil;let t0=0;
  const u=t=>{if(g!==giro||!s.isConnected)return;t0=t0||t;const p=Math.min(1,(t-t0)/ms),e=p*p*(3-2*p);if(!fil)Y[z].style.opacity=e;else if(dia){const x=e*114,y=x-14;Y[z].style.clipPath=`polygon(-1% 0,${x}% 0,${y}% 100%,-1% 100%)`;f.style.clipPath=`polygon(${x}% 0,calc(${x}% + 8px) 0,calc(${y}% + 8px) 100%,${y}% 100%)`}else{const y=100-e*100;/* le piante salgono di piano: il filo va dal basso verso l'alto */Y[z].style.clipPath=`inset(${y}% 0 0 0)`;f.style.clipPath=`inset(calc(${y}% - 5px) 0 calc(${100-y}% - 4px) 0)`}if(p<1)requestAnimationFrame(u);else{posa();corre=false}};u(performance.now())};
 const scegli=j=>{tocco=true;va(j)};B.forEach((b,j)=>{b.addEventListener('click',()=>scegli(j));sopra(b,()=>scegli(j))});q.addEventListener('click',()=>scegli((k+1)%Y.length));
 new IntersectionObserver(e=>{vista=e[e.length-1].isIntersecting},{threshold:.45}).observe(q);if(calmo)return;
 let n=0;const t=setInterval(()=>{if(!s.isConnected||tocco||k===Y.length-1)return clearInterval(t);if(!vista||document.hidden||corre||!pronto||!suoTurno(s)){n=0;return}if(++n>=(pi?16:14)){n=0;va(k+1)}},200)});
