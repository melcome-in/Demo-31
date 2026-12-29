(() => {
  const W = window.WEDDING, A = window.ART;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- dates and links ---------- */
  const start = new Date(W.date);
  const end = new Date(start.getTime() + W.durationHours * 36e5);
  const fmt = (opts, locale = 'en-GB') => new Intl.DateTimeFormat(locale, { timeZone: W.timeZone, ...opts }).format(start);
  const dayNo = +fmt({ day: 'numeric' });
  const suffix = dayNo > 10 && dayNo < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][dayNo % 10] || 'th';
  const hour = +fmt({ hour: '2-digit', hourCycle: 'h23' });
  const clock = fmt({ hour: 'numeric', minute: '2-digit' }, 'en-US').replace(/\u202f/g, ' ');
  const partOfDay = clock === '12:00 PM' ? 'Noon'
    : hour < 12 ? 'in the Morning' : hour < 16 ? 'in the Afternoon' : 'in the Evening';
  const D = {
    words: `${fmt({ weekday: 'long' })}, the ${dayNo}${suffix} of ${fmt({ month: 'long' })}, ${fmt({ year: 'numeric' })}`,
    weekday: fmt({ weekday: 'long' }).toUpperCase(),
    day: fmt({ day: '2-digit' }),
    month: fmt({ month: 'long' }).toUpperCase(),
    year: fmt({ year: 'numeric' }),
    short: `${fmt({ weekday: 'short' })} ${dayNo} ${fmt({ month: 'short' })}`,
    time: `${clock.replace(/ [AP]M/, '')} ${partOfDay}`
  };
  const stamp = d => d.toISOString().replace(/[-:]|\.\d+/g, '');
  const url = (base, params) => esc(`${base}?${new URLSearchParams(params)}`);
  const link = {
    map: url('https://www.google.com/maps/search/', { api: 1, query: W.mapQuery }),
    embed: url('https://maps.google.com/maps', { q: W.mapQuery, z: 15, output: 'embed' }),
    calendar: url('https://calendar.google.com/calendar/render', {
      action: 'TEMPLATE',
      text: `Nikah · ${W.groom} & ${W.bride}`,
      dates: `${stamp(start)}/${stamp(end)}`,
      details: W.calendarNote,
      location: `${W.venue}, ${W.region}`
    })
  };
  const ext = 'target="_blank" rel="noreferrer"';
  const parents = (label, names) => names ? `<p class="rel">${label} <b>${esc(names)}</b></p>` : '';

  /* ---------- the six pages ---------- */
  const PAGES = [
    { id: 'cover', label: 'Cover', dark: true, html: () => `
      ${A.coverArch()}${A.lantern('l')}${A.lantern('r')}
      ${A.bouquet('bq bl sway')}${A.bouquet('bq br sway delay')}
      <div class="z">
        <p class="ar" lang="ar" dir="rtl">${W.bismillah}</p>
        <p class="cap">${esc(W.coverIntro)}</p>
        <div class="names"><h1 class="gold">${esc(W.groom)}</h1><span class="amp">&amp;</span><h1 class="gold">${esc(W.bride)}</h1></div>
        <p class="cap">${esc(W.coverInvite)}</p>
        ${A.rule()}
        <p class="when">${D.words}</p>
        <p class="where">${esc(W.venue)} · ${esc(W.city)}</p>
      </div>` },
    { id: 'story', label: 'Our story', html: () => `
      ${A.bouquet('bq tr sway')}${A.bouquet('bq bl sway delay')}
      <div class="z">
        ${A.rings('story-rings')}
        <div class="head"><p class="cap rose">${esc(W.storyLabel)}</p><h2 class="title">${esc(W.storyTitle)}</h2>${A.flourish()}</div>
        <p class="quote"><span class="open">“</span>${esc(W.story)}”</p>
      </div>` },
    { id: 'invite', label: 'Invitation', html: () => `
      ${A.bouquet('bq tl sway')}${A.bouquet('bq br sway delay')}
      <div class="z">
        ${A.seal('small-seal', W.initials)}
        <p class="cap rose">${esc(W.blessing)}</p>
        <p class="body ital">${W.inviteLines.map(esc).join('<br>')}</p>
        <h2 class="nm rose-t">${esc(W.groom)}</h2>${parents('S/O', W.groomParents)}
        <span class="with">with</span>
        <h2 class="nm rose-t">${esc(W.bride)}</h2>${parents('D/O', W.brideParents)}
        ${A.rule()}
        <p class="house">${esc(W.region)}</p>
      </div>` },
    { id: 'date', label: 'Save the date', html: () => `
      ${A.bouquet('bq tl sway')}${A.bouquet('bq br sway delay')}
      <div class="z">
        <p class="cap rose">${esc(W.dateLabel)}</p>
        <h2 class="title">${esc(W.dateTitle)}</h2>
        ${A.rule()}
        <div class="datebox"><span>${D.weekday}</span><b class="rose-t">${D.day}</b><span>${D.year}</span></div>
        <p class="month">${D.month}</p>
        <p class="time">${D.time}</p>
        <a class="btn ghost" href="${link.calendar}" ${ext}>${A.icon('calendar')}Add to calendar</a>
      </div>` },
    { id: 'venue', label: 'Venue', html: () => `
      <div class="bldg">
        ${A.palace()}
        <div class="in">
          <p class="cap">The Venue</p>
          <h3>${esc(W.venue)}</h3>
          <p class="addr">${esc(W.address)}</p>
          <a class="map" href="${link.map}" ${ext} aria-label="Open the venue in Google Maps">
            <iframe title="Venue map" src="${link.embed}" loading="lazy" tabindex="-1" referrerpolicy="no-referrer-when-downgrade"></iframe>
            <small>Tap to open map</small>
          </a>
          <div class="facts">
            <div><span class="k">Date</span><span class="v">${D.short}</span></div>
            <div><span class="k">Time</span><span class="v">${clock}</span></div>
          </div>
          <a class="btn rosy" href="${link.map}" ${ext}>${A.icon('pin')}Get directions</a>
        </div>
      </div>` },
    { id: 'close', label: 'With love', html: () => `
      <div class="z top"><p class="cap rose">${esc(W.thanksLabel)}</p><h2 class="title rose-t">${esc(W.thanksTitle)}</h2>${A.rule()}</div>
      <div class="close-seal">${A.wreath('close-wreath')}${A.seal('big-seal', W.initials)}</div>
      <div class="z bot">
        <p class="body ital">${esc(W.thanks)}</p>
        <p class="fam">${esc(W.families)}</p>
        <p class="hashtag">${esc(W.hashtag)}</p>
        <div class="btns"><a class="btn" href="${link.calendar}" ${ext}>Add to calendar</a><button class="btn ghost" id="again">Open again</button></div>
      </div>` }
  ];

  const corners = ['tl', 'tr', 'bl', 'br'].map(c => `<span class="cn ${c}">${A.corner()}</span>`).join('');
  const door = side => `<div class="door ${side}"><div class="gate-art">${A.gate(side)}
    <div class="gate-top"><p class="cap">The Nikah of</p><p class="gate-names gold">${esc(W.groomShort)} <span>&amp;</span> ${esc(W.brideShort)}</p></div></div></div>`;

  document.title = `${W.groom} & ${W.bride} — Wedding Invitation`;
  document.getElementById('root').innerHTML = `
    <div class="stage">
      ${A.defs()}
      <main class="deck">${PAGES.map((p, i) => `
        <section id="${p.id}" class="slide s-${p.id}${p.dark ? ' dark' : ''}" aria-label="${p.label}">
          ${p.html()}${corners}
          ${i < PAGES.length - 1 ? `<button class="next" aria-label="Next" data-go="${i + 1}">${A.icon('down')}</button>` : ''}
        </section>`).join('')}
        <footer class="credit">Need a Wedding Invitation Website Like This? DM <a href="https://www.instagram.com/melcome.in/" target="_blank" rel="noopener noreferrer">@melcome.in</a></footer>
      </main>
      ${calm ? '' : '<canvas id="dust" aria-hidden="true"></canvas>'}
      <nav class="dots" aria-label="Sections">${PAGES.map((p, i) => `<button aria-label="${p.label}" data-go="${i}"></button>`).join('')}</nav>
      <div id="gate" role="dialog" aria-label="Sealed invitation">
        ${door('l')}${door('r')}
        <button class="seal" aria-label="Break the seal to open the invitation"><span class="pulse"></span><span class="pulse"></span>${A.seal('gate-seal', W.initials)}</button>
        <div class="gate-hint">Tap the seal to open</div>
      </div>
    </div>`;

  /* ---------- page navigation and reveals ---------- */
  const $ = s => document.querySelector(s);
  const stage = $('.stage'), deck = $('.deck'), gate = $('#gate'), nav = $('.dots');
  const slides = [...document.querySelectorAll('.slide')], dots = [...nav.children];

  const hideUnseen = () => slides.forEach((s, i) => s.classList.toggle('wait', !calm && i > 0));
  const setCurrent = i => {
    dots.forEach((d, j) => d.classList.toggle('on', i === j));
    nav.classList.toggle('dark', !!PAGES[i].dark);
  };
  const goTo = i => deck.scrollTo({ top: slides[i].offsetTop, behavior: calm ? 'auto' : 'smooth' });

  stage.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (b) goTo(+b.dataset.go);
  });
  const watcher = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    if (e.intersectionRatio > .25) e.target.classList.remove('wait');
    if (e.intersectionRatio > .5) setCurrent(slides.indexOf(e.target));
  }), { root: deck, threshold: [.25, .5, .75] });

  /* ---------- background music: starts when the seal is tapped, loops, pauses when the tab is hidden ---------- */
  const music = W.music ? new Audio(encodeURI(W.music)) : null;
  let playing = false;
  const playMusic = () => {
    if (!music) return;
    playing = true;
    music.play().catch(() => { playing = false; });
  };
  if (music) {
    music.loop = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) music.pause();
      else if (playing) playMusic();
    });
  }

  /* ---------- the sealed doors ---------- */
  let state;
  const setGate = s => {
    state = s;
    gate.className = s;
    gate.setAttribute('aria-hidden', s === 'gone');
    stage.classList.toggle('closed', s === 'closed');
  };
  $('.seal').addEventListener('click', () => {
    if (state !== 'closed') return;
    setGate('open');
    playMusic();
    setTimeout(() => setGate('gone'), calm ? 50 : 1800);
  });
  $('#again').addEventListener('click', () => {
    deck.style.scrollBehavior = 'auto';
    deck.scrollTo({ top: 0 });
    deck.style.scrollBehavior = '';
    hideUnseen();
    setGate('closed');
  });

  hideUnseen();
  setCurrent(0);
  setGate(new URLSearchParams(location.search).has('open') ? 'gone' : 'closed');  // ?open skips the doors
  slides.forEach(s => watcher.observe(s));

  /* ---------- floating gold and rose dust ---------- */
  const canvas = $('#dust');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  const fit = () => {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    w = box.width; h = box.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const rnd = (min, max) => min + Math.random() * (max - min);
  const motes = Array.from({ length: 46 }, () => ({
    x: Math.random(), y: Math.random(), size: rnd(.4, 1.9), rise: rnd(8e-5, 33e-5),
    phase: rnd(0, 6.28), drift: rnd(0, 6e-4) * .3,
    rgb: Math.random() < .35 ? ['214,128,120', '240,170,160'] : ['232,200,130', '255,226,160']
  }));
  const draw = t => {
    ctx.clearRect(0, 0, w, h);
    ctx.shadowBlur = 6;
    for (const m of motes) {
      m.y -= m.rise;
      m.x += Math.sin(t / 2400 + m.phase) * m.drift;
      if (m.y < -.02) { m.y = 1.02; m.x = Math.random(); }
      ctx.fillStyle = `rgba(${m.rgb[0]},${.35 + .45 * Math.sin(t / 700 + m.phase * 3) ** 2})`;
      ctx.shadowColor = `rgba(${m.rgb[1]},.9)`;
      ctx.beginPath();
      ctx.arc(m.x * w, m.y * h, m.size, 0, 6.28);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  addEventListener('resize', fit);
  fit();
  requestAnimationFrame(draw);
})();
