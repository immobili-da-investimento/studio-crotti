// NUOVE ARCHITETTURE: Cortile GTT, Casa con le Volte, RSA Bauducchi, Center Garden.
// Per ogni progetto: i testi [titolo, testo] nelle due lingue e le righe della pagina.
// Una riga e' [classe, ...pezzi]: un numero e' una foto (con la sua colonna), 't0' e' il primo testo.
const NUOVI={
'cortile-gtt':{
it:[['Un cortile da attraversare','Lo spazio esterno di una sede GTT diventa un percorso: pavimentazione chiara, panche, fioriere in legno, un totem all’ingresso.'],
['Una galleria lungo il muro','I rampicanti salgono sul muro e formano una pergola. Tra una pianta e l’altra, le fotografie dei tram, dei bus e della metropolitana.'],
['L’atrio','Dentro, pareti grigie, luci tonde nel soffitto e il marchio ben visibile accanto alla portineria. Una scala larga sale alla sala d’attesa.']],
en:[['A courtyard to walk through','The outdoor space of a GTT building becomes a path: pale paving, benches, timber planters, a totem at the entrance.'],
['A gallery along the wall','Climbing plants cover the wall and form a pergola. Between one plant and the next are photographs of trams, buses and the metro.'],
['The entrance hall','Inside there are grey walls, round lights in the ceiling and the logo in clear view beside the reception desk. A wide staircase leads up to the waiting area.']],
r:[['P','1',1433],['sot','t0'],['sb1 sbr','t1','7 sx-g'],['duo dub','5 d5','6 d7','t2']]},
'casa-con-le-volte':{
it:[['Le volte restano','Un appartamento con i soffitti a volta. Pareti e pavimenti sono chiari; il colore arriva dagli arredi: il verde delle sedie, il blu del divano e del tappeto.'],
['La casa dall’alto','L’ingresso è al centro. Da un lato il salotto con la grande vetrata e la scala, dall’altro la sala da pranzo, la camera e il bagno con le piastrelle verdi.']],
en:[['The vaults stay','An apartment with vaulted ceilings. Walls and floors are pale; colour comes from the furniture: the green of the chairs, the blue of the sofa and the rug.'],
['The home from above','The entrance is in the middle. On one side are the sitting room, with its large window, and the staircase; on the other the dining room, the bedroom and the bathroom with green tiles.']],
r:[['P','1',1920],['sot','t0'],['#','volte'],['P','2',1920]]},
'rsa-bauducchi':{
it:[['Come un borgo','A Moncalieri, in borgata Bauducchi, una residenza sanitaria assistenziale si divide in corpi più piccoli, con i tetti in coppi e i muri in colori caldi. Da lontano sembra un gruppo di case.'],
['Il giardino che cura','Gli edifici si aprono su corti interne. Tra le due ali c’è l’«healing garden», un giardino pensato per chi ci vive. Intorno, un percorso tra gli alberi.'],
['Due camere allo specchio','Ogni camera ha due letti e il suo bagno. Tutto è disegnato per muoversi senza ostacoli: doccia a filo pavimento, corrimano, pavimento antiscivolo.'],
['La facciata','Tre piani, intonaco e zoccolo in pietra. I parapetti di metallo lasciano le finestre alte fino a terra.']],
en:[['Like a village','In Moncalieri, in the hamlet of Bauducchi, a nursing home is divided into smaller buildings, with tiled roofs and walls in warm colours. From a distance it looks like a group of houses.'],
['A healing garden','The buildings open onto inner courtyards. Between the two wings is the healing garden, designed for the people who live there. Around it, a path runs among the trees.'],
['Two mirrored rooms','Every room has two beds and its own bathroom. Everything is drawn for moving without obstacles: a level-access shower, handrails, non-slip flooring.'],
['The façade','Three floors, plaster and a stone base. Metal railings allow the windows to reach the floor.']],
r:[['P','3',1940],['sa1 sbl','1 sx-g','t0'],['sb1 sbr','t1','2 sx-g'],['#','rsa'],['sa1','6 sx-g','t3'],['sb1','t2','5 sx-g'],['P','4',1940]]},
'center-garden':{
it:[['Un vivaio che è anche un parco','Proposta per un centro florovivaistico a Moncalieri. Intorno alle serre ci sono un laghetto, i giardini dimostrativi, un’area giochi e una per i daini. Una pista ciclopedonale segue il corso d’acqua.'],
['Le serre','Una fila di tetti trasparenti, con travi in legno lamellare. Teli scorrevoli all’esterno regolano la luce. Verso il parcheggio, i portici hanno il tetto rosso.'],
['Un colore per ogni reparto','La pianta divide il centro in zone: la serra calda, l’arredo giardino, l’emporio, gli animali, il bio. Si entra e si esce dal portico, passando dalle casse.']],
en:[['A nursery that is also a park','A proposal for a garden centre in Moncalieri. Around the greenhouses there are a pond, demonstration gardens, a play area and one for fallow deer. A foot and cycle path follows the stream.'],
['The greenhouses','A row of transparent roofs, with laminated timber beams. Sliding outdoor screens control the light. Towards the car park, the porches have red roofs.'],
['One colour for each department','The plan divides the centre into zones: the heated greenhouse, garden furniture, the general store, pets, organic products. You enter and leave through the porch, past the tills.']],
r:[['P','2',2000],['sa1 sbl','1 sx-g','t0'],['#','garden'],['P','3',2000],['sot','t1']]}
};
const nuovo=(p,im,ti='')=>{const n=NUOVI[p[0]],t=n[L].map(tcy),F=(k,q)=>`<div class="${q}">${im(p[0]+'-'+k)}</div>`;
 const righe=n.r.map(([c,...z],j)=>c==='#'?torre(z[0]):c==='P'?PIENA(im,p[0]+'-'+z[0],z[1]):c==='P@'?`<div class="sos sl3 pan">${anima(z[0],n[L][0][0])}</div>`:`<div class="sos ${c}">${z.map(x=>x[0]==='@'?`<div class="sx-g">${anima(x.slice(1),n[L][0][0])}</div>`:x[0]==='t'?(x==='t0'?TIT(ti):'')+t[+x[1]]:F(...x.split(' '))).join('')}</div>`).join('');
 return righe+(n.link?`<div class="sos nvl"><p><a href="${n.link[0]}" target="_blank" rel="noopener">${n.link[L==='it'?1:2]}</a></p></div>`:'')};
