const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../public/assets');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

// 1. Hero Media: Klaro Document Chat & AI Collaboration - Pure Blue Theme & Clean Copy
const heroDocChat = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
  <defs>
    <linearGradient id="appBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080C14"/>
      <stop offset="50%" stop-color="#0B1322"/>
      <stop offset="100%" stop-color="#060A10"/>
    </linearGradient>
    <linearGradient id="aiBlueGlow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0284C7"/>
      <stop offset="50%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
    <linearGradient id="docGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0E1626"/>
      <stop offset="100%" stop-color="#090F1B"/>
    </linearGradient>
  </defs>

  <!-- App Window Background -->
  <rect width="1200" height="800" fill="url(#appBg)"/>
  
  <!-- Window Header / Topbar -->
  <rect width="1200" height="54" fill="#0C1424" stroke="#1E293B" stroke-width="1"/>
  <circle cx="30" cy="27" r="6" fill="#EF4444" opacity="0.8"/>
  <circle cx="50" cy="27" r="6" fill="#F59E0B" opacity="0.8"/>
  <circle cx="70" cy="27" r="6" fill="#10B981" opacity="0.8"/>
  
  <!-- Document Title Chip -->
  <g transform="translate(110, 12)">
    <rect width="320" height="30" rx="8" fill="#131E34" stroke="#1E3A8A"/>
    <!-- PDF icon -->
    <path d="M14 8 H24 V22 H14 Z" fill="#EF4444"/>
    <text x="32" y="20" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="12" font-weight="600">Architecture_Specification_v3.pdf</text>
  </g>

  <!-- Live Room Status Badge (Cleaned) -->
  <g transform="translate(940, 14)">
    <rect width="230" height="26" rx="13" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.3)"/>
    <circle cx="16" cy="13" r="4" fill="#10B981"/>
    <text x="28" y="17" fill="#34D399" font-family="system-ui, sans-serif" font-size="11" font-weight="600">● Active Room • 3 Peers + AI</text>
  </g>

  <!-- Split View: Left Document Preview (w: 520, h: 710) -->
  <g transform="translate(24, 72)">
    <rect width="520" height="696" rx="16" fill="url(#docGrad)" stroke="#1E293B"/>
    
    <!-- Doc Header -->
    <text x="32" y="44" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="17" font-weight="700">1. Real-Time Distributed Architecture</text>
    <text x="32" y="68" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="12">Uploaded 2h ago • 24 Document Chunks Indexed</text>
    <line x1="32" y1="84" x2="488" y2="84" stroke="#1E293B"/>

    <!-- Document Content Lines -->
    <rect x="32" y="106" width="360" height="10" rx="4" fill="#1E293B"/>
    <rect x="32" y="128" width="440" height="10" rx="4" fill="#172338"/>
    <rect x="32" y="150" width="410" height="10" rx="4" fill="#172338"/>
    
    <!-- Highlighted Document Chunk Section (Electric Blue Theme) -->
    <rect x="28" y="178" width="464" height="110" rx="12" fill="rgba(37,99,235,0.08)" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 4"/>
    <text x="44" y="204" fill="#38BDF8" font-family="system-ui, sans-serif" font-size="12" font-weight="600">Document Section #14 [Context Match 98%]</text>
    <rect x="44" y="218" width="380" height="9" rx="3" fill="#38BDF8" opacity="0.55"/>
    <rect x="44" y="235" width="410" height="9" rx="3" fill="#38BDF8" opacity="0.35"/>
    <rect x="44" y="252" width="290" height="9" rx="3" fill="#38BDF8" opacity="0.35"/>
    <text x="44" y="278" fill="#94A3B8" font-family="monospace" font-size="10.5">Context Grounded • Semantic Analysis Active</text>

    <!-- Document Diagram / Schema Visual (Blue Theme, Clean Copy) -->
    <rect x="32" y="310" width="456" height="170" rx="12" fill="#0A1220" stroke="#1E293B"/>
    
    <!-- Flow boxes -->
    <rect x="52" y="340" width="105" height="50" rx="8" fill="#132038" stroke="#2563EB"/>
    <text x="104" y="365" text-anchor="middle" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="11" font-weight="600">Team Workspace</text>
    <text x="104" y="378" text-anchor="middle" fill="#38BDF8" font-family="sans-serif" font-size="9">Live Collaboration</text>

    <path d="M160 365 L190 365" stroke="#38BDF8" stroke-width="2"/>

    <rect x="195" y="332" width="135" height="66" rx="8" fill="#0C2550" stroke="#38BDF8"/>
    <text x="262" y="360" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="12" font-weight="700">Klaro Workspace Engine</text>
    <text x="262" y="376" text-anchor="middle" fill="#93C5FD" font-family="sans-serif" font-size="9.5">Issue &amp; Document AI</text>

    <path d="M335 365 L365 365" stroke="#38BDF8" stroke-width="2"/>

    <rect x="370" y="340" width="105" height="50" rx="8" fill="#132038" stroke="#2563EB"/>
    <text x="422" y="365" text-anchor="middle" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="11" font-weight="600">AI Assistant</text>
    <text x="422" y="378" text-anchor="middle" fill="#10B981" font-family="sans-serif" font-size="9">Instant Insights ⚡</text>

    <!-- Additional Doc paragraphs -->
    <rect x="32" y="504" width="420" height="9" rx="3" fill="#172338"/>
    <rect x="32" y="524" width="380" height="9" rx="3" fill="#172338"/>
    <rect x="32" y="544" width="440" height="9" rx="3" fill="#172338"/>
    <rect x="32" y="564" width="280" height="9" rx="3" fill="#172338"/>
  </g>

  <!-- Split View: Right Collaborative Chat Area (w: 600, h: 710) -->
  <g transform="translate(568, 72)">
    <rect width="606" height="696" rx="16" fill="#0B1322" stroke="#1E293B"/>
    
    <!-- Chat Header -->
    <g transform="translate(24, 20)">
      <text x="0" y="18" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="16" font-weight="600">Document Discussion Room</text>
      <text x="0" y="36" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="11.5">Real-time team chat with live AI co-pilot</text>
    </g>
    <line x1="24" y1="68" x2="582" y2="68" stroke="#17253D"/>

    <!-- Message 1: Teammate Elena -->
    <g transform="translate(24, 86)">
      <circle cx="18" cy="18" r="16" fill="#0284C7"/>
      <text x="18" y="22" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="12" font-weight="700">E</text>
      <text x="46" y="14" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="12" font-weight="600">Elena Ramos</text>
      <text x="130" y="14" fill="#64748B" font-family="system-ui, sans-serif" font-size="10">22:12</text>
      <!-- Message bubble -->
      <rect x="46" y="24" width="370" height="42" rx="12" fill="#132138" stroke="#1E3A8A"/>
      <text x="62" y="50" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="12">Has the AI analyzed the architecture specification?</text>
    </g>

    <!-- Message 2: Teammate Alex Chen -->
    <g transform="translate(24, 168)">
      <circle cx="18" cy="18" r="16" fill="#2563EB"/>
      <text x="18" y="22" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="12" font-weight="700">A</text>
      <text x="46" y="14" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="12" font-weight="600">Alex Chen</text>
      <text x="120" y="14" fill="#64748B" font-family="system-ui, sans-serif" font-size="10">22:13</text>
      <!-- Message bubble -->
      <rect x="46" y="24" width="410" height="42" rx="12" fill="#132138" stroke="#1E3A8A"/>
      <text x="62" y="50" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="12">Yes! Just asked the AI mode on Section 4 of this doc 📄</text>
    </g>

    <!-- Message 3: AI Assistant (Pure Electric Blue Theme & Clean Copy) -->
    <g transform="translate(24, 252)">
      <!-- AI Icon with Electric Blue Glow -->
      <circle cx="18" cy="18" r="16" fill="url(#aiBlueGlow)"/>
      <path d="M14 14 L22 14 L18 24 Z" fill="#080C14"/>
      <text x="46" y="14" fill="#38BDF8" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700">Klaro AI Assistant</text>
      <rect x="170" y="3" width="90" height="18" rx="9" fill="rgba(16,185,129,0.15)"/>
      <text x="215" y="15" text-anchor="middle" fill="#34D399" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600">● Verified</text>
      
      <!-- AI Card in Pure Blue Theme -->
      <rect x="46" y="24" width="510" height="150" rx="14" fill="#0C1F3D" stroke="#2563EB" stroke-width="1.5"/>
      <text x="66" y="52" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="12.5" font-weight="500">Based on Section 4.2 of Architecture_Specification_v3.pdf:</text>
      <text x="66" y="76" fill="#BFDBFE" font-family="system-ui, sans-serif" font-size="12">"Real-time document collaboration and intelligent issue tracking allow</text>
      <text x="66" y="98" fill="#BFDBFE" font-family="system-ui, sans-serif" font-size="12">engineering teams to streamline workflows with zero context loss and</text>
      <text x="66" y="120" fill="#BFDBFE" font-family="system-ui, sans-serif" font-size="12">instant AI recommendations."</text>
      
      <!-- Streaming Token Indicator (Electric Blue) -->
      <rect x="250" y="108" width="2" height="14" fill="#38BDF8">
        <animate attributeName="opacity" values="1;0;1" dur="0.8s" repeatCount="indefinite"/>
      </rect>
      
      <!-- Source citation pill (Blue Theme) -->
      <rect x="66" y="134" width="160" height="24" rx="6" fill="#0A1830" stroke="#1D4ED8"/>
      <text x="76" y="150" fill="#7DD3FC" font-family="monospace" font-size="10.5">📌 Source: Section #14 (p. 8)</text>
    </g>

    <!-- Message 4: Teammate Marcus Vance -->
    <g transform="translate(24, 442)">
      <circle cx="18" cy="18" r="16" fill="#10B981"/>
      <text x="18" y="22" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="12" font-weight="700">M</text>
      <text x="46" y="14" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="12" font-weight="600">Marcus Vance</text>
      <text x="142" y="14" fill="#64748B" font-family="system-ui, sans-serif" font-size="10">22:15</text>
      <!-- Message bubble -->
      <rect x="46" y="24" width="430" height="42" rx="12" fill="#132138" stroke="#1E3A8A"/>
      <text x="62" y="50" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="12">Incredible. I just linked this document room to Issue #142! 🚀</text>
    </g>

    <!-- Bottom Input Bar (Blue Theme) -->
    <g transform="translate(24, 608)">
      <rect width="558" height="62" rx="14" fill="#0F1B2F" stroke="#1E3A8A"/>
      
      <!-- AI Mode Toggle Pill (Royal Blue) -->
      <rect x="14" y="14" width="76" height="34" rx="17" fill="#2563EB"/>
      <text x="32" y="35" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="12" font-weight="700">AI</text>
      <circle cx="70" cy="31" r="5" fill="#34D399"/>

      <text x="105" y="36" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="12.5">Ask AI anything or chat with teammates on this doc...</text>
      
      <!-- Send Button (Electric Blue) -->
      <circle cx="522" cy="31" r="18" fill="#38BDF8"/>
      <path d="M516 31 L526 26 L526 36 Z" fill="#060A10"/>
    </g>
  </g>
