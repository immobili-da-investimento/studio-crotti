// ABOUT, CLIENTI, NOME, CONSULTING: i testi dello studio, in italiano e in inglese
const KEYCLIENTS=['Agricooltur','Astor City Car','Aurora','Brionvega','Sumo Design','Chris Bangle Associates','Danisi Engineering','Design Gang','Domahidy Bikes','El Ultimo Grito','Nutella Ferrero','Fresco Cycles','GTT Torino','Hugh Dutton Associates','Hennessy','IED','Kiteloose','Kuroshiro Rims','Lavazza','Locomotive Cycles','Niner Bikes','Magneti Marelli','Pininfarina Extra','Reikon Stem','SBANG Watch','Soema','Sound Fidelity','Technogym','Tecno','TOOA','Studio Rosental','Viral Bikes'];
const STUDIO={
it:{
 w:'Progetti di Architettura, Interior, Product e Temporary Design.',
 wl:'Vedi tutti i progetti', wc:'Scopri',
 lt:'Leggi tutto',
 a1:'<b>Lo Studio CROTTI è uno studio di progettazione e consulenza</b>, attivo nei settori Architettura, Interior, Product e Temporary Design.',
 a4:'<span class="mta">Nato dall’idea di <b>Maria Vittoria Braga Crotti di Costigliole, architetto</b>, e <b>Andrea Murer</b>, <b>industrial designer</b>, lo studio collabora con realtà che operano in diversi ambiti, entrando rapidamente in sintonia e apportando soluzioni innovative. Trasferisce competenze maturate in altri settori a beneficio dell’intero processo progettuale.</span> <span class="mta">Libero dalle logiche interne aziendali, propone nuove chiavi di lettura, tecnologie e metodi non convenzionali, per costruire meglio un edificio come per produrre meglio un oggetto. Dispone di un network eterogeneo e qualificato, in grado di gestire ogni fase del progetto, dalla concezione alla realizzazione.</span>',
 a5:'Laureata in architettura al Politecnico di Torino e iscritta all’Ordine degli Architetti, segue le opere dal progetto al cantiere: direzione dei lavori, contabilità e sicurezza. Ha lavorato su case, palazzi, facciate, ristoranti e spazi pubblici.',
 a6:'Diplomato in disegno industriale allo IED, dove ha poi insegnato, arriva da una lunga esperienza in architettura e interior. Ha un master ed è stato membro della delegazione ADI per il Piemonte e la Valle d’Aosta. Segue ogni prodotto dalla ricerca ai brevetti, fino alla realizzazione: biciclette, orologi, mobili, padiglioni.',
 yt:'no dogma', y1:'Perché il nostro approccio è sempre un po’ fuori dagli schemi, “out of the box”.',
 y2:'Un palazzo, un mobile, una bicicletta e un padiglione sembrano mestieri diversi. Per noi è lo stesso: quello che si impara in un campo aiuta a risolvere un problema in un altro.',
 y3:'La scatola la conosciamo bene: budget, norme, tempi, materiali. Ci lavoriamo dentro ogni giorno. Prima però ne usciamo, guardiamo il progetto da un’altra parte e ripartiamo dalle domande semplici: a cosa serve, chi lo userà, come si costruisce.',
 kt:'Le nostre competenze',
 k:[['Architettura','studi di fattibilità, progetto, restauro, facciate'],['Cantiere','direzione dei lavori, contabilità, sicurezza'],['Interior','case, luoghi di lavoro, negozi, hotel e ristoranti'],['Product','ricerca, disegno, ingegnerizzazione, brevetti, packaging'],['Temporary','architetture temporanee, allestimenti, eventi'],['Comunicazione','grafica, marchi, siti web, app, animazione 3D']],
 nf:'Nessun dogma.',
 c1:'Prima ascoltiamo. Poi andiamo a vedere. Solo dopo disegniamo.',
 c2:'Lo Studio CROTTI lavora come uno studio tradizionale: riceve in sede e va a trovare i clienti. Vedere di persona un luogo, un’azienda o un prodotto è il modo migliore per capire da dove partire. Da lì il progetto cresce insieme al cliente, passo dopo passo.',
 c3:'A questo si aggiunge la consulenza. Mettiamo la nostra esperienza al servizio delle aziende, lavorando anche da loro, accanto a chi ci lavora ogni giorno. Chi arriva da fuori vede quello che da dentro non si nota più.',
 mt:'La consulenza può essere',
 m:[['Occasionale','ad esempio per un concorso di idee'],['Periodica, “part time”','con incontri programmati'],['A progetto, “full time”','affiancando l’azienda per il periodo concordato']]},
en:{
 w:'Architecture, Interior, Product and Temporary Design projects.',
 wl:'See all projects', wc:'Discover',
 lt:'Read more',
 a1:'<b>Studio CROTTI is a design and consultancy studio</b>, specializing in Architecture, Interior, Product, and Temporary Design.',
 a4:'<span class="mta">Founded by <b>Maria Vittoria Braga Crotti di Costigliole, architect</b>, and <b>Andrea Murer</b>, <b>industrial designer</b>, the studio collaborates with companies across various sectors, quickly establishing synergy and offering innovative solutions. It applies skills and expertise gained in other fields to enrich the entire design process.</span> <span class="mta">Free from internal company dynamics, it brings fresh perspectives and unconventional technologies and methods, to construct a building better just as to manufacture an object better. It relies on a diverse and highly qualified network capable of managing every stage of a project, from concept to completion.</span>',
 a5:'A graduate in architecture from the Politecnico di Torino and a registered architect, she follows each work from design to building site: works supervision, accounting and safety. She has worked on homes, apartment buildings, façades, restaurants and public spaces.',
 a6:'A graduate in industrial design from IED, where he later taught, he comes from long experience in architecture and interiors. He holds a master’s and was a member of the ADI delegation for Piedmont and Aosta Valley. He follows every product from research to patents, through to production: bicycles, watches, furniture, pavilions.',
 yt:'no dogma', y1:'Because our approach is always a little “out of the box”.',
 y2:'A building, a piece of furniture, a bicycle and a pavilion look like different trades. To us they are the same one: what you learn in one field helps solve a problem in another.',
 y3:'We know the box well: budgets, regulations, deadlines, materials. We work inside it every day. But first we step out, look at the project from another side and start again from the simple questions: what it is for, who will use it, how it is built.',
 kt:'What we can do',
 k:[['Architecture','feasibility studies, design, restoration, façades'],['Building site','works supervision, accounting, safety'],['Interior','homes, workplaces, shops, hotels and restaurants'],['Product','research, design, engineering, patents, packaging'],['Temporary','temporary architecture, installations, events'],['Communication','graphics, branding, websites, apps, 3D animation']],
 nf:'No dogmas.',
 c1:'First we listen. Then we go and see. Only then do we draw.',
 c2:'Studio CROTTI works as a traditional practice: we receive clients at our office and we go to visit them. Seeing a place, a company or a product in person is the best way to understand where to start. From there the project grows together with the client, step by step.',
 c3:'Consultancy comes on top of this. We put our experience at the service of companies, also working on their premises, next to the people who work there every day. Someone from outside sees what those inside no longer notice.',
 mt:'Consultancy can be',
 m:[['Occasional','for example for an idea competition'],['Periodic, “part time”','with scheduled meetings'],['Project-based, “full time”','working alongside the company for the agreed period']]}
};

