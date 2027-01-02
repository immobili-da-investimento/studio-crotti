// Scheda di Wonder Ville: il container da aprire a mano e una sezione per ogni edificio.
const WONDER={
it:{h:'Aprilo tu',p:'Trascina il cursore: il container diventa una casa. Dal vero basta girare una manovella.',s:[
 ['casa','La Casa','In una sagra è un’osteria, in una fiera una sala per incontri, laboratori e spettacoli. In un villaggio natalizio, per esempio, diventa la Casa di Babbo Natale. Tre moduli, circa 45 metri quadrati, e una torre alta 8,70 metri. Il tetto è ripiegato nel modulo centrale: le due falde escono, ruotano e si chiudono sul colmo. A fine evento la sequenza si inverte e tutto rientra nel container.'],
 ['fabbrica','La Fabbrica','È lo spazio per stare in tanti: un mercato coperto, un birrificio, una sala da ballo, una mostra. A Natale, per esempio, diventa la fabbrica dei giocattoli. Si parte da tre moduli e si può raddoppiare a sei. Con le falde si alza anche il lucernario a tutta lunghezza.'],
 ['posta','La Posta','È l’edificio che accoglie. Può essere la biglietteria di un festival, il punto informazioni di una fiera, una bottega di prodotti locali o una cioccolateria. In un villaggio natalizio, per esempio, è l’ufficio dove si spediscono le letterine. È il più piccolo: due moduli, circa 30 metri quadrati, e la stessa torre della Casa. Qui la falda si apre in due tempi, prima si alza e poi si allunga fino al colmo.']]},
en:{h:'Open it yourself',p:'Drag the slider: the container becomes a house. In reality, all it takes is turning a crank.',s:[
 ['casa','The House','At a food fair it is an inn, at a trade fair a room for talks, workshops and shows. In a Christmas village, for example, it becomes Santa’s House. Three modules, about 45 square metres, and a tower 8.70 metres high. The roof is folded inside the central module: the two pitches come out, rotate and close at the ridge. When the event is over the sequence is reversed and everything goes back into the container.'],
 ['fabbrica','The Factory','It is the space for large groups: a covered market, a brewery, a dance hall, an exhibition. At Christmas, for example, it becomes the toy factory. It starts from three modules and can double to six. The full-length skylight rises together with the roof.'],
 ['posta','The Post Office','It is the building that welcomes people. It can be the ticket office of a festival, the information point of a fair, a shop for local products or a chocolate shop. In a Christmas village, for example, it is where letters to Santa are sent. It is the smallest one: two modules, about 30 square metres, and the same tower as the House. Here the roof opens in two steps: first it lifts, then it extends to the ridge.']]}};
// Perche' conviene: il confronto dei tempi, i vantaggi, le feste
const PERCHE={
it:{t:'Settimane contro giorni',c:[['Una struttura tradizionale','tre o quattro settimane',28],['Wonder Ville','uno o due giorni',2]],v:[
 ['Viaggia su camion normali','Era questa la sfida. Chiuso, ogni modulo resta dentro la sagoma limite: parte su un comune camion con rimorchio, senza bisogno di trasporti eccezionali.'],
 ['Si apre con una manovella','Tetto, falde e aggetti si muovono girando una manovella, a mano e senza fatica, oppure con un normale avvitatore elettrico. Non servono montatori esperti.'],
 ['Arriva già arredato','Pareti, luci, arredi e scenografie si preparano in laboratorio, con calma e al coperto. In piazza non resta niente da costruire.'],
 ['Si attacca alla corrente','Gli impianti sono già dentro, completi. All’arrivo si fa un solo collegamento: quello alla rete elettrica.'],
 ['Cambia festa in poco tempo','Le scenografie interne si sostituiscono facilmente. A dicembre è la Casa di Babbo Natale, in autunno una birreria, a febbraio una cioccolateria.'],
 ['Si compra o si affitta','Un Comune o un organizzatore può gestirlo in autonomia, anno dopo anno, oppure prenderlo a noleggio solo per i giorni dell’evento.']],
 f:'Feste brevi, cantieri lunghi',fp:'A Torino CioccolaTò dura cinque giorni, a Perugia Eurochocolate ne dura dieci. A Monaco, per i sedici giorni dell’Oktoberfest, si lavora dodici settimane. Più la festa è corta, più conta il tempo per montarla: ogni giorno di cantiere in meno è un giorno di piazza restituito alla città.'},
en:{t:'Weeks versus days',c:[['A traditional structure','three or four weeks',28],['Wonder Ville','one or two days',2]],v:[
 ['It travels on ordinary trucks','This was the challenge. Once closed, each module stays within standard road limits: it leaves on an ordinary truck and trailer, with no need for oversize transport.'],
 ['It opens with a crank','Roof, pitches and overhangs move by turning a crank, effortlessly by hand, or with an ordinary electric screwdriver. No expert fitters needed.'],
 ['It arrives already furnished','Walls, lights, furniture and scenery are prepared in the workshop, unhurried and under cover. In the square there is nothing left to build.'],
 ['It just plugs in','All the systems are already inside, and complete. On arrival there is one connection to make: the one to the power supply.'],
 ['It changes event in no time','The interior scenery is easy to replace. In December it is Santa’s House, in autumn a beer hall, in February a chocolate shop.'],
 ['Buy it or rent it','A city or an organiser can run it independently, year after year, or rent it just for the days of the event.']],
 f:'Short events, long building sites',fp:'In Turin CioccolaTò lasts five days, in Perugia Eurochocolate lasts ten. In Munich, twelve weeks of work go into the sixteen days of Oktoberfest. The shorter the event, the more set-up time matters: every day less of building site is a day of public square given back to the city.'}};
