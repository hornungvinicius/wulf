import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { SplitText } from 'gsap/SplitText';
import { Observer } from 'gsap/Observer';
gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin, DrawSVGPlugin, SplitText, Observer);

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const lim = gsap.utils.clamp;
const mm = gsap.matchMedia();

/* ---------- hero: a dupla acompanha o cursor ou a bolinha ---------- */
const palco = $('[data-palco]'), dupla = $('[data-dupla]'), bola = $('[data-bola]');
const poses = Object.fromEntries($$('[data-pose]').map((i) => [i.dataset.pose, i]));
let atual = 'centro', prontas = false;

function olhar(p) {
  if (!prontas || p === atual) return;
  poses[atual].classList.remove('on'); poses[p].classList.add('on'); atual = p;
}
function mirar(x, y) {
  const r = dupla.getBoundingClientRect();
  const dx = (x - (r.left + r.width * 0.45)) / r.width, dy = (y - (r.top + r.height * 0.34)) / r.height;
  if (Math.hypot(dx, dy) < 0.2) return olhar('centro');
  olhar(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'esq' : 'dir') : dy < 0 ? 'cima' : 'baixo');
}
addEventListener('load', async () => {
  const outras = Object.values(poses).filter((i) => i.dataset.src);
  outras.forEach((i) => (i.src = i.dataset.src + (poses.centro.currentSrc.includes('-p.') ? '-p' : '') + '.webp'));
  await Promise.allSettled(outras.map((i) => i.decode()));
  prontas = true;
});

/* bolinha: arrasta, arremessa, quica no palco */
const b = { x: 0, y: 0, vx: 0, vy: 0, viva: false };
const setX = gsap.quickSetter(bola, 'x', 'px'), setY = gsap.quickSetter(bola, 'y', 'px'), setR = gsap.quickSetter('[data-bola] > img', 'rotation', 'deg');
let giro = 0;
const area = () => ({ minX: -bola.offsetLeft, maxX: palco.clientWidth - bola.offsetLeft - bola.offsetWidth, minY: -bola.offsetTop, maxY: palco.clientHeight - bola.offsetTop - bola.offsetHeight });
function olharBola() { const r = bola.getBoundingClientRect(); mirar(r.left + r.width / 2, r.top + r.height / 2); }
function solta(vx, vy) { Object.assign(b, { vx, vy, viva: true }); bola.classList.add('jogada'); }
gsap.ticker.add((_, dt) => {
  if (!b.viva) return;
  const s = Math.min(dt, 32) / 1000, a = area();
  b.vy += 2600 * s; b.x += b.vx * s; b.y += b.vy * s;
  if (b.x < a.minX || b.x > a.maxX) { b.x = lim(a.minX, a.maxX, b.x); b.vx *= -0.72; }
  if (b.y < a.minY) { b.y = a.minY; b.vy *= -0.5; }
  if (b.y > a.maxY) {
    b.y = a.maxY; b.vy *= -0.66; b.vx *= 0.86;
    if (Math.abs(b.vy) < 90) b.vy = 0;
    if (!b.vy && Math.abs(b.vx) < 14) b.viva = false;
  }
  giro += (b.vx * s) / (bola.offsetWidth / 2) * 57.3;
  setX(b.x); setY(b.y); setR(giro); olharBola();
});
InertiaPlugin.track(bola, 'x,y');
Draggable.create(bola, {
  type: 'x,y', bounds: palco, edgeResistance: 0.9, zIndexBoost: false,
  onPress() { b.viva = false; bola.classList.add('jogada'); },
  onDrag: olharBola,
  onRelease() {
    b.x = gsap.getProperty(bola, 'x'); b.y = gsap.getProperty(bola, 'y');
    if (this.isDragging || b.y < area().maxY - 2) solta(lim(-2600, 2600, InertiaPlugin.getVelocity(bola, 'x')), lim(-2600, 2600, InertiaPlugin.getVelocity(bola, 'y')));
  },
  // toque simples ou teclado: joga pro outro lado
  onClick: jogar,
});
function jogar() { const a = area(); solta(b.x > (a.minX + a.maxX) / 2 ? -900 : 900, -1250); }
bola.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jogar(); } });
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !b.viva && scrollY < innerHeight) mirar(e.clientX, e.clientY); });

/* ---------- varal: arrasta com inércia e as polaroids balançam ---------- */
const varal = $('[data-varal]'), polas = $$('[data-pola]');
Draggable.create(varal, { type: 'scrollLeft', inertia: true, allowNativeTouchScrolling: true, edgeResistance: 0.8, cursor: 'grab', activeCursor: 'grabbing' });

