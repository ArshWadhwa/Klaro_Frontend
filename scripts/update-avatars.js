const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '../public/assets');

const makeAvatar = (bg, hair, skin, shirt) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
  <rect width="160" height="160" rx="80" fill="${bg}"/>
  <circle cx="80" cy="65" r="32" fill="${skin}"/>
  <path d="M50 60 C50 30, 110 30, 110 60 C95 40, 65 40, 50 60 Z" fill="${hair}"/>
  <circle cx="70" cy="65" r="4" fill="#0F172A"/>
  <circle cx="90" cy="65" r="4" fill="#0F172A"/>
  <path d="M72 80 Q80 88 88 80" stroke="#0F172A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M40 145 C50 110, 110 110, 120 145 Z" fill="${shirt}"/>
</svg>`;

const faces1 = makeAvatar('#E0F2FE', '#1E293B', '#FCD34D', '#0284C7');
const faces2 = makeAvatar('#F0F9FF', '#0F172A', '#FBBF24', '#2563EB');
const faces3 = makeAvatar('#E0E7FF', '#334155', '#F87171', '#38BDF8');
const faces4 = makeAvatar('#CCFBF1', '#1E293B', '#FDE047', '#0D9488');

const list = [
  { name: 'faces-1.svg', content: faces1 },
  { name: 'faces-1.jpg', content: faces1 },
  { name: 'faces-2.svg', content: faces2 },
  { name: 'faces-2.jpg', content: faces2 },
  { name: 'faces-3.svg', content: faces3 },
  { name: 'faces-3.jpg', content: faces3 },
  { name: 'faces-4.svg', content: faces4 },
  { name: 'faces-4.jpg', content: faces4 },
];

list.forEach(f => {
  fs.writeFileSync(path.join(dir, f.name), f.content.trim());
});
console.log('Updated avatars to blue and clean tones!');
