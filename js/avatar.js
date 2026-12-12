/*
  KID AVATAR – drawn in SVG so it scales and works offline.
  NS.avatar.svg(look, mood, { size, crop })
    look  { skin, hair, hairColor, shirt, hat, glasses, outfit, extra }
    mood  'happy' | 'yay' (arms up, big smile) | 'sad' (droopy) | 'cheer' (thumbs-up, "you can do it")
    crop  'head' for the small face in the top bar
  To add a new item: add it to data/shop.js and add its drawing to ITEMS below.
*/
(function () {
  const DEFAULT = { skin: '#f2c7a5', hair: 'short', hairColor: '#2b1a10', shirt: '#3fa9f5', hat: '', glasses: '', outfit: '', extra: '' };
  const INK = '#2b2b3a';

  const HAIR_BACK = {
    long: c => `<path d="M31 48Q29 18 60 17Q91 18 89 48L92 92Q80 88 76 74L44 74Q40 88 28 92Z" fill="${c}"/>`
  };
  const HAIR_FRONT = {
    short: c => `<path d="M33 48Q33 19 60 18Q87 19 87 48Q82 33 66 31Q60 38 50 33Q40 35 33 48Z" fill="${c}"/>`,
    long: c => `<path d="M33 50Q33 19 60 18Q87 19 87 50Q84 34 72 30Q60 36 46 31Q37 36 33 50Z" fill="${c}"/>`,
    curly: c => [[38, 34], [46, 25], [56, 21], [66, 21], [75, 25], [82, 34], [34, 44], [86, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join(''),
    buns: c => `<circle cx="35" cy="25" r="10" fill="${c}"/><circle cx="85" cy="25" r="10" fill="${c}"/><path d="M33 48Q33 19 60 18Q87 19 87 48Q80 30 60 29Q40 30 33 48Z" fill="${c}"/>`,
    none: () => ''
  };
  // hand positions per pose: [leftHand, rightHand]
  const POSE = {
    happy: [[30, 106], [90, 106]], sad: [[34, 110], [86, 110]],
    yay: [[24, 58], [96, 58]], cheer: [[30, 106], [97, 62]]
  };
  const ITEMS = {
    // hats (drawn over the head; top of head is about y=20)
    party: () => `<path d="M48 24L60 -6L72 24Z" fill="#8f6bff"/><path d="M52 15L68 15M55 7L65 7" stroke="#ffc21a" stroke-width="3"/><circle cx="60" cy="-6" r="5" fill="#ff5f3d"/>`,
    cap: () => `<path d="M33 34Q34 12 60 11Q86 12 87 34Z" fill="#ff5f3d"/><path d="M80 32Q98 31 104 37Q92 40 80 37Z" fill="#c62828"/><circle cx="60" cy="12" r="3" fill="#c62828"/>`,
    hat: () => `<ellipse cx="60" cy="27" rx="38" ry="8" fill="#d79b4a"/><path d="M40 27Q40 4 60 4Q80 4 80 27Z" fill="#e9b25f"/><rect x="40" y="18" width="40" height="6" fill="#ff5f3d"/>`,
    crown: () => `<path d="M38 28L38 8L48 18L60 2L72 18L82 8L82 28Z" fill="#ffc21a" stroke="#c98d00" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="20" r="3.5" fill="#ff5f3d"/><circle cx="47" cy="23" r="2.5" fill="#3fa9f5"/><circle cx="73" cy="23" r="2.5" fill="#23a85f"/>`,
    santa: () => `<path d="M34 30Q34 8 62 6Q82 6 86 30Z" fill="#d32f2f"/><path d="M62 6Q84 4 94 26Q86 16 74 14Z" fill="#d32f2f"/><circle cx="94" cy="27" r="6" fill="#fff"/><rect x="31" y="26" width="58" height="10" rx="5" fill="#fff"/>`,
    antlers: () => `<g fill="none" stroke="#8d5a2b" stroke-width="5" stroke-linecap="round"><path d="M44 26L36 6M38 14L28 10M40 18L50 10"/><path d="M76 26L84 6M82 14L92 10M80 18L70 10"/></g><path d="M34 28Q60 14 86 28" stroke="#8d5a2b" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    // glasses (eyes at y=50)
    round: () => `<g fill="none" stroke="${INK}" stroke-width="2.6"><circle cx="50" cy="50" r="8"/><circle cx="70" cy="50" r="8"/><path d="M58 50h4M42 48l-8-2M78 48l8-2"/></g>`,
    shades: () => `<path d="M39 44h18v7q0 6-9 6t-9-6zM63 44h18v7q0 6-9 6t-9-6z" fill="${INK}"/><path d="M57 46h6" stroke="${INK}" stroke-width="3"/><path d="M42 47l4 0" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    // outfit (behind the body)
    cape: () => `<path d="M40 80Q60 74 80 80L96 140Q60 150 24 140Z" fill="#c62828"/><path d="M40 80Q60 74 80 80L78 86Q60 81 42 86Z" fill="#a31515"/>`,
    // things to hold (drawn at the right hand)
    balloon: (x, y) => `<path d="M${x} ${y}Q${x + 6} ${y - 30} ${x + 4} ${y - 52}" stroke="${INK}" stroke-width="1.5" fill="none"/><ellipse cx="${x + 4}" cy="${y - 66}" rx="13" ry="16" fill="#ff5f3d"/><ellipse cx="${x - 1}" cy="${y - 72}" rx="3" ry="5" fill="#fff" opacity=".5"/>`,
    candycane: (x, y) => `<path d="M${x} ${y}L${x} ${y - 30}Q${x} ${y - 44} ${x + 9} ${y - 44}Q${x + 18} ${y - 44} ${x + 18} ${y - 34}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x} ${y - 4}L${x} ${y - 30}Q${x} ${y - 44} ${x + 9} ${y - 44}Q${x + 18} ${y - 44} ${x + 18} ${y - 34}" stroke="#d32f2f" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="5 5"/>`,
    wand: (x, y) => `<path d="M${x} ${y}L${x + 10} ${y - 26}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M${x + 11} ${y - 39}l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffc21a" stroke="#c98d00" stroke-width="1"/>`
  };

  function face(mood) {
    const eyes = mood === 'yay'
      ? `<path d="M45 51q5-6 10 0M65 51q5-6 10 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`
      : `<circle cx="50" cy="${mood === 'sad' ? 52 : 50}" r="3.4" fill="${INK}"/><circle cx="70" cy="${mood === 'sad' ? 52 : 50}" r="3.4" fill="${INK}"/><circle cx="51.2" cy="${mood === 'sad' ? 50.8 : 48.8}" r="1.1" fill="#fff"/><circle cx="71.2" cy="${mood === 'sad' ? 50.8 : 48.8}" r="1.1" fill="#fff"/>`;
    const brows = mood === 'sad' ? `<path d="M44 44l9-4M76 44l-9-4" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` : '';
    const mouth = mood === 'yay' ? `<path d="M49 60Q60 74 71 60Z" fill="#c0392b"/><path d="M53 66q7 4 14 0" fill="#ff8fb3"/>`
      : mood === 'sad' ? `<path d="M52 66Q60 60 68 66" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
      : `<path d="M50 61Q60 70 70 61" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    const tear = mood === 'sad' ? '<path d="M45 57q-2 4 0 6t3-3q-1-2-3-3z" fill="#7cc6ff"/>' : '';
    return `${brows}${eyes}<circle cx="43" cy="59" r="4.5" fill="#ff8fb3" opacity=".45"/><circle cx="77" cy="59" r="4.5" fill="#ff8fb3" opacity=".45"/>${mouth}${tear}`;
  }

  function svg(lookIn, mood = 'happy', opt = {}) {
    const L = Object.assign({}, DEFAULT, lookIn || {}), m = POSE[mood] ? mood : 'happy';
    const [lh, rh] = POSE[m], sk = L.skin, hc = L.hairColor;
    const item = id => (id && ITEMS[id] ? ITEMS[id](rh[0], rh[1]) : '');
    const arm = (sx, [x, y]) => `<path d="M${sx} 84Q${(sx + x) / 2 + (x < 60 ? -4 : 4)} ${(84 + y) / 2} ${x} ${y}" stroke="${L.shirt}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="6" fill="${sk}"/>`;
    const thumb = m === 'cheer' ? `<rect x="${rh[0] - 2}" y="${rh[1] - 13}" width="5" height="10" rx="2.5" fill="${sk}"/>` : '';
    const tilt = m === 'sad' ? 'rotate(-7 60 76)' : m === 'yay' ? 'rotate(4 60 76)' : '';
    const body = `
      ${L.outfit ? item(L.outfit) : ''}
      <rect x="45" y="110" width="12" height="26" rx="5" fill="#2f4f7f"/><rect x="63" y="110" width="12" height="26" rx="5" fill="#2f4f7f"/>
      <ellipse cx="50" cy="138" rx="10" ry="5" fill="${INK}"/><ellipse cx="70" cy="138" rx="10" ry="5" fill="${INK}"/>
      <rect x="38" y="76" width="44" height="40" rx="15" fill="${L.shirt}"/>
      <path d="M52 77q8 7 16 0" stroke="rgba(0,0,0,.15)" stroke-width="3" fill="none"/>
      ${arm(42, lh)}${arm(78, rh)}${thumb}
      ${L.extra ? item(L.extra) : ''}
      <g transform="${tilt}">
        ${HAIR_BACK[L.hair] ? HAIR_BACK[L.hair](hc) : ''}
        <rect x="54" y="66" width="12" height="12" fill="${sk}"/>
        <circle cx="60" cy="48" r="27" fill="${sk}"/>
        <circle cx="33" cy="50" r="5" fill="${sk}"/><circle cx="87" cy="50" r="5" fill="${sk}"/>
        ${(HAIR_FRONT[L.hair] || HAIR_FRONT.short)(hc)}
        ${face(m)}
        ${L.glasses ? item(L.glasses) : ''}
        ${L.hat ? item(L.hat) : ''}
      </g>`;
    const vb = opt.crop === 'head' ? '18 -8 84 84' : '0 -24 120 170';
    const size = opt.size || (opt.crop === 'head' ? 40 : 120);
    const h = opt.crop === 'head' ? size : Math.round(size * 170 / 120);
    return `<svg class="av" width="${size}" height="${h}" viewBox="${vb}" role="img" aria-label="Avatar">${body}</svg>`;
  }

  // Santa scene for the Christmas skin: Santa with his sack, a present travelling to the kid's avatar (animated in app.css)
  function santa(look) {
    const at = mood => svg(look, mood, { size: 90 }).replace('<svg class="av"', '<svg class="av" x="195" y="93"');
    return `<svg class="xsa" viewBox="0 0 300 220" aria-hidden="true">
      <g>
        <ellipse cx="62" cy="216" rx="46" ry="4" fill="rgba(0,0,0,.12)"/>
        <rect x="40" y="204" width="22" height="12" rx="5" fill="${INK}"/><rect x="66" y="204" width="22" height="12" rx="5" fill="${INK}"/>
        <path d="M122 218Q100 170 118 158L148 158Q172 170 156 218Z" fill="#9c6b3a"/><path d="M118 158Q133 150 148 158" stroke="#6b4423" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M104 198Q132 208 154 198" stroke="#7d5229" stroke-width="2" fill="none"/>
        <rect x="30" y="118" width="68" height="92" rx="24" fill="#d32f2f"/><rect x="30" y="198" width="68" height="12" rx="6" fill="#fff"/>
        <rect x="30" y="162" width="68" height="10" fill="${INK}"/><rect x="56" y="160" width="16" height="14" rx="3" fill="#ffc21a" stroke="#c98d00" stroke-width="1.5"/>
        <path d="M92 134Q112 146 124 160" stroke="#d32f2f" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="125" cy="161" r="7" fill="#fff"/>
        <circle cx="64" cy="98" r="20" fill="#ffd7b5"/>
        <path d="M44 100Q46 140 64 146Q82 140 84 100Q74 112 64 106Q54 112 44 100Z" fill="#fff"/>
        <circle cx="56" cy="92" r="2.4" fill="${INK}"/><circle cx="72" cy="92" r="2.4" fill="${INK}"/><circle cx="64" cy="99" r="4" fill="#ff8f7a"/>
        <path d="M54 107Q64 112 74 107" stroke="#e8e8e8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M59 117Q64 121 69 117" stroke="#c62828" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M44 90Q46 54 76 56Q84 58 86 90Z" fill="#d32f2f"/><path d="M76 56Q92 56 94 72Q88 64 80 64Z" fill="#d32f2f"/><circle cx="94" cy="74" r="7" fill="#fff"/><rect x="41" y="84" width="46" height="11" rx="5.5" fill="#fff"/>
      </g>
      <g class="xsa-hp">${at('happy')}</g><g class="xsa-yy">${at('yay')}</g>
      <g transform="translate(138 160)"><g class="xsa-gift"><rect x="-8" y="-16" width="16" height="16" rx="2" fill="#2f9e5b"/><rect x="-2" y="-16" width="4" height="16" fill="#ffc21a"/><rect x="-8" y="-10" width="16" height="4" fill="#ffc21a"/><path d="M0 -16Q-9 -26 -4 -19ZM0 -16Q9 -26 4 -19Z" fill="#ffc21a" stroke="#c98d00" stroke-width="1.5" stroke-linejoin="round"/></g></g>
    </svg>`;
  }

  NS.avatar = { DEFAULT, ITEMS, svg, santa, has: id => !!ITEMS[id] };
})();
