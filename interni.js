// Due case di Torino: La scala sospesa (facciata, soggiorno, mansarda) e Casa a colori. Foto dello studio, prospetto dalla tavola originale.
const SCALA={
it:{T:[['Dal disegno al colore','Una villetta a Torino con la facciata da rifare. I colori si scelgono sul disegno, uno per ogni parte: muri, cornici, balcone, fregi e ferro.'],
['Prima e dopo','Trascina: la stessa facciata, prima e dopo i lavori.'],
['La scala sospesa','Dentro, una scala di legno sale dal soggiorno alla mansarda. I gradini escono dal muro, senza una struttura in vista.'],
['Grigio e pesca','In cucina i mobili sono grigio scuro e i muri color pesca. Una vetrata scorrevole la separa dal soggiorno.'],
['Foglie alle pareti','In bagno grandi foglie disegnate vestono le pareti. Il resto è semplice: legno, bianco, vetro.'],
['Sotto il tetto','In mansarda travi e tavole sono dipinte di chiaro. Lo spazio resta aperto: il letto, la scrivania, un bagno illuminato dallo specchio.']],
f:['Linea','Colore'],a:'Prospetto della facciata',r:'Quanto si vede della facciata nuova'},
en:{T:[['From drawing to colour','A small house in Turin with a façade to restore. The colours are chosen on the drawing, one for each part: walls, mouldings, balcony, friezes and ironwork.'],
['Before and after','Drag: the same façade, before and after the works.'],
['The floating staircase','Inside, a timber staircase climbs from the living room to the attic. The steps come straight out of the wall, with no visible structure.'],
['Grey and peach','In the kitchen the units are dark grey and the walls peach. A sliding glass wall separates it from the living room.'],
['Leaves on the walls','In the bathroom, large drawn leaves dress the walls. The rest is simple: timber, white, glass.'],
['Under the roof','In the attic, beams and boards are painted in a pale colour. The space stays open: the bed, the desk, a bathroom lit by its mirror.']],
f:['Line','Colour'],a:'Elevation of the façade',r:'How much of the new façade is shown'}};
const tcy=([h,x])=>`<div class="cy"><p><b class="ho">${h}</b>${x}</p></div>`;
const scalaPag=(p,im,ti='')=>{const c=SCALA[L],t=c.T.map(tcy),n=k=>`img/la-scala-sospesa-${k}.jpg?v=38911f`,F=(k,q='sx-g')=>`<div class="${q}">${im('la-scala-sospesa-'+k)}</div>`;
 return `${PIENA(im,'la-scala-sospesa-3',2200)}
<div class="sos sa1"><div class="sx-g">${anima('facS1',c.a)}</div>${ti?`<div class="cy">${ti}</div>`:''}${t[0]}</div>
<div class="sos sb1 cf2">${t[1]}<div class="sx-g"><div class="vd"><img class="nz" src="${n('p')}" alt="" width="1629" height="1270"><img class="nz su" src="${n('d')}" alt="${c.T[1][0]}" width="1629" height="1270"><i></i><input type="range" min="0" max="100" value="0" step=".5" aria-label="${c.r}"></div></div></div>
<div class="sos sa1 sbl">${F(1)}${t[2]}</div>
<div class="sos sb1 sbr">${t[3]}${F(4)}</div>
${PIENA(im,'la-scala-sospesa-5',2200)}
<div class="sos sa1 sbl">${F(7)}${t[4]}</div>
<div class="sos sd1 dub">${F(2,'d4')}${F(8,'d8')}</div>
<div class="sos nvr sbr">${t[5]}${F(11)}</div>
${PIENA(im,'la-scala-sospesa-10',2200)}`};
const COLORI={
it:{T:[['Ogni stanza ha il suo colore','Un appartamento a Torino, con i pavimenti e le porte di una volta. Il colore fa il resto: sale lungo i muri, si ferma a metà, cambia da una stanza all’altra.'],
['Blu','L’ingresso è un corridoio blu. Sul fondo il muro diventa viola e il pavimento a ottagoni accompagna fino alle altre stanze.'],
['Verde salvia','In soggiorno il verde arriva sotto il soffitto e una cornice gialla gira tutto intorno.'],
['Giallo','In sala da pranzo il giallo dei muri torna nelle tende e nelle sedie.'],
['Rosso','In camera il rosso sta in basso e il verde in alto. Lo stesso rosso arriva fino al bagno.']],n:['Blu','Verde salvia','Giallo','Rosso','Verde'],v:'Vai alla stanza: '},
en:{T:[['Every room has its colour','An apartment in Turin, with its original floors and doors. Colour does the rest: it climbs the walls, stops halfway, changes from one room to the next.'],
['Blue','The entrance is a blue corridor. At the end the wall turns purple, and the octagonal floor tiles lead on to the other rooms.'],
['Sage green','In the living room the green stops below the ceiling, and a yellow moulding runs all the way round.'],
['Yellow','In the dining room, the yellow of the walls returns in the curtains and the chairs.'],
['Red','In the bedroom, red sits below and green above. The same red reaches the bathroom.']],n:['Blue','Sage green','Yellow','Red','Green'],v:'Go to the room: '}};
const TINTE=['#4f79a6','#a3a585','#ccc086','#984339'];
const coloriPag=(p,im,ti='')=>{const c=COLORI[L],t=c.T.map(tcy),F=(k,q='sx-g')=>`<div class="${q}">${im('casa-a-colori-'+k)}</div>`;
 return `${PIENA(im,'casa-a-colori-2',2200)}<div class="sos sti">${ti?`<div class="cy">${ti}</div>`:''}${t[0]}<div class="tin">${TINTE.map((q,k)=>`<button type="button" style="background:${q}" aria-label="${c.v}${c.n[k]}"></button>`).join('')}</div></div>
<div class="sos sa1 sbl" data-st>${F(1)}${t[1]}</div>
<div class="sos sb1 sbr" data-st>${t[2]}${F(3)}</div>
<div class="sos sd1 dub" data-st>${F(5,'d4')}${F(4,'d8')}</div><div class="sos sa3">${t[3]}</div>
<div class="sos nv3 sbl">${F(8,'a')}${F(9,'b')}</div>
<div class="sos sd2 dub" data-st>${F(6,'d5')}${t[4]}${F(7,'d4')}</div>`};
const intAvvia=R=>R.querySelectorAll('.tin').forEach(s=>{const Z=[...s.closest('.vw,.cx').querySelectorAll('[data-st]')];s.querySelectorAll('button').forEach((b,k)=>b.addEventListener('click',()=>Z[k].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'center'})))});