</svg>`;

// 2. Mobile Document Chat UI (for 3D Phone Screen 2) - Pure Blue Theme & Clean Copy
const mobileDocChat = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" width="400" height="800">
  <defs>
    <linearGradient id="phoneDocBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#080E1C"/>
      <stop offset="100%" stop-color="#04070E"/>
    </linearGradient>
  </defs>
  <rect width="400" height="800" fill="url(#phoneDocBg)"/>
  
  <!-- Dynamic Island Top Spacing -->
  <g transform="translate(0, 52)">
    <!-- Header: Document Title & Live Status -->
    <text x="200" y="20" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="14" font-weight="600">📄 Architecture_Spec.pdf</text>
    <g transform="translate(145, 28)">
      <rect width="110" height="20" rx="10" fill="rgba(16,185,129,0.15)"/>
      <circle cx="12" cy="10" r="3.5" fill="#10B981"/>
      <text x="22" y="13.5" fill="#34D399" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600">Live Room (4)</text>
    </g>
  </g>
  <line x1="20" y1="110" x2="380" y2="110" stroke="#16233B"/>

  <!-- Messages Container -->
  <g transform="translate(16, 124)">
    <!-- Teammate Message: Elena -->
    <g transform="translate(0, 0)">
      <circle cx="14" cy="14" r="12" fill="#0284C7"/>
      <text x="14" y="18" text-anchor="middle" fill="#FFF" font-family="sans-serif" font-size="10" font-weight="700">E</text>
      <text x="34" y="10" fill="#E2E8F0" font-family="sans-serif" font-size="11" font-weight="600">Elena</text>
      <text x="75" y="10" fill="#64748B" font-family="sans-serif" font-size="9">22:14</text>
      <rect x="34" y="18" width="240" height="38" rx="12" fill="#111E33" stroke="#1D3459"/>
      <text x="46" y="42" fill="#E2E8F0" font-family="sans-serif" font-size="11">Did the AI verify section 4.2?</text>
    </g>

    <!-- Teammate Message: Alex -->
    <g transform="translate(0, 72)">
      <circle cx="14" cy="14" r="12" fill="#2563EB"/>
      <text x="14" y="18" text-anchor="middle" fill="#FFF" font-family="sans-serif" font-size="10" font-weight="700">A</text>
      <text x="34" y="10" fill="#E2E8F0" font-family="sans-serif" font-size="11" font-weight="600">Alex</text>
      <text x="68" y="10" fill="#64748B" font-family="sans-serif" font-size="9">22:14</text>
      <rect x="34" y="18" width="280" height="38" rx="12" fill="#111E33" stroke="#1D3459"/>
      <text x="46" y="42" fill="#E2E8F0" font-family="sans-serif" font-size="11">Yes, streaming the answer now!</text>
    </g>

    <!-- AI Streaming Message (Pure Blue & Ice-Blue Theme) -->
    <g transform="translate(0, 144)">
      <circle cx="14" cy="14" r="12" fill="#2563EB"/>
      <text x="14" y="18" text-anchor="middle" fill="#FFF" font-family="sans-serif" font-size="10" font-weight="800">AI</text>
      <text x="34" y="10" fill="#38BDF8" font-family="sans-serif" font-size="11" font-weight="700">Klaro AI Co-Pilot</text>
      <rect x="135" y="0" width="70" height="14" rx="7" fill="rgba(16,185,129,0.15)"/>
      <text x="170" y="10" text-anchor="middle" fill="#34D399" font-family="sans-serif" font-size="8.5" font-weight="600">Section #14</text>

      <!-- AI Bubble in Deep Blue -->
      <rect x="34" y="18" width="330" height="148" rx="14" fill="#0C1F3D" stroke="#2563EB" stroke-width="1.3"/>
      <text x="48" y="44" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="600">Grounded in Architecture_Spec.pdf:</text>
      <text x="48" y="66" fill="#BFDBFE" font-family="sans-serif" font-size="10.5">"Real-time team synchronization and</text>
      <text x="48" y="86" fill="#BFDBFE" font-family="sans-serif" font-size="10.5">AI-assisted issue tracking with instant</text>
      <text x="48" y="106" fill="#BFDBFE" font-family="sans-serif" font-size="10.5">insights across all project workflows."</text>
      
      <!-- Citation Pill in Dark Navy & Light Cyan -->
      <rect x="48" y="126" width="130" height="22" rx="6" fill="#091830" stroke="#1D4ED8"/>
      <text x="56" y="141" fill="#7DD3FC" font-family="monospace" font-size="9">📄 Section #14 (p. 8)</text>
    </g>

    <!-- User Response in Rich Navy Blue -->
    <g transform="translate(0, 330)">
      <rect x="68" y="0" width="296" height="42" rx="14" fill="#1D4ED8" stroke="#3B82F6"/>
      <text x="82" y="26" fill="#FFFFFF" font-family="sans-serif" font-size="11">Linked this doc chat to Issue #142! 🚀</text>
    </g>
  </g>

  <!-- Bottom Input Field with "AI" trigger button (Pure Blue Theme) -->
  <g transform="translate(16, 680)">
    <rect width="368" height="52" rx="26" fill="#0E192B" stroke="#1E3A8A"/>
    <rect x="8" y="8" width="46" height="36" rx="18" fill="#2563EB"/>
    <text x="31" y="31" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="800">AI</text>
    <text x="68" y="32" fill="#94A3B8" font-family="sans-serif" font-size="11.5">Ask AI or message team...</text>
    
    <circle cx="340" cy="26" r="16" fill="#38BDF8"/>
    <path d="M335 26 L343 22 L343 30 Z" fill="#04070E"/>
  </g>

  <!-- iOS Home Bar -->
  <rect x="135" y="784" width="130" height="4" rx="2" fill="#FFFFFF" opacity="0.6"/>
</svg>`;

// Write the files
fs.writeFileSync(path.join(dir, 'hero-sunglasses.svg'), heroDocChat.trim());
fs.writeFileSync(path.join(dir, 'hero-sunglasses.jpg'), heroDocChat.trim());
fs.writeFileSync(path.join(dir, 'call-ui.svg'), mobileDocChat.trim());
fs.writeFileSync(path.join(dir, 'call-ui.jpg'), mobileDocChat.trim());

console.log('Successfully generated pure blue hero and mobile phone assets with zero purple and zero STOMP/pgvector jargon!');
