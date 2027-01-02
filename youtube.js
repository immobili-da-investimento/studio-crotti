// I filmati del sito partono da soli e muti. Il pulsante con l'altoparlante, sotto al filmato, passa alla versione con il suono
// sul canale YouTube dello studio (si carica solo dopo il tocco). Alla fine, o ritoccandolo, torna il filmato del sito.
const TUBO={},tubo=()=>'',tuboFerma=R=>R.querySelectorAll('[data-yt] iframe').forEach(f=>f.remove());
const ALTO=on=>`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="#000"/>${on?'<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>`;
const tuboAvvia=R=>setTimeout(()=>R.querySelectorAll('[data-yt]').forEach(b=>{if(b.querySelector('.mus'))return;const id=b.dataset.yt,H='https://www.youtube-nocookie.com',v=b.querySelector('video'),m=document.createElement('button'),it=L==='it';let f=null,t1=0,t2=0,t3=0,visto=false;
 m.type='button';m.className='mus';const segna=on=>{m.innerHTML=ALTO(on);m.setAttribute('aria-pressed',on);m.setAttribute('aria-label',on?(it?'Spegni il suono':'Turn sound off'):(it?'Accendi il suono':'Turn sound on'))};segna(false);(b.querySelector('.cvb')||b).append(m);
 const di=(func,args=[])=>f&&f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:'command',func,args}),H);
 const via=()=>{clearInterval(t1);clearTimeout(t2);clearTimeout(t3);removeEventListener('message',senti);if(f)f.remove();f=null;visto=false;b.classList.remove('va','at');segna(false);delete v.dataset.fermo;if(v.isConnected&&!matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().catch(()=>{})};
 const mostra=()=>{if(visto||!f)return;visto=true;clearTimeout(t2);v.dataset.fermo=1;v.pause();b.classList.remove('at');b.classList.add('va')};
 // video bloccato in quel paese: il pulsante sparisce e resta il filmato del sito
 const no=()=>{via();m.remove()};
 const senti=e=>{if(!f||!f.isConnected){removeEventListener('message',senti);return}if(e.source!==f.contentWindow||e.origin!==H)return;let q;try{q=JSON.parse(e.data)}catch(_){return}
  if(q.event==='onError')return no();const i=q.info;if(i&&i.videoData&&i.videoData.errorCode)return no();const s=i&&typeof i==='object'?i.playerState:q.event==='onStateChange'?i:undefined;if(typeof s!=='number')return;clearInterval(t1);
  if(s===1)mostra();else if(s===0&&visto)via()};
 m.addEventListener('click',()=>{if(f)return via();segna(true);b.classList.add('at');f=document.createElement('iframe');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title='Video: '+(v.getAttribute('aria-label')||'');
  f.src=`${H}/embed/${id}?enablejsapi=1&autoplay=1&controls=0&playsinline=1&rel=0&iv_load_policy=3&hl=${L}&origin=${encodeURIComponent(location.origin)}`;addEventListener('message',senti);
  f.addEventListener('load',()=>{let n=0;t1=setInterval(()=>{if(!f||n++>24)return clearInterval(t1);f.contentWindow.postMessage(JSON.stringify({event:'listening',id}),H);di('addEventListener',['onError']);di('addEventListener',['onStateChange'])},250);t3=setTimeout(()=>{if(!visto)di('playVideo')},900);
   // iPhone vuole un tocco sul lettore, quindi li' lo si mostra comunque; altrove si vede solo quando suona davvero, se no si rinuncia
   t2=matchMedia('(pointer:coarse)').matches?setTimeout(mostra,3500):setTimeout(()=>{if(!visto)via()},15000)});const mis=()=>{if(!f)return;const w=v.clientWidth,h=v.clientHeight,q=v.width===v.height?1:16,W=Math.floor(w/q)*q,A=W*(q===1?1:9/16);Object.assign(f.style,{aspectRatio:'auto',width:W+'px',height:A+'px',left:(w-W)/2+'px',top:(h-A)/2+'px'})};/* misure intere: cosi' YouTube non aggiunge fili neri ai bordi */mis();addEventListener('resize',mis);b.append(f)});
 b.querySelectorAll('.cvb button:not(.mus)').forEach(q=>q.addEventListener('click',()=>{if(f)via()}))}),0);
