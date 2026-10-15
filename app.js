/* ==========================================================
   RIFLEX v2 — app
   ========================================================== */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = matchMedia('(hover: none)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  /* ---------------- data ----------------
     Previews: Spotify's public 30s clips (p.scdn.co).
     BASSHEAD + SO TIRED: clips cut from Ray's own videos. */
  const SP = 'https://open.spotify.com/';
  const ARTIST = SP + 'artist/6dYNLgK4Zt7mfM3GdxnUAr';
  const PV = 'https://p.scdn.co/mp3-preview/';
  const RELEASES = [
    { id: 'basshead', title: 'BASSHEAD vol. 1', kind: 'Album', year: 2026, by: 'Ri-Flex ft. aug6st & Kaizzr', cover: 'assets/img/basshead-cover.jpg', spotify: ARTIST,
      tracks: [
        { t: 'BASSHEAD', ft: 'Kaizzr', src: 'assets/audio/basshead.mp3' },
        { t: 'LOW END PRINCESS' }, { t: 'BASS 4 BLOOD', ft: 'aug6st' }, { t: 'R.I.P. MY WALLET', ft: 'Kaizzr' },
        { t: 'MY LIFE AMAZING' }, { t: 'PRESSURE', ft: 'aug6st' }, { t: 'CANT TELL ME SHIT' }, { t: 'ADDICTION', ft: 'aug6st' },
        { t: 'DANGERZONE 1' }, { t: 'FIND ANOTHER WAYY' }, { t: 'BASS QUEEN' }, { t: 'WISH I HELD U MORE / OUTRO' }, { t: "808'S & HEARTBREAKS", ft: 'bonus' },
      ] },
    { id: 'salt-life', title: 'SALT LIFE', kind: 'Single', year: 2026, by: 'Ri-Flex, dillone stallone', cover: 'assets/covers/salt-life.jpg', spotify: SP + 'track/77XBlEj5YdPvVJosYv3mGF',
      tracks: [{ t: 'SALT LIFE', ft: 'dillone stallone', src: PV + '3f7561970248aadbd7102dba72e137da9324c8b3', sp: SP + 'track/77XBlEj5YdPvVJosYv3mGF' }] },
    { id: 'final-warning', title: 'FINAL WARNING!', kind: 'Single', year: 2026, by: 'Ri-Flex, 777villain', cover: 'assets/covers/final-warning.jpg', spotify: SP + 'track/6B4qKfG0Ru1YfMlo5Kf0Tc',
      tracks: [{ t: 'FINAL WARNING!', ft: '777villain', src: PV + 'c1bac4af5c2ef87b816ead686c6d2274caeb1403', sp: SP + 'track/6B4qKfG0Ru1YfMlo5Kf0Tc' }] },
    { id: 'vegeta', title: 'VEGETA!+', kind: 'Single', year: 2026, by: 'Ri-Flex', cover: 'assets/covers/vegeta.jpg', spotify: SP + 'track/7uU1Q4JTZko1BPZ5TRusPI',
      tracks: [{ t: 'VEGETA!+', src: PV + '2789b25945a3583e69b0e543b9c20c5066fdc1ba', sp: SP + 'track/7uU1Q4JTZko1BPZ5TRusPI' }] },
    { id: 'turn-up', title: 'Turn Up The City', kind: 'Single', year: 2026, by: 'Ri-Flex, $amaad', cover: 'assets/covers/turn-up-the-city.jpg', spotify: SP + 'track/4cIrAwkaNlSQyN3oa2Fjr6',
      tracks: [{ t: 'Turn Up The City', ft: '$amaad', src: PV + '786969e6d8925aef1ce6548dff1b72007973aae3', sp: SP + 'track/4cIrAwkaNlSQyN3oa2Fjr6' }] },
    { id: 'belnem', title: '5pm in Belnem', kind: 'Single', year: 2025, by: 'Ri-Flex, XTC7400', cover: 'assets/covers/5pm-in-belnem.jpg', spotify: SP + 'track/7x5ZAiRw2Gb2ubJ1wBnwEe',
      tracks: [{ t: '5pm in Belnem', ft: 'XTC7400', src: PV + '94c97382c4d5e79a6a819ef8604665f94403637b', sp: SP + 'track/7x5ZAiRw2Gb2ubJ1wBnwEe' }] },
    { id: 'ig304', title: 'INSTAGRAM 304s', kind: 'Release', year: 2025, by: 'Ri-Flex, dillone stallone', cover: 'assets/covers/instagram-304s.jpg', spotify: SP + 'track/0jCzX41Vy9IavMm1VxDigQ',
      tracks: [
        { t: 'INSTAGRAM 304s', ft: 'dillone stallone, Vic', src: PV + 'c1f18cf39c93b3dde7640a99e2bb2b553c040d6d', sp: SP + 'track/0jCzX41Vy9IavMm1VxDigQ' },
        { t: 'DROGHEADS 2', ft: 'dillone stallone', src: PV + '0005a62619ac9c124a47fd65cce73a43100f8b56', sp: SP + 'track/6uOAWPiYCuY7RQ7ey42k0Q' },
      ] },
    { id: 'loud', title: 'LOUD!', kind: 'Single', year: 2024, by: 'Ri-Flex, $amaad', cover: 'assets/covers/loud.jpg', spotify: SP + 'track/6bEbs4yqvNEcynZpgV20Hv',
      tracks: [{ t: 'LOUD!', ft: '$amaad', src: PV + '76105628892c185468351bcaca4f96f93d8c6c4d', sp: SP + 'track/6bEbs4yqvNEcynZpgV20Hv' }] },
    { id: 'say-sum', title: 'SAY SUM', kind: 'Single', year: 2024, by: 'dillone stallone, Ri-Flex', cover: 'assets/covers/say-sum.jpg', spotify: SP + 'track/4xOb83e7wrCecCdIHIo2WI',
      tracks: [{ t: 'SAY SUM', ft: 'dillone stallone', src: PV + '7284a205fe9410bac61577c73e2d0cbdab870d49', sp: SP + 'track/4xOb83e7wrCecCdIHIo2WI' }] },
    { id: 'idgaf', title: "I Don't Give AF", kind: 'Single', year: 2023, by: 'WIWI, dillone stallone, Deyon, Ri-Flex, KAYO, Sanuchii', cover: 'assets/covers/i-don-t-give-af-about-a-thing.jpg', spotify: SP + 'track/69ocVVOk1gSqMpYt9sWOY9',
      tracks: [{ t: "I Don't Give AF (About a Thing)", ft: 'WIWI, Deyon, KAYO +', src: PV + 'bd31303af68e05e4ec93384bfcd4b693d08aae62', sp: SP + 'track/69ocVVOk1gSqMpYt9sWOY9' }] },
    { id: 'so-tired', title: 'SO TIRED', kind: 'Visualizer', year: 2026, by: 'Ri-Flex', cover: 'assets/img/so-tired-poster.jpg', spotify: ARTIST,
      tracks: [{ t: 'SO TIRED', src: 'assets/audio/so-tired.mp3' }] },
  ];
  const byId = Object.fromEntries(RELEASES.map(r => [r.id, r]));
  const NOW = ['basshead', 'salt-life', 'final-warning', 'vegeta', 'turn-up'];

  /* ---------------- player ---------------- */
  const audio = new Audio();
  audio.preload = 'none';
  const P = { el: $('#player'), cover: $('#pCover'), title: $('#pTitle'), by: $('#pBy'), prog: $('#pProg'), bar: $('#pBar'), toggle: $('#pToggle'), sp: $('#pSpotify') };
  let current = null; // "releaseId:index"

  function play(key) {
    const [rid, idx] = key.split(':');
    const rel = byId[rid]; const tr = rel && rel.tracks[+idx || 0];
    if (!tr || !tr.src) return;
    if (current === key) { audio.paused ? audio.play() : audio.pause(); return; }
    current = key;
    audio.src = tr.src;
    audio.play().catch(() => {});
    P.cover.src = rel.cover;
    P.title.textContent = tr.t;
    P.by.textContent = rel.by;
    P.sp.href = tr.sp || rel.spotify;
    P.el.hidden = false;
    document.body.classList.add('has-player');
    muteFilm();
    sync();
  }
  function sync() {
    const playing = !audio.paused && !audio.ended;
    P.toggle.textContent = playing ? '❚❚' : '▶';
    P.toggle.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    $$('.tracks li').forEach(li => li.classList.toggle('is-playing', li.dataset.key === current && playing));
    const deckRel = deck.dataset.rel, onDeck = !!deckRel && !!current?.startsWith(deckRel + ':');
    deck.classList.toggle('is-playing', onDeck && playing);
    if (!seq && !scratch.active) {
      deck.classList.toggle('is-spinning', onDeck && playing);
      onDeck && playing ? sfx.crackle(.05) : sfx.crackle(0);
      sfx.hum(onDeck && playing);
      if (armOn && deckRel && !onDeck) armHome(); // something else started playing
    }
  }
  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  audio.addEventListener('ended', () => { sync(); if (deck.dataset.rel && current?.startsWith(deck.dataset.rel + ':')) armHome(); });
  audio.addEventListener('timeupdate', () => {
    P.prog.style.width = (audio.duration ? (audio.currentTime / audio.duration) * 100 : 0) + '%';
  });
  P.toggle.addEventListener('click', () => { if (!current) return; audio.paused ? audio.play() : audio.pause(); });
  P.bar.addEventListener('click', e => {
    if (!audio.duration) return;
    const r = P.bar.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-play]');
    if (b) play(b.dataset.play);
  });

  /* ---------------- 0 · gate ---------------- */
  const gate = $('#gate');
  let lenis = null;
  function closeGate(withSound) {
    store.set('rf_entered', '1');
    if (withSound) play('basshead:0');
    if (reduce || !window.gsap) { gate.hidden = true; lenis?.start(); heroIn(); return; }
    gsap.to(gate, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut', onComplete: () => { gate.hidden = true; lenis?.start(); } });
    heroIn(.35);
  }
  $('#gateEnter').addEventListener('click', () => closeGate(true));
  $('#gateSkip').addEventListener('click', () => closeGate(false));

  /* ---------------- nav + links sheet ---------------- */
  const nav = $('#nav'), sheet = $('#sheet');
  $('#linksOpen').addEventListener('click', () => { sheet.hidden = false; lenis?.stop(); $('#linksClose').focus(); });
  const closeSheet = () => { sheet.hidden = true; lenis?.start(); $('#linksOpen').focus(); };
  $('#linksClose').addEventListener('click', closeSheet);
  sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });

  /* ---------------- 2 · releases carousel ---------------- */
  const cardsEl = $('#cards');
  let active = 0;
  NOW.forEach((id, i) => {
    const r = byId[id];
    const c = document.createElement('div');
    c.className = 'card'; c.setAttribute('role', 'option'); c.tabIndex = 0;
    c.setAttribute('aria-label', `${r.title}, ${r.kind} ${r.year}`);
    c.innerHTML = `<img src="${r.cover}" alt="" loading="lazy">`;
    c.addEventListener('click', () => { if (!dragMoved) select(i); });
    c.addEventListener('keydown', e => { if (e.key === 'Enter') select(i); });
    cardsEl.appendChild(c);
  });
  const cards = $$('.card', cardsEl);

  function layout() {
    const w = cards[0].offsetWidth;
    const mobile = innerWidth < 760;
    cards.forEach((c, i) => {
      const n = cards.length;
      const off = ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2), a = Math.abs(off);
      const x = off * w * (mobile ? .5 : .66);
      const z = -a * (mobile ? 140 : 190);
      const ry = off * -30;
      c.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${ry}deg)`;
      c.style.zIndex = 20 - a;
      c.style.opacity = a > 2 ? 0 : 1 - a * .22;
      c.style.filter = `brightness(${1 - a * .3})`;
      c.style.pointerEvents = a > 2 ? 'none' : '';
      c.classList.toggle('is-active', off === 0);
      c.setAttribute('aria-selected', off === 0);
    });
  }
  function select(i) {
    active = (i + cards.length) % cards.length;
    layout();
    renderRelease(byId[NOW[active]]);
  }
  function renderRelease(r) {
    $('#bgWord').textContent = r.title.replace(/vol\. 1/i, '').trim();
    $('#relKind').textContent = `${r.kind} · ${r.year}`;
    $('#relTitle').textContent = r.title;
    $('#relBy').textContent = r.by;
    $('#relSpotify').href = r.spotify;
    $('#tracks').innerHTML = r.tracks.map((t, i) => `
      <li data-key="${r.id}:${i}" class="${current === r.id + ':' + i && !audio.paused ? 'is-playing' : ''}">
        <span class="n">${String(i + 1).padStart(2, '0')}</span>
        <span><span class="t">${t.t}</span>${t.ft ? `<span class="ft">${t.ft === 'bonus' ? 'bonus' : 'ft. ' + t.ft}</span>` : ''}</span>
        <a class="sp" href="${t.sp || r.spotify}" target="_blank" rel="noopener" aria-label="${t.t} on Spotify">♥</a>
        <button class="tp" ${t.src ? `data-play="${r.id}:${i}"` : 'disabled title="Full track on Spotify"'} aria-label="Play ${t.t}">▶</button>
      </li>`).join('');
  }
  $('#prev').addEventListener('click', () => select(active - 1));
  $('#next').addEventListener('click', () => select(active + 1));

  // swipe / drag
  let dragX = null, dragMoved = false;
  const stage = $('#stage');
  stage.addEventListener('pointerdown', e => { if (e.target.closest('.stage__nav')) return; dragX = e.clientX; dragMoved = false; });
  addEventListener('pointermove', e => { if (dragX !== null && Math.abs(e.clientX - dragX) > 8) dragMoved = true; });
  addEventListener('pointerup', e => {
    if (dragX === null) return;
    const dx = e.clientX - dragX; dragX = null;
    if (Math.abs(dx) > 50) select(active + (dx < 0 ? 1 : -1));
    setTimeout(() => { dragMoved = false; }, 0);
  });
  addEventListener('resize', layout);
  select(0);

  /* ---------------- 3 · film ---------------- */
  const film = $('#film');
  const FILMS = {
    'so-tired': { src: 'assets/video/so-tired.mp4', kind: 'Visualizer', title: 'So Tired', sound: true, poster: 'assets/img/so-tired-poster.jpg' },
    'basshead': { src: 'assets/video/basshead-clip.mp4', kind: 'Clip', title: 'Basshead', sound: false, poster: 'assets/img/basshead-poster.jpg' },
  };
  let filmKey = 'so-tired';
  function muteFilm() { film.muted = true; $('#filmSound').textContent = FILMS[filmKey].sound ? '▶ Sound on' : '▶ Play the track'; }
  $('#filmSound').addEventListener('click', () => {
    if (!FILMS[filmKey].sound) { play('basshead:0'); return; }
    if (film.muted) { audio.pause(); film.muted = false; film.currentTime = 0; film.play(); $('#filmSound').textContent = '❚❚ Sound off'; }
    else muteFilm();
  });
  $$('.clip').forEach(b => b.addEventListener('click', () => {
    filmKey = b.dataset.film; const f = FILMS[filmKey];
    $$('.clip').forEach(x => x.classList.toggle('is-active', x === b));
    film.src = f.src; film.poster = f.poster; film.play().catch(() => {});
    $('#filmKind').textContent = f.kind; $('#filmTitle').textContent = f.title;
    muteFilm();
  }));
  // only run videos while on screen
  const vio = new IntersectionObserver(es => es.forEach(en => {
    const v = en.target.tagName === 'VIDEO' ? en.target : en.target.querySelector('video');
    if (!v) return;
    en.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { threshold: .2 });
  vio.observe(film); $$('.clip').forEach(c => vio.observe(c));

  /* ---------------- 5 · wall + deck ---------------- */
  const wall = $('#wall'), deck = $('#deck');
  const archive = [...RELEASES].sort((a, b) => b.year - a.year);
  // artwork sleeves fill the gaps between his releases
  const ART = ['speaker-collage-portrait.webp', 'star-silhouette-smoke.webp', 'speaker-cable-still-life.webp', 'torn-paper-banknote-eyes.webp', 'halftone-collage-white-fit.webp'];
  const pattern = [1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0]; // 1 = record, 0 = artwork
  let ri = 0, ai = 0;
  pattern.forEach(p => {
    if (p && ri < archive.length) {
      const r = archive[ri++];
      const el = document.createElement('button');
      el.className = 'lp'; el.dataset.rel = r.id;
      el.setAttribute('aria-label', `Put ${r.title} (${r.year}) on the deck`);
      el.innerHTML = `<img src="${r.cover}" alt="" loading="lazy"><span class="yr">${r.year}</span>`;
      wall.appendChild(el);
    } else {
      const a = document.createElement('div');
      a.className = 'art'; a.setAttribute('aria-hidden', 'true');
      a.innerHTML = `<img src="assets/img/${ART[ai++ % ART.length]}" alt="" loading="lazy">`;
      wall.appendChild(a);
    }
  });

  function loadRecord(id, fromRect) {
    const r = byId[id];
    const label = $('#vinylLabel');
    const finish = () => {
      deck.dataset.rel = id;
      label.style.backgroundImage = `url("${r.cover}")`;
      deck.classList.add('is-loaded');
      $('#deckNow').textContent = `${r.year} · ${r.tracks[0].t}`;
      $$('.lp').forEach(l => l.classList.toggle('is-on', l.dataset.rel === id));
      if (current === id + ':0' && !audio.paused) { sync(); return; }
      dropNeedle(id);
    };
    if (armOn || seq) armHome(true);
    startTable();
    if (!fromRect || reduce || !window.gsap) return finish();
    // sleeve lifts, the record slides out, then flies onto the platter
    const box = { left: fromRect.left + 'px', top: fromRect.top + 'px', width: fromRect.width + 'px', height: fromRect.height + 'px' };
    const disc = document.createElement('div');
    disc.className = 'lp-disc';
    disc.innerHTML = `<i style="background-image:url('${r.cover}')"></i>`;
    const sleeve = document.createElement('div');
    sleeve.className = 'lp-sleeve';
    sleeve.innerHTML = `<img src="${r.cover}" alt="">`;
    Object.assign(disc.style, box, { transform: 'scale(.94)' });
    Object.assign(sleeve.style, box);
    document.body.append(disc, sleeve);
    const w = fromRect.width;
    if (innerWidth < 760) lenis?.scrollTo(deck, { offset: -120, duration: .9 });
    const tl = gsap.timeline();
    tl.to([sleeve, disc], { y: -14, scale: 1.06, duration: .3, ease: 'power2.out' })
      .to(disc, { x: w * .62, rotation: 90, duration: .55, ease: 'power3.out' }, '+=.05')
      .to(sleeve, { y: 30, opacity: 0, rotation: -6, duration: .45, ease: 'power2.in' }, '+=.1')
      .add(() => {
        const to = $('#vinyl').getBoundingClientRect(), cur = disc.getBoundingClientRect();
        gsap.to(disc, {
          x: '+=' + (to.left + to.width / 2 - (cur.left + cur.width / 2)),
          y: '+=' + (to.top + to.height / 2 - (cur.top + cur.height / 2)),
          scale: (to.width / w), rotation: '+=300', duration: .9, ease: 'power3.inOut',
          onComplete: () => { finish(); gsap.to(disc, { opacity: 0, duration: .2, onComplete: () => disc.remove() }); sleeve.remove(); },
        });
      }, '-=.3');
  }


  /* ---------------- turntable: sound fx, tonearm, pitch, start/stop ---------------- */
  const sfx = (() => {
    let ac, noise, crackleSrc, crackleGain;
    const ctx = () => {
      if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); }
      if (ac.state === 'suspended') ac.resume();
      if (!noise) {
        noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
        const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      return ac;
    };
    const burst = (dur, freq, q, vol, type = 'bandpass') => {
      const c = ctx(); if (!c) return;
      const t = c.currentTime, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      src.buffer = noise; f.type = type; f.frequency.value = freq; f.Q.value = q;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      src.connect(f).connect(g).connect(c.destination); src.start(t); src.stop(t + dur + .05);
    };
    const tone = (f0, f1, dur, vol, type = 'sine') => {
      const c = ctx(); if (!c) return;
      const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
    };
    return {
      ctx,
      click(v = .25) { burst(.03, 3200, 4, v); tone(2100, 900, .03, v * .25); },          // cue lever
      clunk() { burst(.07, 700, 2, .35); tone(180, 70, .12, .35); },                        // start button
      whir(dur = 1) {                                                                        // arm swinging
        const c = ctx(); if (!c) return;
        const t = c.currentTime, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        src.buffer = noise; src.loop = true; f.type = 'bandpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(900, t + dur); f.Q.value = 6;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .15); g.gain.linearRampToValueAtTime(0, t + dur);
        src.connect(f).connect(g).connect(c.destination); src.start(t); src.stop(t + dur + .05);
      },
      hum(on) {                                                                              // motor + mains hum
        const c = on ? ctx() : ac; if (!c) return;
        if (on && !this._hum) {
          const g = c.createGain(); g.gain.value = 0; g.connect(c.destination);
          [[50, 1], [100, .5], [150, .2]].forEach(([f, v]) => { const o = c.createOscillator(), og = c.createGain(); o.frequency.value = f; og.gain.value = v; o.connect(og).connect(g); o.start(); });
          this._hum = g;
        }
        if (this._hum) this._hum.gain.setTargetAtTime(on ? .018 : 0, c.currentTime, on ? .25 : .12);
      },
      drop() { tone(95, 45, .18, .5); burst(.06, 1500, 1, .25, 'lowpass'); },              // needle hits vinyl
      crackle(level) {
        const c = level ? ctx() : ac; if (!c) return;
        if (level && !crackleSrc) {
          const len = c.sampleRate * 3, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
          for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * .006;
          for (let p = 0; p < 26; p++) { const at = Math.floor(Math.random() * (len - 400)), a = (Math.random() * .6 + .2) * (Math.random() < .5 ? -1 : 1); for (let k = 0; k < 300; k++) d[at + k] += a * Math.exp(-k / 30); }
          crackleSrc = c.createBufferSource(); crackleSrc.buffer = b; crackleSrc.loop = true;
          const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 700;
          crackleGain = c.createGain(); crackleGain.gain.value = 0;
          crackleSrc.connect(hp).connect(crackleGain).connect(c.destination); crackleSrc.start();
        }
        if (crackleGain) crackleGain.gain.setTargetAtTime(level, c.currentTime, .15);
      },
    };
  })();

  const arm = $('.tonearm__arm'), armFx = $('#armShadowFx');
  // tonearm geometry (SVG units): pivot, stylus tip at rest, platter centre
  const PIVOT = [860, 130], TIP = [777.5, 761], CENTER = [420, 428];
  const tipDist = deg => {
    const t = deg * Math.PI / 180, vx = TIP[0] - PIVOT[0], vy = TIP[1] - PIVOT[1];
    const x = PIVOT[0] + vx * Math.cos(t) - vy * Math.sin(t), y = PIVOT[1] + vx * Math.sin(t) + vy * Math.cos(t);
    return Math.hypot(x - CENTER[0], y - CENTER[1]);
  };
  const angleFor = radius => { let lo = 0, hi = 60; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; tipDist(m) > radius ? lo = m : hi = m; } return (lo + hi) / 2; };
  const ARM_REST = -3, ARM_PLAY = angleFor(318), ARM_END = angleFor(140); // lead-in groove → run-out near the label
  let armOn = false, seq = null;
  if (window.gsap) gsap.set(arm, { svgOrigin: '860 130', rotation: ARM_REST });
  const lift = (tl, at) => tl.to(arm, { scale: 1.035, duration: .35, ease: 'power2.out' }, at).to(armFx, { attr: { dx: -26, dy: 32, stdDeviation: 14 }, duration: .35 }, at);
  const lower = (tl, at) => tl.to(arm, { scale: 1, duration: .45, ease: 'power2.in' }, at).to(armFx, { attr: { dx: -14, dy: 18, stdDeviation: 9 }, duration: .45 }, at);

  // while the deck plays, the stylus tracks inward with the song
  function trackArm() {
    requestAnimationFrame(trackArm);
    if (!armOn || seq || !window.gsap || !deck.dataset.rel || !current?.startsWith(deck.dataset.rel + ':')) return;
    const dur = audio.duration; if (!dur || !isFinite(dur)) return;
    const t = scratch.active && scratch.live ? scratch.pos / sfx.ctx().sampleRate : audio.currentTime;
    gsap.set(arm, { rotation: ARM_PLAY + (ARM_END - ARM_PLAY) * Math.min(1, t / dur) });
  }
  requestAnimationFrame(trackArm);

  function startTable() { // platter spins up with motor hum and surface static, before the record lands
    if (!deck.classList.contains('is-spinning')) sfx.clunk();
    deck.classList.add('is-spinning');
    sfx.hum(true); sfx.crackle(.16);
  }

  function dropNeedle(id) {
    seq?.kill();
    if (!window.gsap || reduce) { gsap?.set(arm, { rotation: ARM_PLAY }); armOn = true; current = null; play(id + ':0'); return; }
    audio.pause();
    const tl = gsap.timeline({ onComplete: () => { seq = null; } });
    seq = tl;
    tl.add(() => startTable(), 0)                                              // already spinning if a sleeve was just picked
      .add(() => sfx.click(), .5);                                              // cue lever up
    lift(tl, .5);
    tl.add(() => sfx.whir(1.1), .9)
      .to(arm, { rotation: ARM_PLAY, duration: 1.1, ease: 'power2.inOut' }, .9)
      .add(() => sfx.click(.18), 2.05);                                         // cue lever down
    lower(tl, 2.1);
    tl.add(() => { sfx.drop(); sfx.crackle(.45); armOn = true; }, 2.55)
      .add(() => { seq = null; current = null; play(id + ':0'); sfx.crackle(.05); }, 3.05);
  }

  function armHome(fast) {
    seq?.kill();
    armOn = false;
    sfx.crackle(0);
    if (!window.gsap || reduce) { gsap?.set(arm, { rotation: ARM_REST }); if (!fast) { deck.classList.remove('is-spinning'); sfx.hum(false); } return; }
    const k = fast ? .6 : 1;
    const tl = gsap.timeline({ onComplete: () => { seq = null; sync(); } });
    seq = tl;
    tl.add(() => sfx.click(), 0);
    lift(tl, 0);
    tl.add(() => sfx.whir(.9 * k), .3)
      .to(arm, { rotation: ARM_REST, duration: .9 * k, ease: 'power2.inOut' }, .3);
    lower(tl, .3 + .9 * k);
    tl.add(() => { sfx.click(.2); if (!fast) { deck.classList.remove('is-spinning'); sfx.hum(false); } }, .75 + .9 * k);
  }

  // start / stop button
  const startStop = $('#startStop');
  const toggleDeck = () => {
    if (!deck.dataset.rel) return;
    sfx.clunk();
    const onDeck = current?.startsWith(deck.dataset.rel + ':');
    if (onDeck && !audio.paused) audio.pause();
    else if (onDeck && armOn) audio.play();
    else dropNeedle(deck.dataset.rel);
  };
  startStop.addEventListener('click', e => { e.stopPropagation(); toggleDeck(); });
  startStop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleDeck(); } });

  // pitch fader: ±8%, real pitch change, platter follows
  const pitch = $('#pitch'), knob = $('#pitchKnob'), read = $('#pitchRead'), vinylEl = $('#vinyl');
  let pitchVal = 0;
  function setPitch(v) {
    pitchVal = Math.max(-8, Math.min(8, Math.round(v * 10) / 10));
    knob.setAttribute('transform', `translate(0 ${95 + pitchVal * (85 / 8)})`);
    read.textContent = (pitchVal > 0 ? '+' : '') + pitchVal.toFixed(1) + '%';
    pitch.setAttribute('aria-valuenow', pitchVal);
    audio.preservesPitch = false; audio.mozPreservesPitch = false; audio.webkitPreservesPitch = false;
    audio.playbackRate = 1 + pitchVal / 100;
    vinylEl.style.animationDuration = (1.8 / (1 + pitchVal / 100)) + 's';
  }
  const svgEl = $('.tonearm');
  let pitchDrag = false;
  const pitchFromEvent = e => {
    const pt = svgEl.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svgEl.getScreenCTM().inverse());
    setPitch(((p.y - 330 - 95) / 85) * 8);
  };
  pitch.addEventListener('pointerdown', e => { e.stopPropagation(); pitchDrag = true; pitch.setPointerCapture(e.pointerId); pitchFromEvent(e); });
  pitch.addEventListener('pointermove', e => { if (pitchDrag) pitchFromEvent(e); });
  pitch.addEventListener('pointerup', () => { pitchDrag = false; sfx.click(.08); });
  pitch.addEventListener('dblclick', () => setPitch(0));
  pitch.addEventListener('click', e => e.stopPropagation());
  pitch.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setPitch(pitchVal + .5); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setPitch(pitchVal - .5); }
    if (e.key === '0') setPitch(0);
  });
  audio.addEventListener('loadedmetadata', () => setPitch(pitchVal)); // keep pitch across tracks


  /* ---------------- scratching ----------------
     Grab the record: the track is decoded into memory and played by an
     AudioWorklet that follows your hand, forwards, backwards or held still. */
  const scratch = { active: false, moved: false, node: null, ready: null, loadedSrc: null, pos: 0, wasPlaying: false };
  const bufCache = new Map();
  const getBuffer = src => {
    const c = sfx.ctx(); if (!c) return Promise.reject();
    if (!bufCache.has(src)) bufCache.set(src, fetch(src).then(r => r.arrayBuffer()).then(b => c.decodeAudioData(b)));
    return bufCache.get(src);
  };
  const WORKLET = `class S extends AudioWorkletProcessor{constructor(){super();this.l=null;this.r=null;this.pos=0;this.rate=0;this.target=0;this.n=0;
    this.port.onmessage=e=>{const d=e.data;if(d.l){this.l=d.l;this.r=d.r}if(d.pos!=null)this.pos=d.pos;if(d.rate!=null)this.target=d.rate}}
    process(i,o){const L=o[0][0],R=o[0][1]||o[0][0];if(!this.l)return true;const len=this.l.length;
    for(let k=0;k<L.length;k++){this.rate+=(this.target-this.rate)*.006;let p=this.pos;if(p<0)p=0;if(p>len-2)p=len-2;
    const a=p|0,f=p-a,v=Math.min(1,Math.abs(this.rate)*8);L[k]=(this.l[a]*(1-f)+this.l[a+1]*f)*v;R[k]=(this.r[a]*(1-f)+this.r[a+1]*f)*v;this.pos=Math.max(0,Math.min(len-2,this.pos+this.rate))}
    if(++this.n%6===0)this.port.postMessage(this.pos);return true}}registerProcessor('scratch',S);`;
  function ensureWorklet() {
    if (scratch.ready) return scratch.ready;
    const c = sfx.ctx(); if (!c || !c.audioWorklet) return (scratch.ready = Promise.reject());
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }));
    scratch.ready = c.audioWorklet.addModule(url).then(() => {
      scratch.node = new AudioWorkletNode(c, 'scratch', { outputChannelCount: [2] });
      const g = c.createGain(); g.gain.value = .9;
      scratch.node.connect(g).connect(c.destination);
      scratch.node.port.onmessage = e => { scratch.pos = e.data; };
    });
    return scratch.ready;
  }
  function deckTrackSrc() {
    if (!deck.dataset.rel || !current?.startsWith(deck.dataset.rel + ':')) return null;
    const [rid, idx] = current.split(':'); return byId[rid].tracks[+idx].src;
  }
  function prepScratch() { // decode ahead so the first grab has sound
    const src = deckTrackSrc(); if (!src) return;
    Promise.all([ensureWorklet(), getBuffer(src)]).then(([, buf]) => {
      if (scratch.loadedSrc === src) return;
      scratch.loadedSrc = src;
      const l = buf.getChannelData(0), r = buf.numberOfChannels > 1 ? buf.getChannelData(1) : l;
      scratch.node.port.postMessage({ l: new Float32Array(l), r: new Float32Array(r), rate: 0 });
    }).catch(() => {});
  }
  audio.addEventListener('playing', prepScratch);

  let grab = null, rot = 0;
  const angleAt = e => { const r = vinylEl.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  vinylEl.addEventListener('pointerdown', e => {
    if (!deck.classList.contains('is-loaded') || seq) return;
    e.preventDefault(); e.stopPropagation();
    try { vinylEl.setPointerCapture(e.pointerId); } catch {}
    const src = deckTrackSrc(), live = armOn && src && scratch.loadedSrc === src && scratch.node;
    // freeze the spin where it is, then drive the rotation by hand
    const m = new DOMMatrix(getComputedStyle(vinylEl).transform);
    rot = (Math.atan2(m.b, m.a) * 180 / Math.PI) + (parseFloat(vinylEl.style.rotate) || 0);
    vinylEl.style.animation = 'none'; vinylEl.style.rotate = '0deg'; vinylEl.style.transform = `rotate(${rot}deg)`;
    scratch.active = true; scratch.moved = false; scratch.wasPlaying = !audio.paused; scratch.live = !!live;
    grab = { a: angleAt(e), t: performance.now(), vel: 0, lastMove: performance.now() };
    if (live) {
      const sr = sfx.ctx().sampleRate;
      scratch.node.port.postMessage({ pos: audio.currentTime * sr, rate: 0 });
      audio.pause();
    }
    deck.classList.add('is-scratching');
    requestAnimationFrame(scratchLoop);
  });
  vinylEl.addEventListener('pointermove', e => {
    if (!grab) return;
    const a = angleAt(e), now = performance.now();
    let d = a - grab.a; if (d > 180) d -= 360; if (d < -180) d += 360;
    const dt = Math.max(1, now - grab.t);
    if (Math.abs(d) > .4) scratch.moved = true;
    rot += d; vinylEl.style.transform = `rotate(${rot}deg)`;
    grab.vel = (d / dt) * 1000; // deg per second
    grab.a = a; grab.t = now; grab.lastMove = now;
    if (scratch.live) scratch.node.port.postMessage({ rate: (grab.vel / 200) * (1 + pitchVal / 100) }); // 33⅓ rpm = 200°/s
  });
  function scratchLoop() {
    if (!grab) return;
    if (scratch.live && performance.now() - grab.lastMove > 45) scratch.node.port.postMessage({ rate: 0 }); // held still
    requestAnimationFrame(scratchLoop);
  }
  const release = () => {
    if (!grab) return;
    grab = null;
    deck.classList.remove('is-scratching');
    if (scratch.live) {
      const sr = sfx.ctx().sampleRate;
      scratch.node.port.postMessage({ rate: 0 });
      audio.currentTime = Math.max(0, scratch.pos / sr);
    }
    // hand the spin back to CSS from the current angle
    vinylEl.style.transform = ''; vinylEl.style.animation = ''; vinylEl.style.rotate = `${rot}deg`;
    scratch.active = false;
    if (scratch.live && scratch.wasPlaying) audio.play();
    else sync();
  };
  vinylEl.addEventListener('pointerup', release);
  vinylEl.addEventListener('pointercancel', release);

  // click to load, or drag onto the deck (mouse/pen)
  let drag = null;
  wall.addEventListener('pointerdown', e => {
    const lp = e.target.closest('.lp'); if (!lp) return;
    drag = { lp, x: e.clientX, y: e.clientY, ghost: null, type: e.pointerType };
  });
  addEventListener('pointermove', e => {
    if (!drag || drag.type === 'touch') return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.ghost && Math.hypot(dx, dy) > 6) {
      const r = drag.lp.getBoundingClientRect();
      drag.ghost = document.createElement('div');
      drag.ghost.className = 'lp-ghost';
      drag.ghost.innerHTML = `<img src="${byId[drag.lp.dataset.rel].cover}" alt="">`;
      Object.assign(drag.ghost.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      drag.ox = e.clientX - r.left; drag.oy = e.clientY - r.top;
      document.body.appendChild(drag.ghost);
      drag.lp.classList.add('is-on');
      document.body.style.cursor = 'grabbing';
    }
    if (drag.ghost) {
      drag.ghost.style.left = e.clientX - drag.ox + 'px';
      drag.ghost.style.top = e.clientY - drag.oy + 'px';
      drag.ghost.style.transform = `rotate(${Math.max(-12, Math.min(12, dx * .03))}deg)`;
      const d = deck.getBoundingClientRect();
      deck.classList.toggle('is-over', e.clientX > d.left && e.clientX < d.right && e.clientY > d.top && e.clientY < d.bottom);
    }
  });
  addEventListener('pointerup', e => {
    if (!drag) return;
    const { lp, ghost } = drag; drag = null;
    document.body.style.cursor = '';
    if (!ghost) { loadRecord(lp.dataset.rel, lp.getBoundingClientRect()); return; }
    const over = deck.classList.contains('is-over');
    deck.classList.remove('is-over');
    const rect = ghost.getBoundingClientRect(); ghost.remove();
    if (over) loadRecord(lp.dataset.rel, rect);
    else lp.classList.toggle('is-on', deck.dataset.rel === lp.dataset.rel);
  });
  deck.addEventListener('click', e => { if (!e.target.closest('.deck__platter')) return; if (scratch.moved) { scratch.moved = false; return; } toggleDeck(); });

  /* ---------------- forms (not connected yet) ---------------- */
  $$('[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const msg = f.parentElement.querySelector('.form-msg');
    msg.textContent = "You're on the list. (Preview: not sent anywhere yet.)";
    f.reset();
  }));

  /* ---------------- red string ---------------- */
  const main = $('main'), svg = $('#string'), path = $('#stringPath');
  let samples = [], total = 0;
  function buildString() {
    const knots = $$('[data-knot]', main);
    const mr = main.getBoundingClientRect();
    const W = main.offsetWidth, H = main.scrollHeight;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.height = H + 'px';
    const pts = [];
    knots.forEach(k => {
      const r = k.getBoundingClientRect(), x0 = r.left - mr.left, y0 = r.top - mr.top;
      if (k.dataset.eye) { // circle an eye inside an object-fit:cover image
        const [ex, ey, erx, ery] = k.dataset.eye.split(',').map(Number);
        const nw = k.naturalWidth || 736, nh = k.naturalHeight || 982;
        const sc = Math.max(r.width / nw, r.height / nh), dw = nw * sc, dh = nh * sc;
        const ox = (r.width - dw) * .5, oy = (r.height - dh) * .38;
        pts.push({ eye: true, cx: x0 + ox + dw * ex / 100, cy: y0 + oy + dh * ey / 100, rx: dw * erx / 100, ry: dh * ery / 100 });
        return;
      }
      if (k.dataset.in) { // wire runs into the top of the image and out the bottom (behind it)
        pts.push({ x: x0 + r.width * k.dataset.in / 100, y: y0 + 1 });
        pts.push({ x: x0 + r.width * k.dataset.out / 100, y: y0 + r.height - 1, straight: true });
      } else pts.push({ x: x0 + r.width / 2, y: y0 + (k.dataset.last !== undefined ? 0 : r.height / 2) });
    });
    // start at the signature; drift off-centre between knots
    const sway = W < 760 ? W * .22 : W * .3;
    pts.forEach(p => { if (p.eye) { p.x = p.cx + p.rx; p.y = p.cy; } });
    let d = `M${pts[0].x},${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], dy = b.y - a.y, sw = Math.min(sway, Math.abs(dy) * .35), s = i % 2 ? sw : -sw;
      if (b.eye) { // swing in from the right, then one full loop around the eye (down first)
        d += ` C${a.x + s},${a.y + dy * .45} ${b.x + b.rx * 2.2},${b.y - b.ry * 3} ${b.x},${b.y}`;
        d += ` A${b.rx},${b.ry} 0 1 1 ${b.cx - b.rx},${b.cy} A${b.rx},${b.ry} 0 1 1 ${b.x},${b.y}`;
        continue;
      }
      if (b.straight) { d += ` L${b.x},${b.y}`; continue; }
      const next = pts[i + 1];
      if (next && next.straight) { d += ` C${a.x + s},${a.y + dy * .45} ${b.x},${b.y - dy * .35} ${b.x},${b.y}`; continue; } // drop in vertically
      const out = a.straight ? 0 : s; // leave the cash vertically
      d += ` C${a.x + out},${a.y + dy * .45} ${b.x - s * .6},${b.y - dy * .45} ${b.x},${b.y}`;
    }
    path.setAttribute('d', d);
    total = path.getTotalLength();
    path.style.strokeDasharray = total;
    samples = [];
    const N = 400;
    for (let i = 0; i <= N; i++) { const l = (i / N) * total; samples.push({ l, y: path.getPointAtLength(l).y }); }
    drawString();
  }
  function drawString() {
    if (!total) return;
    if (reduce) { path.style.strokeDashoffset = 0; return; }
    const target = scrollY + innerHeight * .62 - (main.getBoundingClientRect().top + scrollY);
    let l = total;
    for (const s of samples) { if (s.y > target) { l = s.l; break; } }
    path.style.strokeDashoffset = total - l;
  }
  const ro = new ResizeObserver(() => buildString());
  ro.observe(main);
  addEventListener('load', buildString);

  /* ---------------- motion ---------------- */
  let lastY = 0;
  function onScroll(y) {
    drawString();
    nav.classList.toggle('is-hidden', y > lastY && y > 200);
    lastY = y;
  }

  // split wordmark into letters
  const mark = $('.hero__mark');
  mark.innerHTML = [...mark.textContent].map(c => `<span class="ch">${c}</span>`).join('');

  let heroDone = false;
  function heroIn(delay = 0) {
    if (heroDone || reduce || !window.gsap) return; heroDone = true;
    const tl = gsap.timeline({ delay });
    tl.from('.hero__img img', { scale: 1.15, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0)
      .from('.hero__mark .ch', { yPercent: 110, opacity: 0, duration: .9, stagger: .06, ease: 'expo.out' }, .2)
      .from('.hero__sig', { opacity: 0, x: -30, duration: .8, ease: 'power3.out' }, .7)
      .from(['.hero__kicker', '.hero .tagline', '.hero__cta', '.hero__ticker'], { opacity: 0, y: 16, duration: .7, stagger: .08, ease: 'power3.out' }, .8);
  }

  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      lenis = new Lenis({ lerp: .1, smoothWheel: true });
      lenis.on('scroll', ({ scroll }) => { ScrollTrigger.update(); onScroll(scroll); });
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

    const rise = (sel, opts = {}) => $$(sel).forEach(el => gsap.from(el, {
      y: 40, opacity: 0, duration: 1, ease: 'power3.out', ...opts,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    }));
    rise('.music__head'); rise('.release'); rise('.watch__next'); rise('.ray__copy');
    rise('.archive__head'); rise('.wall'); rise('.deck'); rise('.with__copy .label'); rise('.ticket'); rise('.shows__book');
    gsap.fromTo('.film', { clipPath: 'inset(12% 8% 12% 8% round 44px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.film', start: 'top 80%', once: true } });

    gsap.fromTo('.music__bgword', { xPercent: -42 }, { xPercent: -58, ease: 'none', scrollTrigger: { trigger: '.music', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.stage__ray', { y: 70 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.music', start: 'top bottom', end: 'bottom top', scrub: true } });

    gsap.from('.pola', { y: -120, opacity: 0, rotation: (i) => [-25, 22, 18, -20][i], duration: 1, stagger: .12, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.ray', start: 'top 60%', once: true } });
    gsap.from('.ray__fig', { opacity: 0, scale: .94, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: '.ray', start: 'top 65%', once: true } });
    gsap.from('.ray__spot', { opacity: 0, duration: 1.2, scrollTrigger: { trigger: '.ray', start: 'top 70%', once: true } });

    gsap.fromTo('.interlude__frame img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.interlude', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.from('.with__names li', { opacity: 0, y: 30, duration: .7, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '.with', start: 'top 70%', once: true } });
    gsap.from('.join__inner > *', { opacity: 0, y: 30, duration: .8, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.join', start: 'top 60%', once: true } });
  } else {
    addEventListener('scroll', () => onScroll(scrollY), { passive: true });
  }

  // entry
  if (store.get('rf_entered')) { gate.hidden = true; heroIn(.1); }
  else { lenis?.stop(); gate.querySelector('#gateEnter').focus(); }
})();
