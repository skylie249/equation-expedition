const { chromium } = require('playwright');
const svg = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<rect width="512" height="512" fill="#241612"/>
<g transform="translate(${256-200*pad} ${256-200*pad}) scale(${pad})">
<circle cx="200" cy="200" r="190" fill="#eab308" stroke="#fef08a" stroke-width="14"/>
<circle cx="200" cy="200" r="160" fill="#fde047"/>
<g transform="translate(20 22) scale(3)">
<path d="M24 112 L36 68 L84 68 L96 112 Z" fill="#15803d" stroke="#241913" stroke-width="2.5"/>
<path d="M48 68 L60 84 L72 68" fill="none" stroke="#fde047" stroke-width="4"/>
<circle cx="60" cy="52" r="20" fill="#ffe4d1" stroke="#241913" stroke-width="2"/>
<circle cx="53" cy="51" r="2.6" fill="#241913"/><circle cx="67" cy="51" r="2.6" fill="#241913"/>
<path d="M55 60 Q60 65 65 60" stroke="#b8292f" stroke-width="2.2" fill="none"/>
<ellipse cx="60" cy="36" rx="34" ry="7" fill="#1f2937"/><rect x="44" y="14" width="32" height="22" rx="4" fill="#111827"/>
<rect x="78" y="10" width="32" height="28" rx="8" fill="#241913" stroke="#fde047" stroke-width="2"/>
<text x="94" y="31" text-anchor="middle" fill="#fde047" font-size="18" font-weight="900" font-family="sans-serif">x</text>
</g></g></svg>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  const out = '/home/user/equation-expedition/icons/';
  for (const [name, pad, size] of [['icon-512', 1.2, 512], ['icon-maskable-512', 0.95, 512], ['icon-192', 1.2, 192], ['apple-touch-icon', 1.1, 180]]) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<style>body{margin:0}svg{width:${size}px;height:${size}px;display:block}</style>` + svg(pad));
    await p.screenshot({ path: out + name + '.png' });
  }
  await b.close();
})();