/* ---------- carrossel da clínica: gira sem fim, com seta, clique ou arraste ---------- */
const slides = $$('[data-slide]'), roda = $('[data-roda]'), nome = $('[data-nome]'), giraRoda = { p: 0 };
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const dist = gsap.utils.wrap(-slides.length / 2, slides.length / 2);
function pintaRoda() { slides.forEach((s, i) => { const d = dist(i - giraRoda.p), a = Math.abs(d); s.style.setProperty('--d', d); s.style.setProperty('--a', Math.min(a, 1)); s.style.visibility = a > 2 ? 'hidden' : ''; }); }
let alvo = 0;
function irPara(p) {
  alvo = p; nome.textContent = slides[gsap.utils.wrap(0, slides.length, p)].dataset.slide;
  gsap.to(giraRoda, { p, duration: calmo.matches ? 0 : 0.85, ease: 'power3.out', overwrite: true, onUpdate: pintaRoda });
}
pintaRoda();
$$('[data-ir]').forEach((b) => b.addEventListener('click', () => irPara(alvo + +b.dataset.ir)));
let puxou = false;
Observer.create({
  target: roda, type: 'touch,pointer', lockAxis: true, dragMinimum: 6,
  onPress: () => (puxou = false),
  onDrag: (o) => { if (o.axis === 'y') return; puxou = true; gsap.killTweensOf(giraRoda); giraRoda.p -= o.deltaX / slides[0].offsetWidth; pintaRoda(); },
  onDragEnd: (o) => puxou && irPara(Math.round(giraRoda.p - lim(-0.45, 0.45, o.velocityX / 2200))),
});
slides.forEach((s, i) => s.addEventListener('click', () => { const d = Math.round(dist(i - giraRoda.p)); if (!puxou && d) irPara(alvo + d); }));

/* ---------- pacientes: a foto escolhida abre, as outras viram tiras ---------- */
const tiras = $$('[data-tira]'), legs = $$('[data-leg]');
function abre(n) { tiras.forEach((t, i) => { t.classList.toggle('on', i === n); t.setAttribute('aria-pressed', i === n); legs[i].classList.toggle('on', i === n); }); }
tiras.forEach((t, i) => { t.addEventListener('click', () => abre(i)); t.addEventListener('focus', () => t.matches(':focus-visible') && abre(i)); t.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && abre(i)); });

