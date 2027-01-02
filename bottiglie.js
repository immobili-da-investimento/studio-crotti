// Cognac V.S.O.P.: le tre bottiglie una sull'altra, fino a quella nuova. Stessa scala, stessa base.
const bottiglie=p=>{const N=L==='it'?['Storica','Precedente','Nuova']:['Historic','Previous','New'];return `<section class="cvv" data-bo><div class="bot">${N.map((n,k)=>`<img class="nz" src="img/cognac-v-s-o-p-2${k+1}.jpg?v=38911f" srcset="img/cognac-v-s-o-p-2${k+1}.jpg?v=38911f 785w, img/g/cognac-v-s-o-p-2${k+1}.jpg?v=38911f 1256w" sizes="min(100vw,55vh)" width="785" height="1500" alt="${p[1]}, ${n}">`).join('')}</div><div class="cvb">${N.map((n,k)=>`<button type="button" aria-pressed="${k===2}">${n}</button>`).join('')}</div></section>`};
const bottAvvia=R=>R.querySelectorAll('[data-bo]').forEach(s=>{const I=[...s.querySelectorAll('img')],B=[...s.querySelectorAll('button')];let giro=0,k=2;
 // a meta' dissolvenza le due sagome restano sovrapposte per un momento
 const posa=(n,o)=>{I[n].style.zIndex=2;I[n].style.opacity=o},onda=q=>{const e=x=>x*x*(3-2*x);return q<.36?.5*e(q/.36):q<.62?.5:.5+.5*e((q-.62)/.38)};
 const segna=n=>B.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
 const va=(n,ms,g)=>new Promise(ok=>{if(n===k)return ok();const c=k;k=n;segna(n);I.forEach((m,j)=>{if(j!==n&&j!==c){m.style.opacity=0;m.style.zIndex=0}});I[c].style.zIndex=1;I[c].style.opacity=1;let t0=0;const f=t=>{if(g!==giro||!s.isConnected)return;t0=t0||t;const q=Math.min(1,(t-t0)/ms);posa(n,onda(q));if(q<1)requestAnimationFrame(f);else{I[c].style.opacity=0;I[c].style.zIndex=0;ok()}};requestAnimationFrame(f)}),fermo=ms=>new Promise(r=>setTimeout(r,ms));
 const mostra=n=>{k=n;segna(n);I.forEach((m,j)=>{m.style.opacity=+(j===n);m.style.zIndex=j===n?2:0})};mostra(2);
 const storia=async()=>{const g=++giro;mostra(0);await fermo(1300);if(g!==giro)return;await va(1,2800,g);await fermo(1000);if(g!==giro)return;await va(2,2800,g)};
 B.forEach((b,n)=>b.addEventListener('click',()=>{const g=++giro;mostra(k);va(n,1700,g)}));s.querySelector('.bot').addEventListener('click',storia);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 new IntersectionObserver((e,o)=>{if(!e[e.length-1].isIntersecting)return;o.disconnect();Promise.all(I.map(m=>m.decode?m.decode().catch(()=>{}):0)).then(storia)},{threshold:.4}).observe(s.querySelector('.bot'))});
