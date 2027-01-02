// Foto fatte dalla stessa inquadratura: una scena sola che cambia da se' o toccando i nomi. [numero della foto, italiano, inglese]
const VISTE={
plus:[[1],[3],[5]],'cognac-v-s-o-p':[[1]], // si vedono nel filmato dei cassetti
barcaggio:[[25,'Chiuso','Closed'],[26,'Aperto','Open']],
shepherd:[[6,'Chiuso','Closed'],[4,'Aperto','Open']],
'verba-volant':[[2,'Stilografica','Fountain pen'],[4,'Roller','Rollerball'],[3,'A sfera','Ballpoint']],
'tft-fiat-500':[[1,'Turbo','Turbo'],[2,'Eco index','Eco index'],[3,'Gas','Gas'],[4,'Fari','Headlamps'],[5,'Orologio','Clock'],[6,'Pneumatici','Tyres']]};
const inVista=(p,n)=>(VISTE[p[0]]||[]).some(v=>n===p[0]+'-'+v[0]);
const viste=(p,solo)=>{if(p[0]==='plus')return cassetti();if(p[0]==='cognac-v-s-o-p')return bottiglie(p);if(p[0]==='sit-stand'&&!solo)return scrivania()+siedi();const v=VISTE[p[0]];return v?`<section class="cvv vla" data-v><div class="cvs${v.every(x=>grande(p[0]+'-'+x[0]))?' gv':''}">${v.map((x,k)=>`<img class="nz${k?'':' on'}" src="img/${p[0]}-${x[0]}.jpg?v=38911f"${insieme(p[0]+'-'+x[0]).replace(/sizes="[^"]*"/,'sizes="100vw"')} width="1600" height="1004" alt="${p[1]}, ${x[L==='it'?1:2]}"${k?' loading="lazy"':''}>`).join('')}</div><div class="cvb">${v.map((x,k)=>`<button type="button" aria-pressed="${!k}">${x[L==='it'?1:2]}</button>`).join('')}</div></section>`:''};
const visteAvvia=R=>R.querySelectorAll('[data-v]').forEach(s=>{const I=[...s.querySelectorAll('img')],B=[...s.querySelectorAll('button')];let k=0,tocco=false,vista=false;
 const va=n=>{const c=k;k=(n+I.length)%I.length;if(c===k)return;I.forEach((m,j)=>{m.classList.toggle('on',j===k);m.classList.toggle('era',j===c)});B.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))};
 B.forEach((b,j)=>b.addEventListener('click',()=>{tocco=true;va(j)}));s.querySelector('.cvs').addEventListener('click',()=>{tocco=true;va(k+1)});
 new IntersectionObserver(e=>vista=e[e.length-1].isIntersecting,{threshold:.4}).observe(s.querySelector('.cvs'));if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 let n=0;const t=setInterval(()=>{if(!s.isConnected||tocco){clearInterval(t);return}if(!vista||document.hidden||!suoTurno(s)){n=0;return}if(++n>=(I.length>3?10:13)){n=0;va(k+1);if(!k)passaTurno(s)}},200)});
