// guarda o app no aparelho para abrir sem internet. O leitor de PDF e as provas ficam em cofres à parte, criados só quando a pessoa abre uma prova (leitor.js). Cada versão tem um cofre próprio; quando sai uma nova, ela entra inteira e a velha sai
const V="cerebrou-8654083f5c",TUDO=["./", "privacidade.html", "manifest.webmanifest", "fontes/baloo-2.woff2", "fontes/schibsted-grotesk.woff2", "icones/icone-192.png", "icones/icone-180.png"];
// a página diz de que versão é: se o servidor ainda entregar a antiga, esta instalação falha e o navegador tenta de novo depois
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(TUDO.map(u=>new Request(u,{cache:"reload"}))).then(()=>c.match("./")).then(r=>r.text()).then(async t=>{if(!t.includes(V)){await caches.delete(V);throw new Error("página antiga")}})).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("cerebrou-")&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET"||!u.href.startsWith(registration.scope))return;
  const pagina=e.request.mode==="navigate"&&!/\.\w+$/.test(u.pathname)||/index\.html$/.test(u.pathname)?new URL("./",registration.scope).href:u.origin+u.pathname;
  e.respondWith(caches.open(V).then(c=>c.match(pagina)).then(r=>r||caches.match(pagina)).then(r=>r||fetch(e.request)));
});
