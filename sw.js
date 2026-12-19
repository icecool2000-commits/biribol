// Cache simples: a página abre mesmo com internet fraca; os dados vêm do Firebase.
const C = "biribol-v103";
const FILES = ["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "logo.jpg", "torneio.js", "torneio-core.js", "torneio-demo.js", "exportar.js", "midias.js", "aovivo.js", "patrocinio.js", "contingencia.js", "seguranca.js", "periodos.js", "fiba.js", "ocorrencias.js", "social.js", "desempenho.js", "cards.js", "elenco.js", "rodizio.js", "basquete.js", "estatequipe.js", "tempoquadra.js", "highlights.js", "acesso.js", "torneio.css", "biribol-anim.js", "anim/abertura.jpg", "anim/bm-bola.webp", "anim/bm-biribol.webp", "anim/bm-mococa.webp", "anim/bm-tudo.webp", "tela.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // vídeo da abertura: o navegador pede por partes (Range); fica com o cache HTTP normal
  if (u.pathname.endsWith(".mp4")) return;
  // rede primeiro (sempre a versão nova), cache se estiver sem internet
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
