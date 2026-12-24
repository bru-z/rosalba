/* Editor de tema: uma cor vira um tema inteiro, claro e escuro, com contraste conferido.
   Theme editor: one colour becomes a whole theme, light and dark, with checked contrast. */
const ThemeMaker = (() => {
  'use strict';
  const { cos, sin, PI, hypot, atan2, max, min, round } = Math;
  const lin = c => (c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4), gam = c => (c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055);
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const lum = h => { const [r, g, b] = rgb(h).map(lin); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
  /* hex <-> OKLCH: claridade, força e tom · lightness, strength and hue */
  const toLch = h => {
    const [r, g, b] = rgb(h).map(lin);
    const [l, m, s] = [.4122214708 * r + .5363325363 * g + .0514459929 * b, .2119034982 * r + .6806995451 * g + .1073969566 * b, .0883024619 * r + .2817188376 * g + .6299787005 * b].map(Math.cbrt);
    const L = .2104542553 * l + .793617785 * m - .0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s;
    return [L, hypot(A, B), (atan2(B, A) * 180 / PI + 360) % 360];
  };
  const raw = (L, C, H) => {
    const a = C * cos(H * PI / 180), b = C * sin(H * PI / 180);
    const [l, m, s] = [L + .3963377774 * a + .2158037573 * b, L - .1055613458 * a - .0638541728 * b, L - .0894841775 * a - 1.291485548 * b].map(x => x ** 3);
    return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s];
  };
  const toHex = (L, C, H) => {
    let c = C, v = raw(L, c, H);
    while (c > 0 && v.some(x => x < -.0005 || x > 1.0005)) { c -= .004; v = raw(L, max(c, 0), H); }
    return `#${v.map(x => round(min(1, max(0, gam(min(1, max(0, x))))) * 255).toString(16).padStart(2, '0')).join('')}`;
  };

  const BASE = { hex: '#f9a1a9', neutrals: { bg: ['#fff5f7', '#190f1b'], surface: ['#ffffff', '#231629'], 'surface-2': ['#ffe7ec', '#2f1d36'], text: ['#2a1628', '#fff3f4'], muted: ['#75586a', '#c3adbb'], line: ['#f1ccd6', '#46304d'], 'line-strong': ['#a9778a', '#8d6b87'], pearl: ['#e7a9b8', '#ffdce4'] }, code: { 'code-bg': '#1d1220', 'code-head': '#2a1a30', 'code-line': '#46304d' } };
  const [, , H0] = toLch(BASE.hex);
  const FONTS = {
    bodoni: null,
    sans: ['"Instrument Sans", system-ui, sans-serif', 'normal'],
    mono: ['"JetBrains Mono", ui-monospace, monospace', 'normal'],
  };

  const make = ({ hex = BASE.hex, tint = true, radius = 12, font = 'bodoni' } = {}) => {
    const out = {}, [L, C, H] = toLch(hex), grey = C < .02;
    const shift = h => { const [l, c, k] = toLch(h), d = ((k - H0 + 540) % 360) - 180; return toHex(l, grey ? 0 : c, (H + d * .4 + 360) % 360); };
    if (hex.toLowerCase() !== BASE.hex) {
      const N = Object.fromEntries(Object.entries(BASE.neutrals).map(([k, v]) => [k, tint ? v.map(shift) : v]));
      if (tint) {
        /* As bordas dos campos precisam de 3 para 1 · Field borders need 3 to 1 */
        let [bl, bc, bh] = toLch(N['line-strong'][0]);
        while (contrast(N['line-strong'][0], N['surface-2'][0]) < 3.05) N['line-strong'][0] = toHex(bl -= .01, bc, bh);
        for (const [k, v] of Object.entries(N)) if (v.join() !== BASE.neutrals[k].join()) out[`--ro-${k}`] = `light-dark(${v.join(', ')})`;
        for (const [k, v] of Object.entries(BASE.code)) out[`--ro-${k}`] = shift(v);
      }
      /* Claro: escurece até o branco e o fundo passarem de 4,5 para 1 · Light: darkens until white and the background pass 4.5 to 1 */
      let l = min(L, .62);
      while (l > .2 && [N.bg[0], N['surface-2'][0], '#ffffff'].some(b => contrast(toHex(l, C, H), b) < 4.55)) l -= .01;
      /* Escuro: clareia até passar de 7 para 1 · Dark: lightens until it passes 7 to 1 */
      let d = max(L, .74);
      const soft = min(C, .15);
      while (d < .97 && (contrast(toHex(d, soft, H), N['surface-2'][1]) < 6.5 || contrast(toHex(d, soft, H), N.text[0]) < 6.5)) d += .01;
      const night = toHex(d, soft, H);
      out['--ro-accent'] = `light-dark(${toHex(l, C, H)}, ${night})`;
      out['--ro-accent-hover'] = `light-dark(${toHex(l - .07, C, H)}, ${toHex(min(d + .06, .97), soft * .8, H)})`;
      out['--ro-on-accent'] = `light-dark(#ffffff, ${N.text[0]})`;
      out['--ro-code-key'] = night;
      out['--ro-pearl-fill'] = `radial-gradient(circle at 35% 30%, #fff, ${toHex(.92, grey ? 0 : .035, H)} 45%, ${toHex(.7, grey ? 0 : .08, H)})`;
    }
    if (radius !== 12) Object.assign(out, { '--ro-r-sm': `${radius / 2}px`, '--ro-r': `${radius}px`, '--ro-r-lg': `${round(radius * 1.67)}px` });
    if (FONTS[font]) Object.assign(out, { '--ro-font-display': FONTS[font][0], '--ro-font-display-style': FONTS[font][1] });
    return out;
  };
  const css = vars => (Object.keys(vars).length ? `:root {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}` : '');
  /* Quanto girar a cor das fotos rosas do site · How far to turn the site's pink pictures */
  const spin = ([r, g, b], deg) => {
    const c = cos(deg * PI / 180), s = sin(deg * PI / 180);
    return [
      r * (.213 + c * .787 - s * .213) + g * (.715 - c * .715 - s * .715) + b * (.072 - c * .072 + s * .928),
      r * (.213 - c * .213 + s * .143) + g * (.715 + c * .285 + s * .14) + b * (.072 - c * .072 - s * .283),
      r * (.213 - c * .213 - s * .787) + g * (.715 - c * .715 + s * .715) + b * (.072 + c * .928 + s * .072),
    ];
  };
  const hexOf = v => `#${v.map(x => round(min(1, max(0, x)) * 255).toString(16).padStart(2, '0')).join('')}`;
  const turn = hex => {
    if (hex === BASE.hex) return 0;
    const want = toLch(hex)[2], stone = [.6, .45, .53], gap = d => Math.abs(((toLch(hexOf(spin(stone, d)))[2] - want + 540) % 360) - 180);
    let best = 0;
    for (let d = -180; d < 180; d += 2) if (gap(d) < gap(best)) best = d;
    return best;
  };
  return { make, css, turn, contrast, BASE };
})();
if (typeof module !== 'undefined') module.exports = ThemeMaker;
