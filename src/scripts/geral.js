import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);

const $ = (s) => document.querySelector(s);
const menu = $('[data-menu]');
$('[data-abrir]').addEventListener('click', () => menu.showModal());
$('[data-fechar]').addEventListener('click', () => menu.close());
menu.addEventListener('click', (e) => e.target.closest('a') && menu.close());

// Barra branca assim que a página anda; some descendo, volta subindo
const topo = $('[data-topo]'), barra = $('[data-barra]');
ScrollTrigger.create({
  start: 0, end: 'max',
  onUpdate: (s) => {
    const y = s.scroll(), saiu = y > 40;
    topo.classList.toggle('solto', saiu);
    topo.classList.toggle('some', saiu && s.direction > 0);
    barra.classList.toggle('on', y > innerHeight * 0.6);
  },
});

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const passo = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(passo); gsap.ticker.lagSmoothing(0);

  // Borda das seções entra arqueada e assenta
  gsap.utils.toArray('[data-curva]').forEach((el) => {
    gsap.fromTo(el, { '--arco': '18vw' }, { '--arco': '5vw', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 20%', scrub: true } });
  });
  return () => { gsap.ticker.remove(passo); lenis.destroy(); };
});
document.fonts.ready.then(() => ScrollTrigger.refresh());
