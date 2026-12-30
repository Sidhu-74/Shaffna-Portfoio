/**
 * Motion measured from aladesign.cz: masked line reveals (2s, power4.inOut,
 * 0.2s stagger), character titles, drawn dividers, scroll-linked marquee and
 * stage, dark-theme switch, and the plate that opens into the next page.
 * Everything here is an enhancement: without it the page is complete.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

const root = document.documentElement;
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
const motion = root.classList.contains('motion');
gsap.registerPlugin(ScrollTrigger, SplitText);

/* Theme switch: kept under reduced motion (no movement involved). */
$$('[data-dark]').forEach((el) => {
  const isNext = el.matches('.next-section');
  ScrollTrigger.create({
    trigger: el,
    start: isNext ? 'top 80%' : 'top 60%',
    onEnter: () => (root.dataset.theme = 'dark'),
    onLeaveBack: () => (root.dataset.theme = 'light'),
  });
});

function accordions() {
  const small = matchMedia('(max-width: 1024px)');
  $$('.collapsible').forEach((row) => {
    const button = row.querySelector<HTMLButtonElement>('.service-toggle')!;
    const set = (open: boolean) => {
      row.classList.toggle('closed', !open);
      button.setAttribute('aria-expanded', String(open));
    };
    const sync = () => {
      set(!small.matches);
      button.tabIndex = small.matches ? 0 : -1;
    };
    sync();
    small.addEventListener('change', sync);
    button.addEventListener('click', () => small.matches && set(row.classList.contains('closed')));
    row.addEventListener('transitionend', (e) => {
      if (e.propertyName === 'grid-template-rows') ScrollTrigger.refresh();
    });
  });
}

function reveals() {
  const isHome = Boolean(document.querySelector('.hero'));
  $$('[data-lines]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'line',
      autoSplit: true,
      onSplit: (self) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: isHome ? 'top 90%' : 'top 85%', once: true } });
        tl.fromTo(self.lines, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' }, 0);
        tl.from(self.lines, { yPercent: isHome ? 130 : 115, duration: 2, stagger: 0.2, ease: 'power4.inOut' }, 0);
        return tl;
      },
    });
  });

  $$('[data-title]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words,chars' });
    gsap.from(split.chars, {
      opacity: 0, x: 10, duration: 0.7, stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 80%', once: true },
    });
  });

  $$('[data-fade]').forEach((el) =>
    gsap.from(el, {
      opacity: 0, duration: 1.5, ease: 'power4.inOut',
      scrollTrigger: { trigger: el, start: 'top 80%', once: true },
    }),
  );

  $$('[data-service]').forEach((row) => {
    gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 80%', once: true } })
      .from(row.querySelector('.divider'), { scaleX: 0, duration: 2, ease: 'power2.out' }, 0)
      .from(row.querySelector('.service-title'), { opacity: 0, y: 24, duration: 1.6, ease: 'power4.inOut' }, 0)
      .from(row.querySelector('.service-body'), { opacity: 0, duration: 2, clearProps: 'opacity' }, 1);
  });

  $$('[data-project]').forEach((el) => {
    el.classList.add('below');
    ScrollTrigger.create({
      trigger: el,
      start: 'top 100%',
      once: true,
      onEnter: () => {
        el.classList.remove('below');
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.9, clearProps: 'opacity' });
      },
    });
  });

  if (document.querySelector('.timeline-spine')) {
    gsap.from('.timeline-spine', {
      scaleY: 0,
      duration: 1.8,
      ease: 'power3.inOut',
      scrollTrigger: { trigger: '.timeline', start: 'top 85%', once: true },
    });
  }
  $$('[data-timeline]').forEach((row) => {
    gsap.from(row, {
      opacity: 0,
      y: 32,
      duration: 1.1,
      ease: 'power4.out',
      clearProps: 'opacity,transform',
      scrollTrigger: { trigger: row, start: 'top 88%', once: true },
    });
  });
}

