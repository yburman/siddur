// The arched window: a sky for each service, over the same hills.
var Arch = (function () {
  const SKY = {
    shacharit: { sky: ['#8FA9BC', '#D9C3B4', '#F3D2AC', '#F8E3BE'], hills: ['#B9B79F', '#94A088', '#6F8067', '#53644F'], orb: '#FFF3D2', glow: '#FCE2AE' },
    mincha: { sky: ['#C99A52', '#E2B566', '#F0CE88', '#F8E5B9'], hills: ['#CDB27A', '#A9A06B', '#7F8759', '#5C6A47'], orb: '#FFF6D8', glow: '#FFE6A3' },
    neilah: { sky: ['#4A4A72', '#A5687A', '#E09A6E', '#F3C68B'], hills: ['#8A6F6A', '#6C5F5C', '#4E4C4A', '#363B38'], orb: '#FFE3B0', glow: '#FFC27D' },
    maariv: { sky: ['#141B33', '#222C4C', '#3B4667', '#5F6580'], hills: ['#3F4A60', '#313D4C', '#25303A', '#1A232A'], orb: '#F6EBCB', glow: '#D9D0B4' }
  };
  const STARS = [[52, 74, 1.3], [84, 40, 1], [118, 88, .9], [140, 30, 1.4], [176, 62, .9], [204, 24, 1.1], [236, 98, 1.2], [262, 60, .9], [66, 130, 1], [104, 150, 1.2], [150, 122, .8], [186, 152, 1], [268, 138, 1.1], [40, 178, .9], [84, 196, .8], [132, 190, 1], [222, 182, .9], [282, 188, 1], [30, 120, .8], [292, 104, .8], [160, 90, .7], [212, 126, .7], [122, 56, .7], [246, 36, .7]];
  const star = ([x, y, r]) => r > 1.1 ? `<path d="M${x} ${y - r * 2.6}L${x + r * .55} ${y - r * .55}L${x + r * 2.6} ${y}L${x + r * .55} ${y + r * .55}L${x} ${y + r * 2.6}L${x - r * .55} ${y + r * .55}L${x - r * 2.6} ${y}L${x - r * .55} ${y - r * .55}Z"/>` : `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const tree = (x, y, h, c) => `<path fill="${c}" d="M${x} ${y - h}C${x + h * .17} ${y - h * .6} ${x + h * .17} ${y - h * .2} ${x + h * .05} ${y}H${x - h * .05}C${x - h * .17} ${y - h * .2} ${x - h * .17} ${y - h * .6} ${x} ${y - h}Z"/>`;
  // The moon as it looks on this day of the Hebrew month
  function moon(x, y, r, day, c, sky) {
    const t = ((day - 1) % 30) / 29.5, wax = t < .5, k = Math.cos(2 * Math.PI * t);
    const e = Math.abs(k) * r, bulge = wax ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0);
    const d = wax ? `M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${e} ${r} 0 0 ${bulge} ${x} ${y - r}Z` : `M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}A${e} ${r} 0 0 ${bulge} ${x} ${y - r}Z`;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${sky}" opacity=".55"/>` + (day === 1 || day >= 29 ? `<path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${r * .86} ${r} 0 0 0 ${x} ${y - r}Z" fill="${c}"/>` : `<path d="${d}" fill="${c}"/>`);
  }
  function scene(kind, id, day) {
    const s = SKY[kind], [a, b, c, d] = s.hills;
    const orb = kind === 'shacharit' ? [160, 262, 30] : kind === 'neilah' ? [196, 252, 29] : kind === 'mincha' ? [214, 186, 27] : [208, 106, 23];
    return `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1">${s.sky.map((q, i) => `<stop offset="${[0, .38, .62, .8][i]}" stop-color="${q}"/>`).join('')}</linearGradient>
      <radialGradient id="${id}g"><stop offset="0" stop-color="${s.glow}" stop-opacity="${kind === 'maariv' ? .38 : .95}"/><stop offset="1" stop-color="${s.glow}" stop-opacity="0"/></radialGradient></defs>
      <rect width="320" height="430" fill="url(#${id}s)"/>
      ${kind === 'maariv' ? `<g fill="#F4E9C8" opacity=".9">${STARS.map(star).join('')}</g>` : ''}
      <circle cx="${orb[0]}" cy="${orb[1]}" r="${kind === 'maariv' ? 84 : 140}" fill="url(#${id}g)"/>
      ${kind === 'maariv' ? moon(...orb, day || 8, s.orb, '#3A4566') : `<circle cx="${orb[0]}" cy="${orb[1]}" r="${orb[2]}" fill="${s.orb}"/>`}
      ${kind === 'shacharit' ? `<g stroke="#FFF1CF" stroke-width="1.4" stroke-linecap="round" opacity=".75">${[-64, -42, -21, 0, 21, 42, 64].map(q => { const r = (q - 90) * Math.PI / 180; return `<path d="M${160 + 44 * Math.cos(r)} ${262 + 44 * Math.sin(r)}L${160 + (q % 2 ? 60 : 68) * Math.cos(r)} ${262 + (q % 2 ? 60 : 68) * Math.sin(r)}"/>`; }).join('')}</g>` : ''}
      <path fill="${a}" d="M0 282C40 262 76 270 112 280S190 262 226 266S292 280 320 268V430H0Z"/>
      <path fill="${b}" d="M0 306C48 292 78 288 120 300S206 318 246 300S300 292 320 296V430H0Z"/>
      ${tree(252, 303, 30, c)}${tree(262, 301, 22, c)}
      <path fill="${c}" d="M0 326C36 332 84 346 132 334S224 312 262 322S306 336 320 330V430H0Z"/>
      ${tree(48, 342, 40, d)}${tree(61, 344, 29, d)}${tree(37, 341, 25, d)}
      <path fill="${d}" d="M0 362C52 344 102 346 156 360S262 376 320 354V430H0Z"/>`;
  }
  const SHAPE = 'M0 430V160A160 160 0 0 1 320 160V430Z';
  function big(kind, day) {
    return `<svg viewBox="-14 -14 348 458" aria-hidden="true" preserveAspectRatio="xMidYMax meet"><clipPath id="bigc"><path d="${SHAPE}"/></clipPath>
      <path class="reveal" d="M-12 442V160A172 172 0 0 1 332 160V442Z"/><g clip-path="url(#bigc)">${scene(kind, 'big', day)}<path class="inner" d="M0 430V160A160 160 0 0 1 320 160V430"/></g>
      <path class="gold" d="M-6 436V160A166 166 0 0 1 326 160V436Z"/></svg>`;
  }
  function small(kind, day) {
    return `<svg viewBox="-10 -10 340 450" aria-hidden="true"><clipPath id="c${kind}"><path d="${SHAPE}"/></clipPath><g clip-path="url(#c${kind})">${scene(kind, 'sm' + kind, day)}</g><path class="gold thick" d="M-4 434V160A164 164 0 0 1 324 160V434Z"/></svg>`;
  }
  return { big, small };
})();
