const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../public/assets');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

// Phone Wallpaper - Blue Theme
const phoneWallpaper = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" width="400" height="800">
  <defs>
    <linearGradient id="phoneBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090D16"/>
      <stop offset="40%" stop-color="#0F1E36"/>
      <stop offset="80%" stop-color="#1E3A8A"/>
      <stop offset="100%" stop-color="#080C14"/>
    </linearGradient>
    <radialGradient id="sphereGrad" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#22D3EE"/>
      <stop offset="40%" stop-color="#38BDF8"/>
      <stop offset="75%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </radialGradient>
  </defs>
  <rect width="400" height="800" fill="url(#phoneBg)"/>
  
  <!-- Time display (Lock Screen) -->
  <text x="200" y="160" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="64" font-weight="300" letter-spacing="-1">09:41</text>
  <text x="200" y="195" text-anchor="middle" fill="#38BDF8" font-family="system-ui, sans-serif" font-size="14" font-weight="500">Wednesday, November 23</text>
  
  <!-- Liquid 3D Sphere in Electric & Cyan Blue -->
  <g transform="translate(200, 420)">
    <circle cx="0" cy="0" r="120" fill="url(#sphereGrad)"/>
    <ellipse cx="-30" cy="-40" rx="60" ry="30" fill="#FFFFFF" opacity="0.35" transform="rotate(-25 -30 -40)"/>
  </g>
  
  <!-- Bottom Lockscreen Dock -->
  <g transform="translate(60, 710)">
    <rect width="280" height="54" rx="27" fill="rgba(255,255,255,0.12)" stroke="rgba(56,189,248,0.25)"/>
    <circle cx="45" cy="27" r="18" fill="rgba(255,255,255,0.15)"/>
    <circle cx="235" cy="27" r="18" fill="rgba(255,255,255,0.15)"/>
    <!-- flashlight icon -->
    <path d="M41 21 L49 21 L47 33 L43 33 Z" fill="#FFFFFF"/>
    <!-- camera icon -->
    <circle cx="235" cy="27" r="6" stroke="#FFFFFF" stroke-width="2" fill="none"/>
  </g>
  <!-- Home Indicator bar -->
  <rect x="135" y="784" width="130" height="4" rx="2" fill="#FFFFFF" opacity="0.7"/>
</svg>`;

fs.writeFileSync(path.join(dir, 'phone-wallpaper.svg'), phoneWallpaper.trim());
fs.writeFileSync(path.join(dir, 'phone-wallpaper.png'), phoneWallpaper.trim());

console.log('Updated phone-wallpaper.svg to Blue theme!');