const perche=()=>{const w=PERCHE[L];return `<section class="wq"><h3>${w.t}</h3>${w.c.map(([a,b,n],k)=>`<div class="wr${k?' si':''}"><p><b>${a}</b> ${b}</p><div aria-hidden="true">${'<i></i>'.repeat(n)}</div></div>`).join('')}</section>`};
const vantaggi=(a,b)=>`<section class="wz">${PERCHE[L].v.slice(a,b).map(([h,p])=>`<div><h4>${h}</h4><p>${p}</p></div>`).join('')}</section>`;
const wonder=(L,im)=>{const w=WONDER[L],I=(c,...n)=>`<div class="wi w${c}">${n.map(k=>im('wonder-ville-'+k)).join('')}</div>`,
 vi=(f,t)=>`<figure class="wf"><video playsinline muted loop preload="none" poster="video/wonder-ville-${f}.jpg?v=1cfc88"${sotto('wonder-ville-'+f,'9bc1cb')} width="1280" height="720" aria-label="Video: ${t}"><source src="video/${vfile('wonder-ville-'+f)}.mp4?v=9bc1cc" type="video/mp4"></video></figure>`,
 bl=(c,[f,t,p],e='')=>`<section class="wb ${c}"><div class="wv"><h3>${t}</h3><p>${p}</p>${e}</div>${vi(f,t)}</section>`;
 return perche()+vantaggi(0,3)+`<section class="wv"><h3>${w.h}</h3><p>${w.p}</p><div class="wa"><canvas width="1040" height="585" aria-hidden="true"></canvas><input type="range" min="0" max="59" value="0" step="1" aria-label="${w.h}"></div></section>`+
 bl('a',w.s[0])+I('k',6,2)+I('x',3,7)+vantaggi(3,6)+bl('b',w.s[1])+I('k',11,1)+I('y',10,4)+`<section class="wv"><h3>${PERCHE[L].f}</h3><p>${PERCHE[L].fp}</p></section>`+bl('c',w.s[2],im('wonder-ville-8'))+`<div class="wg">${vi('giorno','Wonder Ville')}</div>`};
const wonderAvvia=d=>{const c=d.querySelector('.wa canvas'),r=d.querySelector('.wa input');if(!c)return;const x=c.getContext('2d'),F=[];let toccato=false,v=0;
 const dis=()=>{const n=+r.value;let i=F[n];if(!(i&&i.complete&&i.naturalWidth))i=F.slice(0,n+1).reverse().find(q=>q&&q.complete&&q.naturalWidth);if(i)x.drawImage(i,0,0,1040,585);r.style.setProperty('--v',n/59*100+'%')};
 const carica=()=>{if(F.length)return;for(let k=0;k<60;k++){const i=new Image();i.onload=()=>{if(k<=+r.value)dis()};i.src=`video/apri/${String(k).padStart(2,'0')}.webp`;F.push(i)}};
 r.addEventListener('input',()=>{toccato=true;dis()});
 // si trascina anche direttamente sul disegno
 let da=null;c.addEventListener('pointerdown',e=>{toccato=true;da=[e.clientX,+r.value];c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(!da)return;r.value=Math.round(da[1]+(e.clientX-da[0])/c.clientWidth*75);dis()});['pointerup','pointercancel'].forEach(q=>c.addEventListener(q,()=>da=null));
 // la prima volta si apre appena da solo, per far capire che si muove
 const invito=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now(),a=()=>{if(toccato||!c.isConnected)return;const u=(performance.now()-t0)/3200;if(u>=1){r.value=0;dis();return}r.value=Math.round(Math.sin(u*Math.PI)*26);dis();requestAnimationFrame(a)};setTimeout(a,500)};
 new IntersectionObserver((e,o)=>{if(!e[e.length-1].isIntersecting)return;carica();if(e[e.length-1].intersectionRatio>.6){o.disconnect();invito()}},{rootMargin:'0px',threshold:[0,.65]}).observe(c)};
