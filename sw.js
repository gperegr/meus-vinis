// Meus Vinis: cache local de imagens, dados e do próprio app
const VERSAO = 'v46';
const APP = 'app-' + VERSAO;
const IMAGENS = 'imagens-v1';
const DADOS = 'dados-v1';
const ARQUIVOS_APP = ['./', './index.html', './firebase-config.js', './icon.png', './icon-192.png', './icon-512.png', './manifest.webmanifest', './zxing.min.js',
  './fonts/instrument-sans-latin-wght-normal.woff2', './fonts/instrument-sans-latin-ext-wght-normal.woff2',
  './scanner/zxing-wasm-reader.js', './scanner/zxing_reader.wasm'];

const DIA = 24 * 60 * 60 * 1000;
const VALIDADE_BUSCA = 3 * DIA;      // respostas de busca do MusicBrainz
const VALIDADE_DADOS = 30 * DIA;     // lista de imagens do Cover Art Archive e gêneros

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(ARQUIVOS_APP)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('app-') && k !== APP).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // O próprio app: abre do cache na hora e atualiza em segundo plano
  // A página do app: sempre a versão mais nova quando há internet (até 3,5 s); sem rede, a guardada
  if (url.origin === self.location.origin && (req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname))) { e.respondWith(networkFirst(req, APP)); return; }
  if (url.origin === self.location.origin) { e.respondWith(staleWhileRevalidate(req, APP)); return; }

  const host = url.hostname;
  const ehArchive = host === 'coverartarchive.org' || host === 'archive.org' || host.endsWith('.archive.org');
  if (ehArchive) {
    const ehImagem = req.destination === 'image' || req.mode === 'no-cors' ||
      /\.(jpe?g|png|gif|webp)$/i.test(url.pathname) || /\/(front|back)(-\d+)?$/.test(url.pathname);
    // Imagens não mudam: depois de baixadas, vêm sempre do aparelho
    if (ehImagem) { e.respondWith(imagemCacheFirst(req)); return; }
    e.respondWith(cacheWithTTL(req, DADOS, VALIDADE_DADOS));
    return;
  }
  // SDK do Firebase (versão fixa no endereço, não muda)
  if (host === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) { e.respondWith(cacheFirst(req, APP)); return; }
  if (host === 'i.discogs.com' || host.endsWith('.discogs.com') && req.destination === 'image') { e.respondWith(imagemCacheFirst(req)); return; }
  if (host === 'api.discogs.com') { e.respondWith(cacheWithTTL(req, DADOS, url.pathname.includes('/search') ? VALIDADE_BUSCA : VALIDADE_DADOS)); return; }
  if (host === 'musicbrainz.org') {
    const ttl = url.pathname.endsWith('/release') ? VALIDADE_BUSCA : VALIDADE_DADOS;
    e.respondWith(cacheWithTTL(req, DADOS, ttl));
  }
});

// Imagens: tenta baixar em modo CORS (assim o app consegue ler a cor da capa para a lombada);
// se o site não permitir, baixa do jeito normal. Fica guardada no aparelho do mesmo jeito.
async function imagemCacheFirst(req) {
  const cache = await caches.open(IMAGENS);
  const hit = await cache.match(req.url);
  if (hit && (hit.type !== 'opaque' || req.mode !== 'cors')) return hit;
  let res = null;
  try { const r = await fetch(req.url, { mode: 'cors', credentials: 'omit' }); if (r.ok) res = r; } catch (e) {}
  if (!res) {
    if (req.mode === 'cors') return fetch(req);
    res = await fetch(req.url, { mode: 'no-cors', credentials: 'omit' });
  }
  if (res.ok || res.type === 'opaque') cache.put(req.url, res.clone()).catch(() => {});
  return res;
}

async function cacheFirst(req, nome) {
  const cache = await caches.open(nome);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  // Respostas "opacas" (imagens de outro domínio) não mostram o status; guardamos mesmo assim
  if (res.ok || res.type === 'opaque') cache.put(req, res.clone()).catch(() => {});
  return res;
}

async function cacheWithTTL(req, nome, ttl) {
  const cache = await caches.open(nome);
  const hit = await cache.match(req);
  const quando = hit ? +hit.headers.get('x-salvo-em') || 0 : 0;
  if (hit && Date.now() - quando < ttl) return hit;
  try {
    const res = await fetch(req);
    if (res.ok && res.type !== 'opaque') {
      const corpo = await res.clone().blob();
      const headers = new Headers(res.headers);
      headers.set('x-salvo-em', String(Date.now()));
      cache.put(req, new Response(corpo, { status: res.status, statusText: res.statusText, headers })).catch(() => {});
    }
    return res;
  } catch (err) {
    if (hit) return hit; // sem internet: usa o que já tem, mesmo vencido
    throw err;
  }
}

async function networkFirst(req, nome) {
  const cache = await caches.open(nome);
  try {
    const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('lento')), 3500))]);
    if (res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (e) {
    return (await cache.match(req, { ignoreSearch: true })) || (await cache.match('./index.html')) || fetch(req);
  }
}

async function staleWhileRevalidate(req, nome) {
  const cache = await caches.open(nome);
  const hit = await cache.match(req, { ignoreSearch: true });
  const rede = fetch(req).then(res => {
    if (res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  }).catch(() => hit);
  return hit || rede;
}
