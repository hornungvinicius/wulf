// O Google Tag Manager só é baixado depois do aceite. Recusou, nada externo carrega.
const CHAVE = 'wulf-cookies', VALE = 180 * 864e5;
const aviso = document.querySelector('[data-cookies]'), tipos = aviso.querySelector('[data-tipos]');
const [bEst, bAnu] = tipos.querySelectorAll('input'), escolher = aviso.querySelector('[data-c="escolher"]');
let atual = null;
try { const e = JSON.parse(localStorage.getItem(CHAVE)); if (e && Date.now() - e.data < VALE) atual = e; } catch {}

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
let carregou = false;
function carregar({ estatistica, anuncios }) {
  if (!estatistica && !anuncios) return;
  const a = anuncios ? 'granted' : 'denied';
  gtag('consent', 'default', { analytics_storage: estatistica ? 'granted' : 'denied', ad_storage: a, ad_user_data: a, ad_personalization: a });
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true; s.src = `https://www.googletagmanager.com/gtm.js?id=${aviso.dataset.cookies}`;
  document.head.append(s); carregou = true;
}
function apagar() {
  const partes = location.hostname.split('.');
  for (const c of document.cookie.split('; ')) {
    const n = c.split('=')[0];
    if (!/^_(ga|gid|gat|gcl|fb)/.test(n)) continue;
    document.cookie = `${n}=; path=/; max-age=0`;
    partes.forEach((_, i) => { document.cookie = `${n}=; path=/; max-age=0; domain=.${partes.slice(i).join('.')}`; });
  }
}
function guardar(estatistica, anuncios) {
  atual = { estatistica, anuncios, data: Date.now() };
  try { localStorage.setItem(CHAVE, JSON.stringify(atual)); } catch {}
  aviso.hidden = true;
  // quem já tinha aceitado e mudou de ideia: limpa e recarrega sem os serviços
  if (carregou) { apagar(); location.reload(); } else carregar(atual);
}
aviso.addEventListener('click', (e) => {
  const c = e.target.closest('[data-c]')?.dataset.c;
  if (c === 'nao') guardar(false, false);
  if (c === 'sim') guardar(true, true);
  if (c === 'escolher') {
    if (!tipos.hidden) return guardar(bEst.checked, bAnu.checked);
    tipos.hidden = false; escolher.textContent = 'Salvar escolha'; bEst.focus();
  }
});
document.querySelector('[data-rever]').addEventListener('click', () => {
  bEst.checked = !!atual?.estatistica; bAnu.checked = !!atual?.anuncios;
  tipos.hidden = false; escolher.textContent = 'Salvar escolha'; aviso.hidden = false; bEst.focus();
});
if (atual) carregar(atual); else aviso.hidden = false;