function scrollLinked() {
  if (document.querySelector('.marquees')) {
    gsap.timeline({ scrollTrigger: { trigger: '.marquees', start: 'top bottom', end: 'bottom top', scrub: true } })
      .to('.marquee:not(.reverse) li', { x: '-25rem', ease: 'none' }, 0)
      .to('.marquee.reverse li', { x: '25rem', ease: 'none' }, 0);
  }
  if (document.querySelector('.stage')) {
    gsap.from('.stage-panel', { scale: 0.4, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top bottom', end: 'center center', scrub: true } });
  }
  if (document.querySelector('.case-hero')) {
    gsap.to('.case-plate', { scale: 1.4, ease: 'none', scrollTrigger: { trigger: '.case-hero', start: 'center center', end: 'bottom top', scrub: true } });
  }
  if (document.querySelector('.next-plate')) {
    gsap.from('.next-plate', { clipPath: 'inset(0 0 100% 0)', duration: 2, ease: 'power4.inOut', scrollTrigger: { trigger: '.next-plate', start: 'top 35%', once: true } });
  }

  /* Logo folds from the full name to its initials as the page scrolls. */
  const keep = document.querySelector<HTMLElement>('.logo .keep');
  const move = document.querySelector<HTMLElement>('.logo .move');
  if (keep && move && document.body.scrollHeight > window.innerHeight * 1.5) {
    const rest = $$('.logo .char:not(.keep):not(.move)').reverse();
    gsap.timeline({ scrollTrigger: { start: 0, end: '90% bottom', scrub: true, invalidateOnRefresh: true } })
      .to(rest, { opacity: 0, scale: 0, x: -5, y: -10, ease: 'none', stagger: 0.3, duration: 0.3 }, 0);
    gsap.to(move, {
      x: () => keep.offsetLeft + keep.offsetWidth - move.offsetLeft,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: true, invalidateOnRefresh: true },
    });
  }
}

function magnetic() {
  if (!matchMedia('(hover: hover)').matches) return;
  $$('[data-magnetic]').forEach((el) => {
    const to = (x: number, y: number) => gsap.to(el, { x, y, duration: 1, ease: 'power4.out', overwrite: true });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      to(((e.clientX - r.left) / r.width - 0.5) * 50, ((e.clientY - r.top) / r.height - 0.5) * 50);
    });
    el.addEventListener('mouseleave', () => to(0, 0));
  });
}