/* ---------- movimento ---------- */
mm.add({ ok: '(prefers-reduced-motion: no-preference)', largo: '(min-width: 1101px)' }, (ctx) => {
  const { ok, largo } = ctx.conditions;
  if (!ok) return;
  // no toque, uma arrastada anda uma tela inteira: cada cena ganha mais rolagem e responde mais macio
  const macio = (n) => (largo ? n : 1.2);

  // hero sai em camadas
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } })
    .to('[data-lema]', { yPercent: 38, scale: 0.92 }, 0)
    .to(dupla, { yPercent: 9 }, 0)
    .to(palco, { scale: 0.95 }, 0);

  // fita anda sozinha e acelera com a rolagem
  const fita = $$('[data-fita]').find((f) => f.getClientRects().length), tp = $('textPath', fita), volta = tp.getComputedTextLength() / 12;
  let off = 0, vel = 0;
  const gira = (_, dt) => { vel *= 0.94; off = (off - (largo ? 0.045 + Math.abs(vel) * 0.00035 : 0.028 + Math.min(Math.abs(vel) * 0.00005, 0.1)) * dt) % volta; tp.setAttribute('startOffset', off); };
  const st = ScrollTrigger.create({ trigger: fita, start: 'top bottom', end: 'bottom top', onUpdate: (s) => (vel = s.getVelocity()), onToggle: (s) => (s.isActive ? gsap.ticker.add(gira) : gsap.ticker.remove(gira)) });
  if (st.isActive) gsap.ticker.add(gira);

  // o sol percorre a meia-lua e passa por cada hora; as quatro ficam sempre visíveis
  const horas = $$('[data-hora]'), cols = $$('[data-col]'), dp = $('[data-dia-p]'), astro = $('[data-astro]'), lua = astro.parentElement;
  const cor = ['#FBE3AE', '#C5E8E0', '#A3D8CC', '#8CC3BE'], sol = { a: 166 }, em = [166, 124, 56, 14];
  const poe = () => { const r = lua.offsetWidth / 2, g = (sol.a * Math.PI) / 180; gsap.set(astro, { x: Math.cos(g) * r, y: -Math.sin(g) * r }); };
  dp.classList.add('anima'); poe();
  // prende a tela quando a seção cabe; no celular ela pode ser mais alta: prende pelo rodapé se as quatro horas continuarem na tela
  const sobra = dp.scrollHeight - innerHeight, cabe = sobra <= 2;
  const prende = cabe || (!largo && horas[0].getBoundingClientRect().top - dp.getBoundingClientRect().top - sobra >= -10);
  const tl = gsap.timeline({ defaults: { duration: 0.8, ease: 'power1.inOut' }, scrollTrigger: { trigger: dp, scrub: macio(0.6), invalidateOnRefresh: true, onRefresh: poe, ...(prende ? { start: cabe ? 'top top' : 'bottom bottom', end: largo ? '+=170%' : '+=320%', pin: true, anticipatePin: 1 } : { trigger: lua, start: 'top 95%', end: 'bottom 35%' }) } });
  gsap.set(horas.map((h) => h.firstElementChild), { transformOrigin: (i) => (largo ? (i < 2 ? '100% 100%' : '0% 100%') : '50% 100%') });
  gsap.set(horas[0].firstElementChild, { scale: 1.28 });
  tl.to({}, { duration: 0.25 });
  for (let i = 1; i < 4; i++) {
    const t = `h${i}`;
    tl.addLabel(t)
      .to(sol, { a: em[i], onUpdate: poe }, t)
      .to(dp, { backgroundColor: cor[i] }, t)
      .to(cols, { yPercent: -25 * i, stagger: 0.06, duration: 0.6 }, `${t}+=0.15`)
      .to(horas[i - 1].firstElementChild, { scale: 1, duration: 0.4 }, t)
      .to(horas[i].firstElementChild, { scale: 1.28, duration: 0.4 }, `${t}+=0.4`)
      .to({}, { duration: 0.35 });
    if (i === 2) tl.to(astro, { backgroundColor: '#FFFFFF' }, t);
  }
  // respiração de quem está dormindo
  const sono = gsap.to('[data-sono]', { scaleY: 1.022, duration: 2.1, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true });
  ScrollTrigger.create({ trigger: dp, start: 'top bottom', end: 'bottom top', onToggle: (s) => sono.paused(!s.isActive) });

  // cartas: a de baixo recua quando a próxima chega
  const cartas = $$('[data-carta]');
  cartas.slice(0, -1).forEach((c, i) => gsap.to(c, { scale: 0.93, rotation: i % 2 ? 1.6 : -1.6, ease: 'none', scrollTrigger: { trigger: cartas[i + 1], start: 'top bottom', end: 'top 25%', scrub: largo ? true : 0.6 } }));

  // frase acende palavra por palavra
  const sp = SplitText.create('.areas-p', { type: 'words', wordsClass: 'pv' });
  gsap.fromTo(sp.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.areas-p', start: largo ? 'top 78%' : 'top 88%', end: largo ? 'bottom 55%' : 'bottom 45%', scrub: largo ? true : 0.8 } });

  // cão e gato sobem junto com o muro
  gsap.from('.l-cao .sobe', { yPercent: 46, ease: 'none', scrollTrigger: { trigger: '.canto-g', start: largo ? 'top 85%' : 'top 95%', end: largo ? 'top 20%' : 'top 5%', scrub: macio(0.5) } });
  gsap.from('.l-gato .sobe', { yPercent: 46, ease: 'none', scrollTrigger: { trigger: largo ? '.canto-g' : '.l-gato', start: largo ? 'top 65%' : 'top 95%', end: 'top 5%', scrub: macio(0.5) } });

  // faixa se desenha atrás do carrossel
  gsap.from('[data-linha]', { drawSVG: '0%', ease: 'none', scrollTrigger: { trigger: '[data-clinica]', start: 'top 75%', end: 'bottom 80%', scrub: macio(0.4) } });

  // tiras de pacientes sobem em sequência
  gsap.from(tiras, { yPercent: 28, ease: 'power2.out', stagger: 0.06, scrollTrigger: { trigger: '[data-sanfona]', start: 'top 95%', end: largo ? 'top 45%' : 'top 18%', scrub: macio(0.5) } });

  // polaroids balançam pela velocidade
  gsap.from(polas, { x: 260, ease: 'none', stagger: 0.02, scrollTrigger: { trigger: '.time', start: 'top 80%', end: 'top 10%', scrub: macio(0.5) } });
  const pend = polas.map((p) => gsap.quickTo(p, 'rotation', { duration: 0.7, ease: 'power3.out' }));
  const base = polas.map((p) => parseFloat(getComputedStyle(p).getPropertyValue('--g')));
  polas.forEach((p, i) => gsap.set(p, { rotation: base[i] }));
  let ant = varal.scrollLeft, solto;
  const balanca = () => { const v = lim(-9, 9, (varal.scrollLeft - ant) * 0.45); ant = varal.scrollLeft; pend.forEach((q, i) => q(base[i] + v)); clearTimeout(solto); solto = setTimeout(() => pend.forEach((q, i) => q(base[i])), 90); };
  varal.addEventListener('scroll', balanca, { passive: true });

  // petiscos chegam rolando, em fila, cada um no seu mês
  gsap.from('[data-petisco]', { x: () => -innerWidth, rotation: -540, ease: 'power1.out', stagger: { each: 0.09, from: 'end' }, scrollTrigger: { trigger: '[data-ano]', start: 'top 98%', end: largo ? 'top 45%' : 'top 15%', scrub: macio(0.6), invalidateOnRefresh: true } });

  return () => { gsap.ticker.remove(gira); varal.removeEventListener('scroll', balanca); dp.classList.remove('anima'); sp.revert(); };
});
