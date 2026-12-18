// The static index doubles as the source for the slide show. Year links and
// full-size prints still work if a browser never runs this enhancement.
export {};
const album = document.querySelector<HTMLElement>('.album[data-cover]');
if (album && typeof HTMLDialogElement !== 'undefined') openAlbum(album);

function openAlbum(root: HTMLElement) {
  const one = <E extends HTMLElement = HTMLElement>(s:string) => root.querySelector<E>(s)!;
  const cards = [...root.querySelectorAll<HTMLAnchorElement>('.album-card')];
  const dial = one('.year-dial');
  const years = [...dial.querySelectorAll<HTMLAnchorElement>('[data-year-link]')];
  const mount = one<HTMLAnchorElement>('.album-mount');
  const figure = one('.album-folio');
  const poem = [...figure.querySelectorAll('p span')];
  const controls = one('.album-transport');
  const rotate = one<HTMLButtonElement>('[data-rotate]');
  const book = one<HTMLDialogElement>('.album-book');
  const zoom = one<HTMLDialogElement>('.album-zoom');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 4200;
  const locate = (slug?:string) => cards.findIndex(card=>card.dataset.slug === slug);
  const fromHash = () => locate(location.hash.slice(1));
  const starting = fromHash();
  let current = locate(root.dataset.cover);
  let requested = current;
  let playing = !reduced.matches && starting < 0;
  let timer: number | undefined;
  let nextPrint: HTMLImageElement | undefined;
  let sweep: Animation | undefined;
  let turn = years.findIndex(link => link.hasAttribute('aria-current'));
  const visible = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    schedule();
  }, {threshold: .15});
  let onScreen = false;

  const canAdvance = () => playing && !document.hidden && onScreen && !book.open && !zoom.open;
  function schedule() {
    clearTimeout(timer);
    sweep?.cancel();
    rotate.dataset.running = String(playing);
    rotate.title = playing ? rotate.dataset.pause! : rotate.dataset.play!;
    rotate.setAttribute('aria-label',rotate.title);
    figure.setAttribute('aria-live',playing ? 'off' : 'polite');
    if (!canAdvance()) return;
    // Let the next print load while this one is on view.
    const next = cards[(current+1) % cards.length];
    if (nextPrint?.src !== next.href) {
      nextPrint = new Image();
      nextPrint.fetchPriority = 'low';
      nextPrint.src = next.href;
    }
    if (!reduced.matches) sweep = rotate.querySelector('.album-sweep')?.animate(
      [{strokeDashoffset: 1},{strokeDashoffset: 0}],{duration,fill:'forwards'});
    timer = window.setTimeout(() => show(current+1,'timer'),duration);
  }
  function pause() {
    playing = false;
    schedule();
  }
  function zoomPrint() {
    const large = figure.cloneNode(true) as HTMLElement;
    const photo = large.querySelector('img')!;
    large.querySelector('a')!.replaceWith(photo);
    large.querySelector('.album-year')!.textContent = cards[current].dataset.shown!;
    large.removeAttribute('tabindex');
    zoom.querySelector('div')!.replaceChildren(large);
  }
  async function show(index:number, via:'manual'|'timer'|'restore'='manual') {
    const manual = via==='manual';
    if (manual) pause();
    const i = requested = (index+cards.length)%cards.length;
    const card = cards[i];
    const print = nextPrint?.src === card.href ? nextPrint : new Image();
    nextPrint = undefined;
    print.width = +card.dataset.w!;
    print.height = +card.dataset.h!;
    print.alt = card.querySelector('img')!.alt;
    print.className = 'album-print';
    if (!print.src) print.src = card.href;
    try { await print.decode(); } catch {
      // Keep the last good photograph and try the smaller print on a slow link.
      print.src = card.querySelector('img')!.src;
      try { await print.decode(); } catch { if(i===requested) pause(); return; }
    }
    if(i!==requested) return;
    if(via==='timer' && !canAdvance()) { requested=current; return; }
    const changed = i!==current;
    cards[current].removeAttribute('aria-current');
    current = i;
    card.setAttribute('aria-current','true');
    mount.href = card.href;
    const old = mount.querySelector('img')!;
    if (changed) {
      old.replaceWith(print);
      if (!reduced.matches) print.animate([{opacity:.1},{opacity:1}],{duration:480,easing:'ease-out'});
    }
    const lines = card.querySelectorAll('span');
    poem.forEach((line,n) => line.textContent = lines[n].textContent);
    one('.album-count b').textContent = String(i+1).padStart(2,'0');
    const selected = card.dataset.shown!;
    root.querySelectorAll('[data-year]').forEach(node=>node.textContent=selected);
    const stop = years.findIndex(link=>link.dataset.yearLink===selected);
    years.forEach((link,n)=>n===stop?link.setAttribute('aria-current','true'):link.removeAttribute('aria-current'));
    // Cross midnight by the shorter arc, even after jumping between years.
    turn = stop + years.length*Math.round((turn-stop)/years.length);
    dial.style.setProperty('--turn',360*turn/years.length+'deg');
    if (zoom.open) zoomPrint();
    if (manual && location.hash.slice(1)!==card.dataset.slug) {
      try { history.replaceState(null,'','#'+card.dataset.slug); } catch { /* Local files can restrict history. */ }
    }
    if (playing && location.hash) {
      try { history.replaceState(null,'',location.pathname+location.search); } catch { /* File preview. */ }
    }
    schedule();
  }
  function returnToPrint() {
    figure.focus({preventScroll:true});
    const rect = figure.getBoundingClientRect();
    if(rect.top < 60 || rect.bottom > innerHeight)
      figure.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  }
  function step(n:number) { void show(requested+n); }
  one('.album-year a').addEventListener('click',event=>{
    event.preventDefault();
    pause();
    const active = years.find(link=>link.hasAttribute('aria-current'));
    active?.focus({preventScroll:true});
    dial.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  });
  controls.hidden=false;
  book.append(one('#album-index'));
  book.querySelector('button')!.hidden=false;
  root.querySelectorAll('[data-close]').forEach(button =>
    button.addEventListener('click',()=>button.closest('dialog')!.close()));
  for (const modal of [book,zoom]) {
    modal.addEventListener('click',event=>{ if(event.target===modal) modal.close(); });
  }
  one('.album-all').addEventListener('click',event=>{
    event.preventDefault();
    pause();
    book.showModal();
    cards[current].focus({preventScroll:true});
    cards[current].scrollIntoView({block:'center',behavior:'instant'});
  });
  cards.forEach((card,index)=>card.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey) return;
    event.preventDefault();
    book.close();
    void show(index);
    returnToPrint();
  }));
  years.forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();
    void show(cards.findIndex(card=>card.dataset.shown===link.dataset.yearLink));
    returnToPrint();
  }));
  mount.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey) return;
    event.preventDefault();
    pause();
    zoomPrint();
    zoom.showModal();
  });
  root.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(button =>
    button.addEventListener('click',()=>step(Number(button.dataset.step))));
  rotate.addEventListener('click',()=>{ playing=!playing; schedule(); });
  // Sound is independent of the slide show. Load it only on the reader’s first tap.
  const music = one<HTMLButtonElement>('[data-music]');
  const track = one<HTMLAudioElement>('audio');
  const message = one('.album-audio-status');
  const syncSound = () => music.setAttribute('aria-pressed',String(!track.paused && !track.error));
  const silence = () => { track.pause(); syncSound(); };
  music.hidden = !track.canPlayType('audio/mpeg');
  track.addEventListener('play',syncSound);
  track.addEventListener('pause',syncSound);
  track.addEventListener('error',()=>{
    silence();
    message.textContent=message.dataset.retry!;
  });
  music.addEventListener('click',async()=>{
    if (!track.paused) return silence();
    message.textContent='';
    if (!track.src || track.error) track.src=track.dataset.src!;
    try { await track.play(); } catch (error) {
      if ((error as DOMException).name !== 'AbortError') message.textContent=message.dataset.retry!;
      syncSound();
    }
  });
  window.addEventListener('pagehide',silence);
  document.addEventListener('keydown',event=>{
    if (book.open || event.altKey || event.metaKey || event.ctrlKey ||
        document.querySelector('#site-language[open]') || !onScreen) return;
    if (event.key==='ArrowRight'||event.key==='ArrowLeft') {
      event.preventDefault();
      step(event.key==='ArrowRight'?1:-1);
    }
  });
  for(const surface of [mount,zoom] as HTMLElement[]){
    let x=0, y=0, tracking=false;
    surface.addEventListener('touchstart',(event: TouchEvent)=>{
      tracking=event.touches.length===1;
      if(tracking) {x=event.touches[0].clientX; y=event.touches[0].clientY;}
    },{passive:true});
    surface.addEventListener('touchend',(event: TouchEvent)=>{
      if(!tracking || !event.changedTouches.length) return;
      tracking=false;
      const dx=event.changedTouches[0].clientX-x, dy=event.changedTouches[0].clientY-y;
      if(Math.abs(dx)>40 && Math.abs(dx)>1.5*Math.abs(dy)) {
        if(event.cancelable) event.preventDefault();
        step(dx<0?1:-1);
      }
    },{passive:false});
  }
  // Carry the chosen photograph only to a partner translation in this tab.
  const key='robin-album-edition';
  document.querySelector('#site-language')?.addEventListener('click',event=>{
    const lang=(event.target as Element).closest<HTMLElement>('[data-language]')?.dataset.language;
    const target=({'zh-CN':'zh-Hans','zh-TW':'zh-Hant',ja:'ja',en:'en'} as Record<string,string>)[lang||''];
    if (target && target!==document.documentElement.lang) {
      try { sessionStorage.setItem(key, target+':'+cards[current].dataset.slug); } catch { /* Optional. */ }
    }
  },true);
  let resumed=-1;
  try {
    const [language,slug]=(sessionStorage.getItem(key)||'').split(':');
    sessionStorage.removeItem(key);
    if(language===document.documentElement.lang) resumed=locate(slug);
  } catch { /* Optional. */ }
  if (resumed>=0) playing=false;
  cards[current].setAttribute('aria-current','true');
  if(starting>=0 || resumed>=0) void show(starting>=0?starting:resumed,'restore');
  window.addEventListener('hashchange',()=>{const n=fromHash(); if(n>=0) void show(n);});
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) silence();
    schedule();
  });
  reduced.addEventListener('change',()=>{ if(reduced.matches) pause(); });
  visible.observe(mount);
  schedule();
}