function intro(lenis: Lenis) {
  const hero = document.querySelector<HTMLElement>('.hero-plate')!;
  const counter = document.querySelector<HTMLElement>('.counter')!;
  const n = { v: 0 };
  window.scrollTo(0, 0);
  lenis.scrollTo(0, { immediate: true });
  lenis.stop();
  gsap.set('.preloader', { animation: 'none' });
  const done = () => {
    root.classList.remove('intro');
    lenis.start();
  };
  const small = window.innerWidth < 551;
  const tablet = window.innerWidth < 1025;
  const groupWidth = tablet ? '100%' : '43%';
  const plateW = small ? '14rem' : tablet ? '18rem' : '13.8rem';
  const plateH = small ? '20rem' : tablet ? '25rem' : '18.8rem';
  const step = small ? -13 : -2.4;
  const unit = small ? 'px' : 'rem';

  const countTl = gsap.timeline();
  countTl
    .to(n, { v: 50, duration: 3, ease: 'power2.out', onUpdate: () => void (counter.textContent = `${Math.round(n.v)}%`) }, 0)
    .to(n, { v: 100, duration: 3, ease: 'power1.out', onUpdate: () => void (counter.textContent = `${Math.min(100, Math.round(n.v))}%`) }, 3)
    .to('.holder', { y: `${step}${unit}`, duration: 0.5, ease: 'power2.inOut' }, 1.3)
    .to('.holder', { y: `${step * 2}${unit}`, duration: 0.5, ease: 'power2.inOut' }, 2.8);

  const tl = gsap.timeline({ onComplete: done });
  tl.to('.intro-plate', { opacity: 1, y: 0, duration: 2, stagger: 0.1, ease: 'elastic.out(1, 0.5)' })
    .to('.intro-plates', { width: groupWidth, duration: 1, ease: 'power4.inOut' }, 'st')
    .to('.intro-plate', { width: plateW, height: plateH, duration: 1, ease: 'power4.inOut' }, 'st');

  [1, 2, 4, 5].forEach((idx) => {
    tl.to(`.intro-plate:nth-child(${idx})`, {
      delay: 0.4,
      duration: idx % 2 === 0 ? 0.6 : 0.9,
      clipPath: 'inset(0 0 100% 0)',
      ease: 'power4.inOut',
      onComplete: () => void gsap.set(`.intro-plate:nth-child(${idx})`, { position: 'absolute' }),
    }, 't');
  });

  const box = hero.getBoundingClientRect();
  return tl
    .to('.intro-plate.centre', {
      width: box.width,
      height: box.height,
      y: box.top + box.height / 2 - window.innerHeight / 2,
      duration: 1,
      ease: 'power4.inOut',
    })
    .to('.preloader', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut' });
}

function pageTransitions(lenis: Lenis) {
  const internal = (a: HTMLAnchorElement, e: MouseEvent) =>
    !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey &&
    a.target !== '_blank' && a.origin === location.origin && a.pathname !== location.pathname;

  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
    if (!a) return;
    if (a.hash === '#top' && a.pathname === location.pathname) {
      e.preventDefault();
      lenis.scrollTo(0, { duration: 2.5 });
      document.getElementById('main')?.focus({ preventScroll: true });
      return;
    }
    if (!internal(a, e)) return;
    e.preventDefault();
    const go = () => void (location.href = a.href);
    const plate = a.matches('[data-next]') ? a.querySelector<HTMLElement>('.next-plate') : null;
    if (!plate) {
      const dur = a.matches('[data-project]') ? 1.5 : 0.45;
      gsap.to('body', { opacity: 0, duration: dur, ease: 'power2.inOut', onComplete: go });
      return;
    }
    lenis.stop();
    const r = plate.getBoundingClientRect();
    const clone = plate.cloneNode(true) as HTMLElement;
    clone.className = 'leaving-plate';
    clone.style.clipPath = 'none';
    document.body.append(clone);
    gsap.fromTo(clone,
      { top: r.top, left: r.left, width: r.width, height: r.height },
      { top: 0, left: 0, width: '100vw', height: '100vh', duration: 2, ease: 'power4.inOut' });
    setTimeout(go, 1800);
  });

  /* Back/forward cache restores the faded page: undo it. */
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    gsap.set('body', { opacity: 1 });
    document.querySelectorAll('.leaving-plate').forEach((n) => n.remove());
    lenis.start();
  });
}

if (motion) {
  const lenis = new Lenis({
    duration: 1.5,
    lerp: 0.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    wheelMultiplier: 0.5,
    touchMultiplier: 0.5,
    anchors: false,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  gsap.set('.site-header', { animation: 'none' });
  gsap.to('.site-header', { y: 0, duration: 1, delay: 1 });

  accordions();
  scrollLinked();
  magnetic();
  pageTransitions(lenis);
  if (root.classList.contains('intro')) intro(lenis);

  /* Split lines only once the fonts that decide line breaks have loaded. */
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(() => {
    /* `ready` first: tweens read the visible state as their end value. */
    root.classList.add('ready');
    reveals();
    const notFoundTrack = document.querySelector<HTMLElement>('.not-found-track');
    if (notFoundTrack) {
      const first = notFoundTrack.querySelector<HTMLElement>('span');
      if (first) gsap.to(notFoundTrack, { x: -first.offsetWidth, duration: 15, repeat: -1, ease: 'none' });
    }
    ScrollTrigger.refresh();
  });
}