// Siti dei clienti: chi non e' in questo elenco resta come nome, senza link
const CLIENTILINK={
'Agricooltur':'https://www.agricooltur.it/','Aurora':'https://www.aurorapen.it/','Brionvega':'https://www.brionvega.com/','Chris Bangle Associates':'https://www.chrisbangleassociates.com/','Danisi Engineering':'https://www.danisieng.com/','Domahidy Bikes':'https://www.facebook.com/domahidydesigns/','Nutella Ferrero':'https://www.ferrero.it/','GTT Torino':'https://www.gtt.to.it/','Hugh Dutton Associates':'https://www.hda-paris.com/','Hennessy':'https://www.hennessy.com/en-int','IED':'https://www.ied.it/','Lavazza':'https://www.lavazza.it/it','Locomotive Cycles':'https://www.locomotivecycles.com/','Niner Bikes':'https://www.ninerbikes.eu/','Magneti Marelli':'https://www.marelli.com/','Pininfarina Extra':'https://pininfarina.it/it','SBANG Watch':'https://sbangwatch.com/','Soema':'https://soema.it/','Sound Fidelity':'https://www.soundfidelity.it/','Technogym':'https://www.technogym.com/it-IT/','Tecno':'https://www.tecnospa.com/','TOOA':'https://www.tooa.com/','Viral Bikes':'https://viral.bike/','Fresco Cycles':'https://www.facebook.com/frescocycles/','Kiteloose':'https://www.facebook.com/kiteloose/','Kuroshiro Rims':'https://www.raceware.it/kuroshiro-bike/','Reikon Stem':'https://reikon.it/','Design Gang':'https://www.designgang.net/design/','El Ultimo Grito':'https://elultimogrito.website/'};
