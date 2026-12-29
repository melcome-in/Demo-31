/* Vector artwork: flowers, leaves, lanterns, arches and the venue drawing.
   Every function returns an SVG (or HTML) string. */
window.ART = (() => {
  // tone: [base colour, tip colour]
  const TONES = {
    white: ['#e9e2d6', '#ffffff'],
    pearl: ['#e3d3c6', '#ffffff'],
    blush: ['#e6a4a2', '#fde9e4'],
    softblush: ['#e3a5a3', '#fff0ec'],
    wine: ['#4f0a17', '#a3233a'],
    ivory: ['#e6d6bd', '#fffdf7']
  };
  const SETS = {
    bridal: { main: 'softblush', second: 'pearl', third: 'pearl', small: 'white' },
    wine: { main: 'wine', second: 'wine', third: 'ivory', small: 'white' }
  };

  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const place = (x, y, rot, body) => `<g transform="translate(${x} ${y}) rotate(${rot})">${body}</g>`;
  const svg = (cls, box, body, extra = '') =>
    `<svg class="${cls}" viewBox="${box}" aria-hidden="true" ${extra}>${body}</svg>`;

  /* ---------- gradients shared by all drawings ---------- */
  const stops = list => list.map(([o, c, a]) =>
    `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('');
  const linear = (id, dir, list) => {
    const [x1, y1, x2, y2] = dir;
    return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(list)}</linearGradient>`;
  };
  const defs = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${
    Object.entries(TONES).map(([k, [a, b]]) => linear(`p-${k}`, [0, 1, 0, 0], [[0, a], [1, b]])).join('')
  }${linear('leafA', [0, 0, 1, 0], [[0, '#4f6b4c'], [1, '#9db38b']])
  }${linear('leafB', [0, 0, 1, 0], [[0, '#748b6b'], [1, '#c6d2b4']])
  }${linear('leafEuc', [0, 0, 1, 1], [[0, '#7f9a8b'], [1, '#cddbd1']])
  }${linear('lanternGold', [0, 0, 1, 1], [[0, '#a87b2f'], [.45, '#f3dc9f'], [1, '#9a6e28']])
  }${linear('archIvory', [0, 0, 0, 1], [[0, '#fffcf5'], [.6, '#f8efdf'], [1, '#ecdcbf']])
  }${linear('goldLine', [0, 0, 1, 1], [[0, '#b8904f'], [.5, '#f0d9a4'], [1, '#b8904f']])
  }<radialGradient id="lanternGlow" cx=".5" cy=".7" r=".7">${
    stops([[0, '#fff6d6'], [.5, '#ffd77e'], [1, '#d48d2e']])}</radialGradient></defs></svg>`;

  /* ---------- botanicals ---------- */
  const petal = (len, w) => {
    const x = len * w;
    return `M0 0C${-x} ${-len * .25} ${-x} ${-len * .95} 0 ${-len}C${x} ${-len * .95} ${x} ${-len * .25} 0 0Z`;
  };
  const petalPath = (len, w, tone, line, turn) =>
    `<path d="${petal(len, w)}" fill="url(#p-${tone})" stroke="${TONES[tone][0]}" stroke-opacity="${line}" stroke-width=".6" transform="rotate(${turn})"/>`;

  // Full bloom: four rings of petals, largest first
  const bloom = (x, y, r, tone, rot = 0) => {
    const rings = [[7, 1, 0, .7], [6, .8, 26, .66], [5, .6, 8, .62], [4, .4, 45, .6]];
    return place(x, y, rot,
      rings.map(([n, size, start, w]) => times(n, i => petalPath(r * size, w, tone, .35, start + i * 360 / n))).join('') +
      `<circle r="${r * .16}" fill="${TONES[tone][0]}" opacity=".75"/>` +
      `<path d="M0 ${-r * .1}a${r * .1} ${r * .1} 0 1 1 ${-r * .1} ${r * .12}" fill="none" stroke="#fff" stroke-opacity=".5"/>`);
  };

  const blossom = (x, y, r, tone, rot = 0) => place(x, y, rot,
    times(5, i => petalPath(r, .5, tone, .5, i * 72)) +
    `<circle r="${r * .2}" fill="#e8c06a"/><circle r="${r * .09}" fill="#c99a3f"/>`);

  const bud = (x, y, r, tone, rot = 0) => {
    const sepal = (s, fill) => `<path d="M0 ${r * .1}q${s * r * .5} ${-r * .2} ${s * r * .55} ${-r * .7}q${-s * r * .35} ${r * .2} ${-s * r * .55} ${r * .7}z" fill="url(#${fill})"/>`;
    return place(x, y, rot,
      `<path d="M0 0V${r * 1.6}" stroke="#6f8a64" stroke-width="1.4"/>` +
      petalPath(r, .55, tone, .5, 0) + sepal(-1, 'leafB') + sepal(1, 'leafA'));
  };

  const leaf = (x, y, len, rot, fill = 'leafA') => {
    const h = len * .28;
    return place(x, y, rot,
      `<path d="M0 0C${len * .3} ${-h} ${len * .75} ${-h} ${len} 0C${len * .75} ${h} ${len * .3} ${h} 0 0Z" fill="url(#${fill})"/>` +
      `<path d="M0 0Q${len * .5} ${-h * .12} ${len * .95} 0" stroke="#fff" stroke-opacity=".35" stroke-width=".8" fill="none"/>`);
  };

  const eucalyptus = (x, y, len, rot) => place(x, y, rot,
    `<path d="M0 0Q${len * .5} -6 ${len} 0" stroke="#7d9280" stroke-width="1.5" fill="none"/>` +
    times(9, i => {
      const at = .12 + i * .11, r = 11 - at * 4, side = i % 2 ? 1 : -1;
      return `<ellipse cx="${at * len}" cy="${side * (r + 1)}" rx="${r}" ry="${r * .88}" fill="url(#leafEuc)" stroke="#6d8879" stroke-opacity=".35" stroke-width=".6"/>`;
    }));

  const pearls = list => list.map(([x, y, r]) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#e2d6c4" stroke-width=".6"/>` +
    `<circle cx="${x}" cy="${y}" r="${r * .35}" fill="#f1dfb5"/>`).join('');

  const bouquet = (cls, set = 'bridal') => {
    const c = SETS[set];
    const leaves = [-170, -130, -95, -60, -25, 10, 45, 80, 115, 150];
    return svg(cls, '0 0 400 400',
      leaves.map((a, i) => leaf(200, 200, 120 + i % 3 * 22, a, i % 2 ? 'leafB' : 'leafA')).join('') +
      eucalyptus(200, 200, 175, -40) + eucalyptus(200, 200, 160, 140) + eucalyptus(200, 200, 150, 65) +
      pearls([[95, 150, 5], [80, 175, 4], [110, 120, 4], [300, 285, 5], [320, 260, 4],
        [285, 315, 4], [300, 110, 4], [130, 300, 5], [112, 320, 4], [325, 150, 3.5]]) +
      bud(290, 95, 14, c.second, 35) + bud(95, 290, 13, c.main, -140) +
      blossom(130, 135, 24, c.small, 12) + blossom(275, 275, 22, c.small, -8) +
      bloom(250, 160, 46, c.second, -18) + bloom(238, 252, 36, c.third, 20) +
      bloom(175, 205, 64, c.main, 8) + blossom(150, 275, 18, c.third, 30));
  };

  const wreath = cls => {
    const c = SETS.bridal, mid = 150, r = 118;
    const vine = times(30, i => {
      const deg = i * 12;
      if (deg > 100 && deg < 150) return '';          // gap left for the lower flowers
      const a = deg * Math.PI / 180, odd = i % 2;
      return leaf(mid + Math.cos(a) * r, mid + Math.sin(a) * r, 26 + i % 3 * 5, deg + 90 + (odd ? 35 : -35), odd ? 'leafA' : 'leafB');
    });
    return svg(cls, '0 0 300 300',
      `<circle cx="150" cy="150" r="118" fill="none" stroke="#7b8f6f" stroke-width="1.5"/>${vine}` +
      bloom(70, 232, 30, c.main, 10) + bloom(102, 258, 20, c.second, -20) + blossom(44, 200, 14, c.small) +
      bloom(238, 62, 22, c.second, 30) + blossom(262, 92, 12, c.small) + bud(210, 40, 9, c.main, -50));
  };

  /* ---------- small ornaments ---------- */
  const rings = cls => svg(cls, '0 0 140 100',
    '<g fill="none" stroke="url(#goldLine)" stroke-width="4"><circle cx="54" cy="58" r="28"/><circle cx="86" cy="58" r="28"/></g>' +
    '<path d="M48 26l6-9 6 9-6 6z" fill="#fff" stroke="#c9a467" stroke-width="1.2"/>' +
    blossom(100, 26, 10, 'blush') + leaf(92, 30, 16, 160) + leaf(108, 30, 14, 20, 'leafB'));

  const flourish = () => {
    const half = '<path d="M6 12H94M96 12C104 12 106 5 112 5C116 5 117 9 114 10.5C112 11.5 110 10 111 8.5M100 12C108 12 110 19 115 19C118 19 119 16 117 14.5" fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round"/><circle cx="90" cy="12" r="1.6" fill="currentColor"/>';
    return svg('flourish', '0 0 240 24',
      `${half}<g transform="translate(240 0) scale(-1 1)">${half}</g><path d="M120 5.5L123.5 12L120 18.5L116.5 12Z" fill="currentColor"/>`);
  };

  const corner = () => svg('', '0 0 30 30',
    '<path d="M4 26V9a5 5 0 0 1 5-5H26M8 19c0-6 5-11 11-11M8 13c3 0 5-2 5-5"/>' +
    '<circle cx="9" cy="9" r="1.7" fill="#c4615c" stroke="none"/><path d="M15 15l1.6-1.6 1.6 1.6-1.6 1.6z" fill="currentColor" stroke="none"/>',
    'fill="none" stroke="currentColor"');

  const seal = (cls, [a, b]) => `<span class="wax-seal ${cls}"><span class="wax-text">${a}<i></i>${b}</span></span>`;
  const rule = () => '<div class="rule" aria-hidden="true"><i></i></div>';

  /* ---------- architecture ---------- */
  // Scalloped arch used on the cover and on the sealed doors
  const ARCH = 'M20 1000V210C20 180 34 160 52 150C56 130 72 118 92 116C100 100 116 92 134 92C150 78 168 70 180 58C190 48 197 38 200 24' +
    'C203 38 210 48 220 58C232 70 250 78 266 92C284 92 300 100 308 116C328 118 344 130 348 150C366 160 380 180 380 210V1000Z';

  const coverArch = () => svg('cover-arch', '0 0 400 1000',
    `<path d="${ARCH}" fill="rgba(46,5,13,.45)"/>` +
    `<path d="${ARCH}" fill="none" stroke="url(#lanternGold)" stroke-width="4" vector-effect="non-scaling-stroke"/>` +
    `<path d="${ARCH}" fill="none" stroke="#e8c98a" opacity=".6" vector-effect="non-scaling-stroke" transform="translate(200 1000) scale(.93 .97) translate(-200 -1000)"/>`,
    'preserveAspectRatio="none"');

  const lantern = side => svg(`lantern ${side}`, '0 0 60 260',
    '<path d="M30 0V150" stroke="#d8b46a" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    '<circle cx="30" cy="153" r="3.5" fill="none" stroke="#d8b46a" stroke-width="1.4"/>' +
    '<path d="M17 172Q30 150 43 172Z" fill="url(#lanternGold)"/><circle cx="30" cy="157" r="2.4" fill="#e9c97f"/>' +
    '<rect x="12" y="172" width="36" height="5" rx="1.5" fill="url(#lanternGold)"/>' +
    '<path d="M14 177H46L41 228H19Z" fill="url(#lanternGlow)"/>' +
    '<g class="flame"><ellipse cx="30" cy="212" rx="3.2" ry="7" fill="#fff4c9"/><ellipse cx="30" cy="214" rx="1.6" ry="3.5" fill="#ffd36b"/></g>' +
    '<g fill="none" stroke="#c99a45" stroke-width="1.3"><path d="M14 177L19 228M30 177V228M46 177L41 228"/>' +
    '<path d="M20 224V196Q24 186 26 184Q28 186 30 190Q32 186 34 184Q36 186 40 196V224" stroke-width=".9"/></g>' +
    '<rect x="17" y="228" width="26" height="5" rx="1.5" fill="url(#lanternGold)"/><path d="M20 233Q30 250 40 233Z" fill="url(#lanternGold)"/>' +
    '<path d="M30 247V256" stroke="#c99a45" stroke-width="1.4"/><circle cx="30" cy="257.5" r="2.4" fill="#e9c97f"/>');

  // One door leaf's artwork; both leaves draw the whole gate and are cropped by CSS
  const gate = side => svg('', '0 0 400 711',
    `<defs><pattern id="jaali-${side}" width="28" height="28" patternUnits="userSpaceOnUse">` +
    '<path d="M14 2C18 8 20 10 26 14C20 18 18 20 14 26C10 20 8 18 2 14C8 10 10 8 14 2Z" fill="none" stroke="#d9b46c" stroke-width=".6" opacity=".28"/>' +
    '<circle cx="14" cy="14" r="1.3" fill="#d9b46c" opacity=".35"/></pattern>' +
    `<radialGradient id="velvet-${side}" cx=".5" cy=".45" r=".75">${stops([[0, '#7a1a2a'], [.6, '#5a0f1d'], [1, '#2e050d']])}</radialGradient></defs>` +
    `<rect width="400" height="711" fill="url(#velvet-${side})"/><rect width="400" height="711" fill="url(#jaali-${side})"/>` +
    '<g fill="none" stroke="#d9b46c"><rect x="14" y="14" width="372" height="683" stroke-width="1.2" opacity=".8"/>' +
    '<rect x="20" y="20" width="360" height="671" stroke-width=".6" opacity=".5"/><path d="M200 20V58M200 690V650" stroke-width=".8"/></g>' +
    `<g transform="translate(50 150) scale(.75 .54)"><path d="${ARCH}" fill="#4a0b17" opacity=".55"/>` +
    `<path d="${ARCH}" fill="none" stroke="url(#lanternGold)" stroke-width="5"/>` +
    `<path d="${ARCH}" fill="none" stroke="#e8c98a" stroke-width="1.4" transform="translate(200 1000) scale(.93 .96) translate(-200 -1000)"/></g>`,
    'preserveAspectRatio="xMidYMid slice"');

  // Venue line drawing. Lines draw themselves in when the page arrives.
  const palace = () => {
    const ln = (d, kind = '') => `<path class="ln ${kind}" pathLength="1" d="${d}"/>`;
    const minaret = x => ln(`M${x - 10} 86C${x - 10} 74 ${x - 3} 68 ${x} 58C${x + 3} 68 ${x + 10} 74 ${x + 10} 86ZM${x} 58V46M${x - 7} 86V452M${x + 7} 86V452`);
    const bands = x => `M${x - 9} 160H${x + 9}M${x - 9} 280H${x + 9}M${x - 9} 400H${x + 9}`;
    const niches = x => [222, 342].map(y => `M${x - 3} ${y}V${y - 16}a3 3 0 0 1 6 0V${y}`).join('');
    const ring = x => `M${x - 7} 140a7 7 0 1 0 14 0a7 7 0 1 0-14 0`;
    return svg('palace', '0 0 300 460',
      '<path class="fill" d="M50 452V210C50 176 96 160 150 128C204 160 250 176 250 210V452Z" fill="url(#archIvory)"/>' +
      ln('M150 4V26') + ln('M145 11a6 6 0 1 0 10 0a4.6 4.6 0 1 1-10 0', 'r') +
      ln('M108 88C106 62 132 52 142 40C147 34 150 30 150 26C150 30 153 34 158 40C168 52 194 62 192 88') +
      ln('M122 88C122 68 140 58 150 42C160 58 178 68 178 88', 't') + ln('M100 88H200V98H100Z') +
      ln('M58 108C58 92 70 88 76 78C82 88 94 92 94 108M206 108C206 92 218 88 224 78C230 88 242 92 242 108') +
      ln('M28 108H272M28 115H272') + ln('M100 108' + 'a5 5 0 0 1 10 0'.repeat(10), 't') +
      minaret(17) + minaret(283) + ln(bands(17) + bands(283), 't') + ln(niches(17) + niches(283), 'r') +
      ln('M28 115V452M272 115V452') + ln('M42 452V206C42 168 92 150 150 116C208 150 258 168 258 206V452') +
      ln('M50 452V210C50 176 96 160 150 128C204 160 250 176 250 210V452', 'r') +
      ln('M144 110L150 102L156 110L150 118Z', 't') + ln(ring(66) + ring(234), 't') +
      ln('M2 452H298M0 458H300'));
  };

  const icon = (name) => svg('', '0 0 24 24', {
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="1"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    down: '<path d="M6 9l6 6 6-6"/>'
  }[name], `fill="none" stroke="currentColor" stroke-width="${{ calendar: 1.6, pin: 1.7, down: 1.4 }[name]}"`);

  return { defs, bouquet, wreath, rings, flourish, corner, seal, rule, coverArch, lantern, gate, palace, icon };
})();
