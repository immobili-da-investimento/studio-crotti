// MARCHI CITATI NEI TESTI: la prima volta che un nome compare in un progetto diventa un link al sito dell'azienda.
// Per aggiungerne uno basta una riga: [['modi in cui e' scritto', …], indirizzo]
const MARCHI=[
[['Cassina'],'https://www.cassina.com/'],[['Flexform'],'https://www.flexform.it/'],[['Flos'],'https://flos.com/'],[['Artemide'],'https://www.artemide.com/'],[['LAGO'],'https://www.lago.it/'],[['Rimadesio'],'https://www.rimadesio.it/'],
[['SBANG WATCH'],'https://sbangwatch.com/'],[['I3P'],'https://www.i3p.it/'],[['TOOA'],'https://www.tooa.com/'],[['APE PIAGGIO','APE Piaggio','Ape Piaggio','Piaggio APE','Piaggio Ape','PIAGGIO APE','Piaggio','PIAGGIO'],'https://www.piaggiogroup.com/'],
[['SOUND FIDELITY'],'https://www.soundfidelity.it/'],[['Agricooltur®','Agricooltur'],'https://www.agricooltur.it/'],[['DANISI ENGINEERING'],'https://www.danisieng.com/'],
[['NINER BIKES','NINER','Niner'],'https://www.ninerbikes.eu/'],[['VIRAL BIKES'],'https://viral.bike/'],[['IDITAROD TRAIL INVITATIONAL'],'https://itialaska.com/'],
[['HENNESSY'],'https://www.hennessy.com/en-int'],[['CHRIS BANGLE ASSOCIATES'],'https://www.chrisbangleassociates.com/'],[['Saint-Gobain'],'https://www.saint-gobain.com/en'],
[['AURORA'],'https://www.aurorapen.it/'],[['IED'],'https://www.ied.it/'],[['BRIONVEGA'],'https://www.brionvega.com/'],[['LAVAZZA'],'https://www.lavazza.it/it'],[['TECNO'],'https://www.tecnospa.com/'],
[['PININFARINA EXTRA','PININFARINA'],'https://pininfarina.it/it'],[['HINES'],'https://hinesad.com/'],[['NUTELLA FERRERO','FERRERO','Ferrero'],'https://www.ferrero.it/'],[['NUTELLA','Nutella'],'https://www.nutella.com/'],[['INTERNI'],'https://www.internimagazine.it/'],
[['Luci d’Artista'],'https://www.lucidartistatorino.org/'],[['RIDISEGNO'],'https://www.ridisegno.it/'],
[['FRESCO CYCLES'],'https://www.facebook.com/frescocycles'],[['COLUMBUS'],'https://www.columbustubi.com/'],[['DEDACCIAI'],'https://www.dedacciai.com/'],[['BAM EUROPE'],'https://bameurope.it/'],
[['GTT'],'https://www.gtt.to.it/'],[['KITELOOSE'],'https://www.facebook.com/kiteloose/'],[['KUROSHIRO'],'https://www.raceware.it/kuroshiro-bike/'],[['RACEWARE'],'https://www.raceware.it/'],[['LOCOMOTIVE CYCLES'],'https://www.locomotivecycles.com/'],
[['Magneti Marelli'],'https://www.marelli.com/'],[['REIKON'],'https://reikon.it/'],[['Technogym','TECHNOGYM'],'https://www.technogym.com/it-IT/'],[['ZEHUS'],'https://www.zehus.it/'],[['Borromeo &amp; De Silva','Borromeo & De Silva'],'https://borromeodesilva.it/'],
[['SUPERNOVA'],'https://supernova-lights.com/'],[['SHIMANO'],'https://bike.shimano.com/'],[['GATES CARBON DRIVE'],'https://www.gatescarbondrive.com/'],
[['CioccolaTò'],'https://turismotorino.org/visit/events/big-events/cioccola-to-torino-the-chocolate-festival'],[['Eurochocolate'],'https://www.eurochocolate.com/'],[['Oktoberfest'],'https://www.oktoberfest.de/']];
const NOMI=MARCHI.flatMap(([n,u],k)=>n.map(x=>[x,u,k])).sort((a,b)=>b[0].length-a[0].length),CERCA=new RegExp('(?<![\\w“])('+NOMI.map(x=>x[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\w])','g');
const collega=(h,visti=new Set())=>{let dentro=0;return h.split(/(<[^>]*>)/).map(p=>{if(p[0]==='<'){if(/^<a[\s>]/.test(p))dentro=1;else if(p==='</a>')dentro=0;return p}
 return dentro?p:p.replace(CERCA,m=>{const x=NOMI.find(n=>n[0]===m);if(visti.has(x[2]))return m;visti.add(x[2]);return `<a class="mk" href="${x[1]}" target="_blank" rel="noopener">${m}</a>`})}).join('')};
for(const t of Object.values(TESTI))for(const l of ['it','en']){const v=new Set();for(const k of ['a','b'])if(t[l]&&t[l][k])t[l][k]=collega(t[l][k],v)}
for(const l of ['it','en'])PERCHE[l].fp=collega(PERCHE[l].fp);
