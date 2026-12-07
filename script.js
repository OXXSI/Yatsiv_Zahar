// === 1. ЗБАЛАНСОВАНА СИСТЕМА 35 РАНГІВ ===
const RANKS_35 = [
  { level: 1, name: 'Срібло I', league: 'Срібна ліга', color: '#94a3b8', xpRequired: 0 },
  { level: 2, name: 'Срібло II', league: 'Срібна ліга', color: '#94a3b8', xpRequired: 150 },
  { level: 3, name: 'Срібло III', league: 'Срібна ліга', color: '#94a3b8', xpRequired: 360 },
  { level: 4, name: 'Срібло Еліта', league: 'Срібна ліга', color: '#cbd5e1', xpRequired: 640 },
  { level: 5, name: 'Срібло Великий Магістр', league: 'Срібна ліга', color: '#cbd5e1', xpRequired: 1000 },

  { level: 6, name: 'Золота Зірка I', league: 'Золота ліга', color: '#eab308', xpRequired: 1450 },
  { level: 7, name: 'Золота Зірка II', league: 'Золота ліга', color: '#eab308', xpRequired: 2000 },
  { level: 8, name: 'Золота Зірка III', league: 'Золота ліга', color: '#eab308', xpRequired: 2650 },
  { level: 9, name: 'Золота Зірка Магістр', league: 'Золота ліга', color: '#facc15', xpRequired: 3400 },
  { level: 10, name: 'Охоронець Еліти', league: 'Золота ліга', color: '#facc15', xpRequired: 4250 },

  { level: 11, name: 'Майстер-Охоронець I', league: 'Смарагдова ліга', color: '#10b981', xpRequired: 5250 },
  { level: 12, name: 'Майстер-Охоронець II', league: 'Смарагдова ліга', color: '#10b981', xpRequired: 6400 },
  { level: 13, name: 'Елітний Охоронець', league: 'Смарагдова ліга', color: '#10b981', xpRequired: 7700 },
  { level: 14, name: 'Заслужений Магістр', league: 'Смарагдова ліга', color: '#34d399', xpRequired: 9150 },
  { level: 15, name: 'Ветеран Арени', league: 'Смарагдова ліга', color: '#34d399', xpRequired: 10800 },

  { level: 16, name: 'Легендарний Беркут', league: 'Сапфірова ліга', color: '#38bdf8', xpRequired: 12700 },
  { level: 17, name: 'Беркут-Магістр', league: 'Сапфірова ліга', color: '#38bdf8', xpRequired: 14800 },
  { level: 18, name: 'Верховний Маршал', league: 'Сапфірова ліга', color: '#0ea5e9', xpRequired: 17200 },
  { level: 19, name: 'Всесвітня Еліта', league: 'Сапфірова ліга', color: '#0ea5e9', xpRequired: 19900 },
  { level: 20, name: 'Абсолютний Чемпіон', league: 'Сапфірова ліга', color: '#60a5fa', xpRequired: 23000 },

  { level: 21, name: 'Кібер-Стратег', league: 'Аметистова ліга', color: '#a855f7', xpRequired: 26500 },
  { level: 22, name: 'Фантом Снайпер', league: 'Аметистова ліга', color: '#a855f7', xpRequired: 30500 },
  { level: 23, name: 'Примарний Мисливець', league: 'Аметистова ліга', color: '#c084fc', xpRequired: 35000 },
  { level: 24, name: 'Володар Колекцій', league: 'Аметистова ліга', color: '#c084fc', xpRequired: 40000 },
  { level: 25, name: 'Неоновий Грандмайстер', league: 'Аметистова ліга', color: '#e879f9', xpRequired: 45800 },

  { level: 26, name: 'Багряний Лицар', league: 'Рубінова ліга', color: '#f43f5e', xpRequired: 52500 },
  { level: 27, name: 'Рубіновий Барон', league: 'Рубінова ліга', color: '#f43f5e', xpRequired: 60000 },
  { level: 28, name: 'Драконів Лорд', league: 'Рубінова ліга', color: '#ef4444', xpRequired: 68500 },
  { level: 29, name: 'Повелитель Кейсів', league: 'Рубінова ліга', color: '#ef4444', xpRequired: 78000 },
  { level: 30, name: 'Імператор Дропу', league: 'Рубінова ліга', color: '#fb7185', xpRequired: 89000 },

  { level: 31, name: 'Хранитель Артефактів', league: 'Міфічний Олімп', color: '#fbbf24', xpRequired: 102000 },
  { level: 32, name: 'Міфічний Титан', league: 'Міфічний Олімп', color: '#fbbf24', xpRequired: 117000 },
  { level: 33, name: 'Астральний Монарх', league: 'Міфічний Олімп', color: '#f59e0b', xpRequired: 135000 },
  { level: 34, name: 'Абсолютний Оверлорд', league: 'Міфічний Олімп', color: '#f59e0b', xpRequired: 156000 },
  { level: 35, name: 'Безсмертний Бог CS2', league: 'Міфічний Олімп', color: '#fde047', xpRequired: 180000 }
];

function getCaseXPReward(casePrice) {
  return Math.max(4, Math.round(4 + Math.sqrt(casePrice) * 1.35));
}

function getCurrentRankInfo(xp) {
  let current = RANKS_35[0];
  let next = RANKS_35[1] || null;
  for (let i = 0; i < RANKS_35.length; i++) {
    if (xp >= RANKS_35[i].xpRequired) {
      current = RANKS_35[i];
      next = RANKS_35[i + 1] || null;
    } else {
      break;
    }
  }
  return { current, next };
}

// === 2. ВИСОКОДЕТАЛІЗОВАНИЙ SVG-РЕНДЕР КЕЙСІВ, КАПСУЛ ТА СКІНІВ ===
function renderCaseBoxSVG(c1, c2, emblem = '★', boxStyle = 'case') {
  const uid = Math.random().toString(36).substring(2, 8);
  if (boxStyle === 'capsule') {
    return `
      <svg viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="capGlass_${uid}" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.88" />
            <stop offset="35%" stop-color="${c2}" stop-opacity="0.72" />
            <stop offset="85%" stop-color="${c1}" stop-opacity="0.96" />
            <stop offset="100%" stop-color="#060911" stop-opacity="1" />
          </radialGradient>
          <linearGradient id="capBase_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0f172a" />
            <stop offset="50%" stop-color="#334155" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="106" rx="48" ry="7" fill="#000" opacity="0.68" />
        <ellipse cx="80" cy="105" rx="34" ry="4" fill="${c2}" opacity="0.28" />

        <!-- Нижня металева платформа -->
        <path d="M40,65 L120,65 L112,96 C112,101 48,101 48,96 Z" fill="url(#capBase_${uid})" stroke="${c2}" stroke-width="2" />
        <rect x="42" y="64" width="76" height="6" rx="3" fill="${c2}" />
        <rect x="52" y="75" width="56" height="8" rx="3" fill="#090d16" stroke="#475569" stroke-width="1" />
        <circle cx="62" cy="79" r="2" fill="${c2}" />
        <circle cx="80" cy="79" r="2" fill="${c2}" />
        <circle cx="98" cy="79" r="2" fill="${c2}" />

        <!-- Скляний купол -->
        <path d="M41,64 C41,16 119,16 119,64 Z" fill="url(#capGlass_${uid})" stroke="${c2}" stroke-width="2.2" />
        <ellipse cx="80" cy="46" rx="22" ry="18" fill="${c1}" opacity="0.55" />
        <path d="M52,44 Q62,24 86,26" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.65" />
        <path d="M104,35 Q110,43 111,53" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity="0.35" />

        <!-- Емблема всередині капсули -->
        <text x="80" y="54" text-anchor="middle" font-size="24" fill="#ffffff" font-weight="bold" style="filter:drop-shadow(0 2px 4px rgba(0,0,0,0.8));">${emblem}</text>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="boxBody_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="55%" stop-color="#111827" />
          <stop offset="100%" stop-color="#05080f" />
        </linearGradient>
        <linearGradient id="boxLid_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${c2}" />
          <stop offset="25%" stop-color="${c1}" />
          <stop offset="75%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
        <linearGradient id="metalTrim_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#e2e8f0" />
          <stop offset="50%" stop-color="#64748b" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
      </defs>

      <!-- Тінь та неонове підсвічування знизу -->
      <ellipse cx="80" cy="107" rx="62" ry="7" fill="#000000" opacity="0.72" />
      <ellipse cx="80" cy="106" rx="44" ry="4" fill="${c2}" opacity="0.25" />

      <!-- Ручка зверху -->
      <path d="M60,17 L63,9 L97,9 L100,17" fill="none" stroke="url(#metalTrim_${uid})" stroke-width="4" stroke-linejoin="round" />
      <rect x="68" y="7" width="24" height="4" rx="2" fill="#0f172a" />

      <!-- Верхня кришка з ребрами жорсткості -->
      <path d="M15,37 L29,16 L131,16 L145,37 Z" fill="url(#boxLid_${uid})" stroke="#475569" stroke-width="1.6" />
      <line x1="46" y1="17" x2="40" y2="36" stroke="#090d16" stroke-width="2.5" opacity="0.65" />
      <line x1="114" y1="17" x2="120" y2="36" stroke="#090d16" stroke-width="2.5" opacity="0.65" />
      <line x1="80" y1="17" x2="80" y2="36" stroke="${c2}" stroke-width="1.5" opacity="0.5" />

      <!-- Основний корпус контейнера -->
      <rect x="18" y="36" width="124" height="65" rx="8" fill="url(#boxBody_${uid})" stroke="#334155" stroke-width="2" />

      <!-- Внутрішня рельєфна панель -->
      <rect x="26" y="45" width="108" height="48" rx="5" fill="#070b14" opacity="0.6" stroke="#1e293b" stroke-width="1.2" />

      <!-- Бічні ребра жорсткості та заклепки -->
      <rect x="28" y="50" width="14" height="38" rx="2.5" fill="#0b1120" stroke="${c2}" stroke-width="1" opacity="0.9" />
      <line x1="31" y1="57" x2="39" y2="57" stroke="#475569" stroke-width="1.5" />
      <line x1="31" y1="64" x2="39" y2="64" stroke="#475569" stroke-width="1.5" />
      <line x1="31" y1="71" x2="39" y2="71" stroke="#475569" stroke-width="1.5" />
      <line x1="31" y1="78" x2="39" y2="78" stroke="#475569" stroke-width="1.5" />

      <rect x="118" y="50" width="14" height="38" rx="2.5" fill="#0b1120" stroke="${c2}" stroke-width="1" opacity="0.9" />
      <line x1="121" y1="57" x2="129" y2="57" stroke="#475569" stroke-width="1.5" />
      <line x1="121" y1="64" x2="129" y2="64" stroke="#475569" stroke-width="1.5" />
      <line x1="121" y1="71" x2="129" y2="71" stroke="#475569" stroke-width="1.5" />
      <line x1="121" y1="78" x2="129" y2="78" stroke="#475569" stroke-width="1.5" />

      <!-- Світиться лінія стику кришки -->
      <rect x="17" y="34" width="126" height="6" rx="2" fill="${c2}" />
      <line x1="22" y1="37" x2="138" y2="37" stroke="#ffffff" stroke-width="1" opacity="0.65" />

      <!-- Посилені металеві кутники + заклепки -->
      <path d="M18,50 L18,36 L33,36" fill="none" stroke="url(#metalTrim_${uid})" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M142,50 L142,36 L127,36" fill="none" stroke="url(#metalTrim_${uid})" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M18,86 L18,101 L33,101" fill="none" stroke="url(#metalTrim_${uid})" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M142,86 L142,101 L127,101" fill="none" stroke="url(#metalTrim_${uid})" stroke-width="3.5" stroke-linejoin="round" />
      <circle cx="23" cy="41" r="1.5" fill="#cbd5e1" />
      <circle cx="137" cy="41" r="1.5" fill="#cbd5e1" />
      <circle cx="23" cy="95" r="1.5" fill="#cbd5e1" />
      <circle cx="137" cy="95" r="1.5" fill="#cbd5e1" />

      <!-- Центральний броньований замок / герб -->
      <polygon points="80,44 103,57 103,81 80,94 57,81 57,57" fill="#060911" stroke="${c2}" stroke-width="2.4" />
      <polygon points="80,48 99,59 99,79 80,90 61,79 61,59" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.25" />

      <!-- Защіпки замка -->
      <rect x="49" y="32" width="8" height="12" rx="2" fill="#cbd5e1" stroke="#090d16" stroke-width="1.2" />
      <rect x="103" y="32" width="8" height="12" rx="2" fill="#cbd5e1" stroke="#090d16" stroke-width="1.2" />

      <!-- Емблема -->
      <text x="80" y="76" text-anchor="middle" font-size="19" fill="${c2}" style="filter:drop-shadow(0 0 5px ${c2});">${emblem}</text>
    </svg>
  `;
}

function getWeaponModelKey(weaponName) {
  const w = weaponName.toLowerCase();
  if (w.includes('наклейка') || w.includes('sticker')) return 'sticker';
  if (w.includes('брелок') || w.includes('charm')) return 'charm';
  if (w.includes('zeus')) return 'zeus';
  if (w.includes('sawed-off')) return 'sawedoff';
  if (w.includes('tec-9')) return 'tec9';
  if (w.includes('g3sg1')) return 'g3sg1';
  if (w.includes('scar-20')) return 'scar20';
  if (w.includes('p90')) return 'p90';
  if (w.includes('r8')) return 'revolver';
  if (w.includes('karambit') || w.includes('talon')) return 'karambit';
  if (w.includes('butterfly')) return 'butterfly';
  if (w.includes('m9') || w.includes('bayonet') || w.includes('huntsman') || w.includes('bowie') || w.includes('kukri') || w.includes('skeleton') || w.includes('flip') || w.includes('stiletto') || w.includes('ursus') || w.includes('falchion')) return 'bayonet';
  if (w.includes('knife') || w.includes('daggers')) return 'knife';
  if (w.includes('gloves') || w.includes('wraps')) return 'gloves';
  if (w.includes('awp') || w.includes('ssg')) return 'awp';
  if (w.includes('galil')) return 'galil';
  if (w.includes('ak-47')) return 'ak47';
  if (w.includes('aug') || w.includes('sg 553')) return 'bullpup';
  if (w.includes('famas')) return 'compact-rifle';
  if (w.includes('m4a1')) return 'm4a1s';
  if (w.includes('m4a4')) return 'm4a4';
  if (w.includes('m249')) return 'm249';
  if (w.includes('negev')) return 'negev';
  if (w.includes('nova') || w.includes('mag-7') || w.includes('xm1014')) return 'shotgun';
  if (w.includes('mp9') || w.includes('mac-10') || w.includes('mp7') || w.includes('ump') || w.includes('bizon') || w.includes('mp5')) return 'smg';
  if (w.includes('desert eagle')) return 'deagle';
  if (w.includes('usp')) return 'usps';
  return 'pistol';
}

const SKIN_THEMES = [
  { match: 'marble fade', key: 'marble-fade', c1: '#2563eb', c2: '#fb7185' },
  { match: 'black pearl', key: 'doppler', c1: '#0f172a', c2: '#a855f7' },
  { match: 'sapphire', key: 'doppler', c1: '#082f49', c2: '#38bdf8' },
  { match: 'ruby', key: 'doppler', c1: '#450a0a', c2: '#ef4444' },
  { match: 'emerald', key: 'gamma-doppler', c1: '#022c22', c2: '#10b981' },
  { match: 'gamma doppler', key: 'gamma-doppler', c1: '#064e3b', c2: '#34d399' },
  { match: 'doppler', key: 'doppler', c1: '#1e1b4b', c2: '#f43f5e' },
  { match: 'asiimov', key: 'asiimov', c1: '#f8fafc', c2: '#f97316' },
  { match: 'hyper beast', key: 'hyperbeast', c1: '#172554', c2: '#ec4899' },
  { match: 'printstream', key: 'printstream', c1: '#f8fafc', c2: '#111827' },
  { match: 'damascus', key: 'damascus', c1: '#64748b', c2: '#e2e8f0' },
  { match: 'case hardened', key: 'case-hardened', c1: '#1d4ed8', c2: '#d4a84e' },
  { match: 'redline', key: 'redline', c1: '#111827', c2: '#ef4444' },
  { match: 'neon rider', key: 'neon-rider', c1: '#0f172a', c2: '#ec4899' },
  { match: 'dragon lore', key: 'dragon-lore', c1: '#14532d', c2: '#d4a84e' },
  { match: 'crimson web', key: 'crimson-web', c1: '#450a0a', c2: '#ef4444' },
  { match: 'tiger tooth', key: 'tiger-tooth', c1: '#d97706', c2: '#fef3c7' },
  { match: 'gold arabesque', key: 'gold-arabesque', c1: '#422006', c2: '#facc15' },
  { match: 'bloodsport', key: 'bloodsport', c1: '#7f1d1d', c2: '#f8fafc' },
  { match: 'nightwish', key: 'nightwish', c1: '#312e81', c2: '#f472b6' },
  { match: 'neo-noir', key: 'neo-noir', c1: '#1e1b4b', c2: '#f472b6' },
  { match: 'inheritance', key: 'inheritance', c1: '#f5f0dc', c2: '#991b1b' },
  { match: 'cyrex', key: 'cyrex', c1: '#e2e8f0', c2: '#dc2626' },
  { match: 'mecha industries', key: 'mecha', c1: '#cbd5e1', c2: '#38bdf8' },
  { match: 'the empress', key: 'empress', c1: '#1c1917', c2: '#facc15' },
  { match: 'bright water', key: 'bright-water', c1: '#075985', c2: '#bae6fd' },
  { match: 'ultraviolet', key: 'ultraviolet', c1: '#312e81', c2: '#c084fc' },
  { match: 'blue hour', key: 'bright-water', c1: '#0c4a6e', c2: '#bae6fd' },
  { match: 'frozen', key: 'bright-water', c1: '#164e63', c2: '#a5f3fc' },
  { match: 'glacier', key: 'bright-water', c1: '#1e3a8a', c2: '#bfdbfe' },
  { match: 'arctic', key: 'bright-water', c1: '#334155', c2: '#e0f2fe' },
  { match: 'storm', key: 'doppler', c1: '#172554', c2: '#38bdf8' },
  { match: 'thunder', key: 'doppler', c1: '#1e293b', c2: '#facc15' },
  { match: 'tidal', key: 'bright-water', c1: '#164e63', c2: '#67e8f9' },
  { match: 'ocean', key: 'bright-water', c1: '#082f49', c2: '#38bdf8' },
  { match: 'wave', key: 'bright-water', c1: '#0e7490', c2: '#a5f3fc' },
  { match: 'wildfire', key: 'bloodsport', c1: '#7f1d1d', c2: '#fb923c' },
  { match: 'fire', key: 'bloodsport', c1: '#7f1d1d', c2: '#fb923c' },
  { match: 'flame', key: 'bloodsport', c1: '#991b1b', c2: '#fbbf24' },
  { match: 'cinder', key: 'bloodsport', c1: '#431407', c2: '#f97316' },
  { match: 'copper', key: 'damascus', c1: '#78350f', c2: '#fdba74' },
  { match: 'chrome', key: 'damascus', c1: '#475569', c2: '#f1f5f9' },
  { match: 'steel', key: 'damascus', c1: '#334155', c2: '#cbd5e1' },
  { match: 'silver', key: 'damascus', c1: '#64748b', c2: '#f1f5f9' },
  { match: 'moss', key: 'camo', c1: '#365314', c2: '#84cc16' },
  { match: 'forest', key: 'camo', c1: '#14532d', c2: '#4d7c0f' },
  { match: 'woodland', key: 'camo', c1: '#365314', c2: '#a3a35a' },
  { match: 'jungle', key: 'camo', c1: '#064e3b', c2: '#65a30d' },
  { match: 'latitude', key: 'camo', c1: '#365314', c2: '#a3a35a' },
  { match: 'boreal', key: 'camo', c1: '#1e293b', c2: '#64748b' },
  { match: 'desert', key: 'camo', c1: '#78350f', c2: '#d6b779' },
  { match: 'rose', key: 'marble-fade', c1: '#831843', c2: '#f9a8d4' },
  { match: 'sakura', key: 'marble-fade', c1: '#9d174d', c2: '#fbcfe8' },
  { match: 'blossom', key: 'marble-fade', c1: '#9f1239', c2: '#fda4af' },
  { match: 'nebula', key: 'nightwish', c1: '#312e81', c2: '#f0abfc' },
  { match: 'galaxy', key: 'nightwish', c1: '#1e1b4b', c2: '#a78bfa' },
  { match: 'cosmic', key: 'nightwish', c1: '#172554', c2: '#c084fc' },
  { match: 'containment', key: 'gamma-doppler', c1: '#052e16', c2: '#a3e635' },
  { match: 'poison', key: 'gamma-doppler', c1: '#14532d', c2: '#bef264' },
  { match: 'venom', key: 'gamma-doppler', c1: '#064e3b', c2: '#86efac' },
  { match: 'toxic', key: 'gamma-doppler', c1: '#365314', c2: '#a3e635' },
  { match: 'anubis', key: 'gold-arabesque', c1: '#422006', c2: '#fbbf24' },
  { match: 'pharaoh', key: 'gold-arabesque', c1: '#713f12', c2: '#fde68a' },
  { match: 'ancient', key: 'gold-arabesque', c1: '#451a03', c2: '#d4a84e' },
  { match: 'solar', key: 'tiger-tooth', c1: '#92400e', c2: '#fde68a' },
  { match: 'sunset', key: 'fade', c1: '#9f1239', c2: '#fb923c' },
  { match: 'golden', key: 'gold-arabesque', c1: '#422006', c2: '#facc15' },
  { match: 'urban', key: 'cyrex', c1: '#334155', c2: '#cbd5e1' },
  { match: 'digital', key: 'cyrex', c1: '#0f172a', c2: '#38bdf8' },
  { match: 'electric', key: 'neon-rider', c1: '#172554', c2: '#22d3ee' },
  { match: 'lightning', key: 'neon-rider', c1: '#1e293b', c2: '#facc15' },
  { match: 'circuit', key: 'cyrex', c1: '#0f172a', c2: '#38bdf8' },
  { match: 'atheris', key: 'gamma-doppler', c1: '#052e16', c2: '#84cc16' },
  { match: 'serpent', key: 'gamma-doppler', c1: '#14532d', c2: '#a3e635' },
  { match: 'hydra', key: 'dragon-lore', c1: '#14532d', c2: '#d4a84e' },
  { match: 'worm god', key: 'dragon-lore', c1: '#451a03', c2: '#facc15' },
  { match: 'phantom', key: 'nightwish', c1: '#1e1b4b', c2: '#a78bfa' },
  { match: 'nightfall', key: 'nightwish', c1: '#172554', c2: '#c084fc' },
  { match: 'lunar', key: 'nightwish', c1: '#0f172a', c2: '#cbd5e1' },
  { match: 'violet', key: 'ultraviolet', c1: '#312e81', c2: '#c084fc' },
  { match: 'last light', key: 'fade', c1: '#7c2d12', c2: '#fde68a' },
  { match: 'skull', key: 'hyperbeast', c1: '#1f2937', c2: '#f1f5f9' },
  { match: 'shark', key: 'bright-water', c1: '#164e63', c2: '#e0f2fe' },
  { match: 'monster', key: 'hyperbeast', c1: '#172554', c2: '#f43f5e' },
  { match: 'beast', key: 'hyperbeast', c1: '#172554', c2: '#f43f5e' }
];

function getSkinTheme(skinName = '') {
  const name = skinName.toLowerCase();
  return SKIN_THEMES.find(theme => name.includes(theme.match)) || null;
}

function getStickerMonogram(skinName = '') {
  const name = skinName.toLowerCase();
  if (name.includes('navi')) return 'NAVI';
  if (name.includes('faze')) return 'FaZe';
  if (name.includes('spirit')) return 'SP';
  if (name.includes('mouz')) return 'MOUZ';
  if (name.includes('vitality')) return 'VIT';
  if (name.includes('heroic')) return 'HEROIC';
  if (name.includes('gamerlegion')) return 'GL';
  if (name.includes('g2')) return 'G2';
  return '';
}

function renderSkinSVG(type, c1, c2, pattern = 'stripe', weaponName = '', skinName = '') {
  const uid = Math.random().toString(36).substring(2, 8);
  const patId = 'pat_' + uid;
  const shineId = 'shn_' + uid;
  const model = weaponName ? getWeaponModelKey(weaponName) : type;
  const skinTheme = getSkinTheme(skinName);
  const stickerMonogram = type === 'sticker' ? getStickerMonogram(skinName) : '';
  const charmName = type === 'charm' ? skinName.toLowerCase() : '';
  if (skinTheme) {
    c1 = skinTheme.c1;
    c2 = skinTheme.c2;
    pattern = skinTheme.key;
  }

  let patternMarkup = '';
  if (pattern === 'asiimov') {
    patternMarkup = `
      <pattern id="${patId}" width="64" height="48" patternUnits="userSpaceOnUse">
        <rect width="64" height="48" fill="${c1}" />
        <path d="M0 0H24L15 10H0ZM64 48H39L50 37H64Z" fill="${c2}" />
        <path d="M0 29L15 14H29L14 29ZM40 48L64 24V35L51 48Z" fill="#111827" />
        <path d="M2 3H21M44 45H61" stroke="#fff" stroke-width="1" opacity=".82" />
        <path d="M31 4H59L48 15H20ZM8 39H34L25 48H0Z" fill="${c2}" opacity=".72" />
        <path d="M4 34L14 24M53 18L62 9" stroke="#0f172a" stroke-width="1.5" opacity=".72" />
      </pattern>`;
  } else if (pattern === 'hyperbeast') {
    patternMarkup = `
      <pattern id="${patId}" width="72" height="56" patternUnits="userSpaceOnUse">
        <rect width="72" height="56" fill="${c1}" />
        <path d="M-8 13L9 2L22 11L34 4L49 13L65 3L80 15M-7 39L8 28L23 38L39 26L54 37L69 27L80 34" fill="none" stroke="${c2}" stroke-width="8" stroke-linejoin="round" />
        <path d="M-5 16L10 6L22 15L35 8L50 17L66 7M-4 43L9 33L23 43L39 31L54 42L70 32" fill="none" stroke="#22d3ee" stroke-width="2" />
        <path d="M5 22L17 17L22 23L13 29ZM43 48L55 42L62 48L52 55Z" fill="#facc15" opacity=".9" />
        <circle cx="34" cy="19" r="2" fill="#f8fafc" /><circle cx="67" cy="48" r="1.5" fill="#f8fafc" />
      </pattern>`;
  } else if (pattern === 'printstream') {
    patternMarkup = `
      <pattern id="${patId}" width="64" height="48" patternUnits="userSpaceOnUse">
        <rect width="64" height="48" fill="${c1}" />
        <path d="M-5 34Q8 8 24 19T49 16T72 7M-5 43Q10 19 27 29T51 26T72 18" fill="none" stroke="#111827" stroke-width="5" />
        <path d="M-4 32Q9 8 25 18T50 15T72 6M-4 41Q11 19 28 28T52 25T72 17" fill="none" stroke="#fff" stroke-width="1.6" />
        <path d="M4 5Q17 14 29 5T54 5M10 47Q23 38 36 47T62 47" fill="none" stroke="#38bdf8" stroke-width="1.2" opacity=".9" />
        <circle cx="13" cy="25" r="1.2" fill="#0f172a" /><circle cx="57" cy="36" r="1.2" fill="#0f172a" />
      </pattern>`;
  } else if (pattern === 'doppler' || pattern === 'gamma-doppler' || pattern === 'marble-fade') {
    const gradId = `${patId}_grad`;
    const start = pattern === 'gamma-doppler' ? '#022c22' : pattern === 'marble-fade' ? '#2563eb' : '#111827';
    const middle = pattern === 'marble-fade' ? '#f472b6' : c1;
    patternMarkup = `
      <linearGradient id="${gradId}" x1="0%" y1="10%" x2="100%" y2="90%">
        <stop offset="0%" stop-color="${start}" /><stop offset="42%" stop-color="${middle}" />
        <stop offset="72%" stop-color="${c2}" /><stop offset="100%" stop-color="${pattern === 'marble-fade' ? '#f97316' : start}" />
      </linearGradient>
      <pattern id="${patId}" width="74" height="54" patternUnits="userSpaceOnUse">
        <rect width="74" height="54" fill="url(#${gradId})" />
        <path d="M-10 42Q8 18 26 33T61 25T88 10M-8 50Q11 26 29 41T64 33T88 18" fill="none" stroke="#fff" stroke-width="1.4" opacity=".68" />
        <path d="M-5 14Q14 2 28 14T59 10T82 0" fill="none" stroke="${c2}" stroke-width="2.4" opacity=".72" />
        <circle cx="20" cy="21" r="2" fill="#fff" opacity=".72" /><circle cx="58" cy="43" r="1.5" fill="#fff" opacity=".6" />
      </pattern>`;
  } else if (pattern === 'damascus') {
    patternMarkup = `
      <pattern id="${patId}" width="62" height="42" patternUnits="userSpaceOnUse">
        <rect width="62" height="42" fill="${c1}" />
        <path d="M-4 9Q10 1 24 9T52 9T78 9M-4 15Q10 7 24 15T52 15T78 15M-4 28Q10 20 24 28T52 28T78 28M-4 34Q10 26 24 34T52 34T78 34" fill="none" stroke="${c2}" stroke-width="1.5" />
        <path d="M-4 12Q10 4 24 12T52 12T78 12M-4 31Q10 23 24 31T52 31T78 31" fill="none" stroke="#fff" stroke-width=".7" opacity=".8" />
      </pattern>`;
  } else if (pattern === 'case-hardened') {
    patternMarkup = `
      <pattern id="${patId}" width="72" height="54" patternUnits="userSpaceOnUse">
        <rect width="72" height="54" fill="#1e3a8a" />
        <path d="M0 0H24L13 16H0ZM27 0H58L43 13L23 17ZM64 3L72 0V22L54 18ZM0 28L16 18L29 27L18 42H0ZM30 22L48 17L61 28L51 40L30 38ZM57 33L72 24V54H51Z" fill="${c2}" opacity=".95" />
        <path d="M12 0L4 13M40 1L29 13M70 7L59 17M12 30L23 25M58 31L68 27" stroke="#bfdbfe" stroke-width="2" opacity=".8" />
        <path d="M0 25H72M25 0V54" stroke="#0f172a" stroke-width="1" opacity=".55" />
      </pattern>`;
  } else if (pattern === 'redline') {
    patternMarkup = `
      <pattern id="${patId}" width="66" height="46" patternUnits="userSpaceOnUse">
        <rect width="66" height="46" fill="${c1}" />
        <path d="M-8 40L28 4H43L7 40ZM25 54L61 18H76L40 54Z" fill="${c2}" />
        <path d="M-4 43L32 7M29 52L65 16" stroke="#fff" stroke-width="1.3" />
        <path d="M0 9H18M48 43H64" stroke="#64748b" stroke-width="2" />
      </pattern>`;
  } else if (pattern === 'neon-rider' || pattern === 'neo-noir' || pattern === 'nightwish') {
    patternMarkup = `
      <pattern id="${patId}" width="68" height="50" patternUnits="userSpaceOnUse">
        <rect width="68" height="50" fill="${c1}" />
        <path d="M-4 13H18V4H34V18H51V7H74M-5 39H13V29H30V44H47V33H72" fill="none" stroke="${c2}" stroke-width="3" />
        <path d="M0 16H20V7H31M37 20H54V10H68M0 42H15V32H27M34 47H50V36H68" fill="none" stroke="#22d3ee" stroke-width="1.5" />
        <circle cx="21" cy="24" r="3" fill="#facc15" /><circle cx="54" cy="25" r="2" fill="#fff" />
      </pattern>`;
  } else if (pattern === 'dragon-lore') {
    patternMarkup = `
      <pattern id="${patId}" width="72" height="54" patternUnits="userSpaceOnUse">
        <rect width="72" height="54" fill="${c1}" />
        <path d="M4 15L18 5L31 15L18 25ZM42 39L56 29L69 39L56 49Z" fill="none" stroke="${c2}" stroke-width="2.4" />
        <path d="M0 28H12L18 22L24 28H37M36 8H48L54 2L60 8H72M0 48H12L18 42L24 48H36" fill="none" stroke="#fef3c7" stroke-width="1.2" opacity=".86" />
        <path d="M18 5V25M56 29V49M37 28L42 23L47 28L42 33Z" fill="none" stroke="${c2}" stroke-width="1.4" />
        <circle cx="18" cy="15" r="2" fill="#fff" /><circle cx="56" cy="39" r="2" fill="#fff" />
      </pattern>`;
  } else if (pattern === 'gold-arabesque' || pattern === 'empress' || pattern === 'inheritance') {
    patternMarkup = `
      <pattern id="${patId}" width="64" height="48" patternUnits="userSpaceOnUse">
        <rect width="64" height="48" fill="${c1}" />
        <path d="M-4 14Q8 0 19 12T42 12T68 7M-4 32Q8 18 19 30T42 30T68 25" fill="none" stroke="${c2}" stroke-width="2.2" />
        <path d="M7 9L12 5L17 9L12 14ZM39 26L44 22L49 26L44 31ZM20 41L24 37L28 41L24 45Z" fill="${c2}" />
        <path d="M0 0L64 48M64 0L0 48" stroke="#fff" stroke-width=".65" opacity=".26" />
      </pattern>`;
  } else if (pattern === 'crimson-web') {
    patternMarkup = `
      <pattern id="${patId}" width="70" height="56" patternUnits="userSpaceOnUse">
        <rect width="70" height="56" fill="${c1}" />
        <path d="M35 28L0 0M35 28L35 0M35 28L70 0M35 28L70 28M35 28L70 56M35 28L35 56M35 28L0 56M35 28L0 28" stroke="${c2}" stroke-width="1.1" />
        <path d="M11 9Q18 19 25 21M35 7Q31 18 35 28M59 10Q48 18 43 23M62 28Q49 25 35 28M59 47Q47 38 43 33M35 49Q39 38 35 28M11 47Q22 38 27 33M8 28Q21 31 35 28" fill="none" stroke="#fca5a5" stroke-width="1.2" />
        <circle cx="35" cy="28" r="2.2" fill="#fff" />
      </pattern>`;
  } else if (pattern === 'tiger-tooth') {
    patternMarkup = `
      <pattern id="${patId}" width="48" height="42" patternUnits="userSpaceOnUse">
        <rect width="48" height="42" fill="${c1}" />
        <path d="M-4 4L13 0L4 20L-3 25ZM18 3L33 0L24 20L15 25ZM39 3L52 0L43 20L34 25ZM4 29L18 25L10 45L0 48ZM27 29L41 25L33 45L22 48Z" fill="${c2}" />
        <path d="M14 2L5 20M34 2L25 20" stroke="#fff" stroke-width="1.1" opacity=".85" />
      </pattern>`;
  } else if (pattern === 'bloodsport') {
    patternMarkup = `
      <pattern id="${patId}" width="68" height="48" patternUnits="userSpaceOnUse">
        <rect width="68" height="48" fill="${c1}" />
        <path d="M-5 37L19 13H39L15 37ZM32 55L59 28H76L49 55Z" fill="#111827" />
        <path d="M-3 32L18 11M36 49L61 24" stroke="${c2}" stroke-width="2.4" />
        <path d="M1 6H21M47 42H67" stroke="#fff" stroke-width="1" />
        <circle cx="29" cy="28" r="2" fill="${c2}" />
      </pattern>`;
  } else if (pattern === 'cyrex' || pattern === 'mecha' || pattern === 'bright-water' || pattern === 'ultraviolet') {
    patternMarkup = `
      <pattern id="${patId}" width="60" height="44" patternUnits="userSpaceOnUse">
        <rect width="60" height="44" fill="${c1}" />
        <path d="M0 0H28L18 11H0ZM60 23H32L43 12H60ZM8 44L21 31H39L26 44Z" fill="${c2}" />
        <path d="M2 4H22M38 40H57M4 16L13 7M47 36L56 27" stroke="#fff" stroke-width="1.1" opacity=".82" />
        <path d="M0 24H16M46 4H60" stroke="#0f172a" stroke-width="1.4" opacity=".7" />
      </pattern>`;
  } else if (pattern === 'hex') {
    patternMarkup = `
      <pattern id="${patId}" width="20" height="18" patternUnits="userSpaceOnUse">
        <rect width="20" height="18" fill="${c1}" />
        <polygon points="10,0 20,5 20,13 10,18 0,13 0,5" fill="${c2}" opacity="0.18" stroke="${c2}" stroke-width="0.8" />
        <polygon points="10,3 16,6 16,12 10,15 4,12 4,6" fill="none" stroke="#ffffff" stroke-width="0.55" opacity="0.42" />
        <circle cx="10" cy="9" r="1.3" fill="${c2}" opacity="0.78" />
      </pattern>`;
  } else if (pattern === 'tiger') {
    patternMarkup = `
      <pattern id="${patId}" width="24" height="22" patternUnits="userSpaceOnUse">
        <rect width="24" height="22" fill="${c1}" />
        <path d="M-3,4 Q4,8 12,1 L20,-2 Q13,9 2,10 Z M7,24 Q12,15 27,16 L28,21 Q16,19 10,27 Z" fill="${c2}" opacity="0.9" />
        <path d="M-2,5 Q4,8 12,2 M8,23 Q14,16 25,17" fill="none" stroke="#ffffff" stroke-width="0.7" opacity="0.48" />
        <path d="M17,7 Q21,5 26,3" fill="none" stroke="${c2}" stroke-width="1.2" opacity="0.55" />
      </pattern>`;
  } else if (pattern === 'camo') {
    patternMarkup = `
      <pattern id="${patId}" width="32" height="28" patternUnits="userSpaceOnUse">
        <rect width="32" height="28" fill="${c1}" />
        <path d="M1,3 L8,1 L14,5 L12,11 L5,13 L0,9 Z M18,17 L25,13 L32,17 L29,24 L22,26 L16,22 Z" fill="${c2}" opacity="0.72" stroke="#ffffff" stroke-width="0.45" stroke-opacity="0.2" />
        <path d="M18,2 L25,0 L29,5 L27,10 L21,12 L16,8 Z M3,19 L9,15 L14,18 L13,25 L7,28 L1,25 Z" fill="#0f172a" opacity="0.48" />
        <path d="M5,4 L9,3 M22,19 L26,17" stroke="#ffffff" stroke-width="0.7" opacity="0.36" />
      </pattern>`;
  } else if (pattern === 'carbon') {
    patternMarkup = `
      <pattern id="${patId}" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="${c1}" />
        <path d="M0,0 H6 V6 H0 Z M6,6 H12 V12 H6 Z" fill="${c2}" opacity="0.58" />
        <path d="M0,0 H6 M0,0 V6 M6,6 H12 M6,6 V12" fill="none" stroke="#ffffff" stroke-width="0.65" opacity="0.4" />
        <path d="M6,0 H12 V6 H6 Z M0,6 H6 V12 H0 Z" fill="#000000" opacity="0.22" />
        <path d="M6,0 V6 M0,6 H6" stroke="${c2}" stroke-width="0.5" opacity="0.75" />
      </pattern>`;
  } else if (pattern === 'fade') {
    patternMarkup = `
      <linearGradient id="${patId}_grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3b82f6" />
        <stop offset="35%" stop-color="${c1}" />
        <stop offset="72%" stop-color="${c2}" />
        <stop offset="100%" stop-color="#fef08a" />
      </linearGradient>
      <pattern id="${patId}" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
        <rect width="24" height="24" fill="url(#${patId}_grad)" />
        <path d="M0,4 H24 M0,5 H24" stroke="#ffffff" stroke-width="0.7" opacity="0.3" />
        <circle cx="5" cy="15" r="1.1" fill="#ffffff" opacity="0.45" />
        <circle cx="17" cy="21" r="0.7" fill="#ffffff" opacity="0.32" />
      </pattern>`;
  } else {
    patternMarkup = `
      <pattern id="${patId}" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
        <rect width="20" height="20" fill="${c1}" />
        <rect x="0" y="0" width="8" height="20" fill="${c2}" opacity="0.88" />
        <path d="M1,0 V20 M7,0 V20" stroke="#ffffff" stroke-width="0.8" opacity="0.38" />
        <path d="M9,0 V20" stroke="#0f172a" stroke-width="0.7" opacity="0.52" />
        <circle cx="15" cy="5" r="0.8" fill="#ffffff" opacity="0.36" />
        <circle cx="16" cy="15" r="0.8" fill="#ffffff" opacity="0.28" />
      </pattern>`;
  }

  const defs = `
    <defs>
      ${patternMarkup}
      <linearGradient id="${shineId}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.46" />
        <stop offset="18%" stop-color="#ffffff" stop-opacity="0.16" />
        <stop offset="48%" stop-color="#ffffff" stop-opacity="0.02" />
        <stop offset="76%" stop-color="#ffffff" stop-opacity="0.09" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.4" />
      </linearGradient>
    </defs>`;

  let shape = '';
  switch (model) {
    case 'sticker':
      shape = `
        <polygon points="74,5 108,18 102,54 74,68 46,54 40,18" fill="#020617" stroke="#020617" stroke-width="2.4" />
        <polygon points="74,7 106,19 100,52 74,65 48,52 42,19" fill="url(#${patId})" stroke="#f8fafc" stroke-width="1.7" />
        <polygon points="74,10 102,21 97,50 74,61 51,50 46,21" fill="url(#${shineId})" />
        <polygon points="74,12 99,22 94,48 74,58 54,48 49,22" fill="none" stroke="#fff" stroke-width=".75" opacity=".8" />
        <path d="M46,22L52,25M96,51L102,53M52,52L47,49" stroke="${c2}" stroke-width="1.4" opacity=".9" />
        <path d="M59,16L87,16M57,19L68,19M80,57L91,54" stroke="#ffffff" stroke-width=".7" opacity=".68" />
        <path d="M40,27 L25,21 L34,36 L23,43 L45,45" fill="${c2}" stroke="#090d16" stroke-width="1.2" />
        <path d="M108,27 L123,21 L114,36 L125,43 L103,45" fill="${c2}" stroke="#090d16" stroke-width="1.2" />
        <path d="M26,22L35,35M122,22L113,35" stroke="#fff" stroke-width=".8" opacity=".64" />
        ${stickerMonogram
    ? `<text x="74" y="41" text-anchor="middle" font-size="${stickerMonogram.length > 4 ? 9 : 13}" font-weight="900" letter-spacing=".5" font-family="Arial,sans-serif" fill="#ffffff" stroke="#111827" stroke-width="1.1" paint-order="stroke">${stickerMonogram}</text>`
    : `<path d="M74,22L78,31L88,32L81,39L83,49L74,44L65,49L67,39L60,32L70,31Z" fill="#ffffff" opacity="0.96" /><circle cx="74" cy="36" r="4" fill="${c1}" stroke="#ffffff" stroke-width="0.8" />`}
        <path d="M65,55L74,60L83,55" fill="none" stroke="#ffffff" stroke-width=".8" opacity=".82" />
        <path d="M45,18L50,20M98,53L102,55M48,53L52,55" stroke="#fff" stroke-width=".75" stroke-dasharray="1.5 2" opacity=".8" />
      `;
      break;
    case 'charm':
      shape = `
        <circle cx="74" cy="12" r="6.5" fill="#334155" stroke="#cbd5e1" stroke-width="2.2" />
        <circle cx="74" cy="12" r="2.5" fill="#0f172a" stroke="${c2}" stroke-width="1.2" />
        <path d="M71,18L71,23M77,18L77,23" stroke="#94a3b8" stroke-width="2.4" />
        ${charmName.includes('whisker') ? `
          <path d="M59,31L58,20L68,26M89,31L90,20L80,26" fill="${c2}" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round" />
        ` : ''}
        <path d="M74,22L92,27L96,41L90,57L74,64L58,57L52,41L56,27Z" fill="#0f172a" opacity=".65" />
        <path d="M74,20L91,26L95,40L89,56L74,62L59,56L53,40L57,26Z" fill="url(#${patId})" stroke="#e2e8f0" stroke-width="1.8" />
        <path d="M74,20L91,26L95,40L89,56L74,62L59,56L53,40L57,26Z" fill="url(#${shineId})" />
        <path d="M74,24L87,29L90,40L85,52L74,57L63,52L58,40L61,29Z" fill="none" stroke="#fff" stroke-width=".8" opacity=".72" />
        ${charmName.includes('cap gun') || charmName.includes('pocket awp') || charmName.includes('die-cast') ? `
          <path d="M61,40L65,37L78,37L81,34L86,34L86,38L91,38L91,41L84,41L82,46L78,46L79,41L72,41L70,46L66,46L68,41L61,42Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1" />
          <circle cx="67" cy="39" r="1" fill="${c2}" /><path d="M82,35L88,35" stroke="${c2}" stroke-width="1.2" />
        ` : charmName.includes('knife') ? `
          <path d="M62,43L74,35L89,30L82,43L68,48Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1" />
          <path d="M61,45L69,43L72,49L64,52Z" fill="#334155" stroke="#0f172a" stroke-width=".8" />
          <path d="M76,39L85,35" stroke="${c2}" stroke-width="1" />
        ` : `
          <ellipse cx="67" cy="39" rx="4" ry="5" fill="#f8fafc" />
          <ellipse cx="81" cy="39" rx="4" ry="5" fill="#f8fafc" />
          <circle cx="68" cy="40" r="1.7" fill="#0f172a" />
          <circle cx="80" cy="40" r="1.7" fill="#0f172a" />
          <path d="M71,47L74,49L77,47M67,53Q74,57 81,53" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" />
        `}
        <circle cx="56" cy="41" r="1.8" fill="#cbd5e1" /><circle cx="92" cy="41" r="1.8" fill="#cbd5e1" />
        <path d="M64,58L74,61L84,58" fill="none" stroke="${c2}" stroke-width="1" opacity=".9" />
      `;
      break;
    case 'ak47':
      shape = `
        <path d="M5,44 L33,41 L35,52 L5,57 Z" fill="#5c2408" stroke="#090d16" stroke-width="1.5"/>
        <line x1="11" y1="45" x2="11" y2="55" stroke="#2d1003" stroke-width="1.5"/>
        <path d="M33,41 L41,33 L86,33 L91,29 L122,29 L122,36 L97,36 L91,41 L33,41 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M33,41 L41,33 L86,33 L91,29 L122,29 L122,36 L97,36 L91,41 L33,41 Z" fill="url(#${shineId})"/>
        <rect x="52" y="35" width="22" height="3.2" rx="1" fill="#0f172a" opacity="0.85"/>
        <path d="M72,41 L83,41 Q87,54 92,64 L81,66 Q75,54 72,41 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.5"/>
        <path d="M47,41 L55,41 L50,57 L41,57 Z" fill="#1e293b" stroke="#090d16" stroke-width="1.4"/>
        <rect x="122" y="31" width="21" height="3.2" fill="#64748b" stroke="#090d16" stroke-width="1"/>
        <path d="M134,31 L136,26 L138,31 Z" fill="#94a3b8"/>
        <path d="M38,35 L84,35 M39,38 L47,38 M77,38 L87,38" fill="none" stroke="#ffffff" stroke-width="0.65" opacity="0.7"/>
        <path d="M74,43 Q80,51 86,61 M78,44 Q83,51 88,59" fill="none" stroke="#cbd5e1" stroke-width="0.7" opacity="0.55"/>
        <circle cx="39" cy="39" r="1.2" fill="#cbd5e1"/><circle cx="88" cy="34" r="1.1" fill="#cbd5e1"/>
        <path d="M124,36 L142,36" stroke="#e2e8f0" stroke-width="0.7" opacity="0.8"/>
      `;
      break;
    case 'galil':
      shape = `
        <path d="M5,43 L29,41 L38,48 L35,56 L7,57 Z" fill="#334155" stroke="#090d16" stroke-width="1.5"/>
        <path d="M30,40 L42,34 L92,34 L100,30 L123,30 L123,37 L104,38 L96,44 L71,44 L75,56 L65,59 L59,44 L46,44 L42,56 L33,56 L36,45 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M30,40 L42,34 L92,34 L100,30 L123,30 L123,37 L104,38 L96,44 L71,44 L75,56 L65,59 L59,44 L46,44 L42,56 L33,56 L36,45 Z" fill="url(#${shineId})"/>
        <path d="M123,32H144V35H123Z" fill="#64748b" stroke="#090d16" stroke-width="1"/>
        <path d="M52,44 Q54,54 58,64 L67,64 L64,44 Z" fill="#1e293b" stroke="#090d16" stroke-width="1.2"/>
        <path d="M43,35H93M46,38H58M74,38H96M125,32H141" stroke="#fff" stroke-width=".75" opacity=".72"/>
        <path d="M49,32V37M54,32V37M59,32V37M64,32V37M69,32V37M74,32V37" stroke="#0f172a" stroke-width="1"/>
        <circle cx="39" cy="41" r="1.3" fill="#cbd5e1"/><circle cx="99" cy="36" r="1.3" fill="#cbd5e1"/>
      `;
      break;
    case 'bullpup':
      shape = `
        <path d="M5,32 L30,30 L38,35 L38,50 L29,55 L8,53 L5,47 Z" fill="#334155" stroke="#090d16" stroke-width="1.6"/>
        <path d="M27,32 L45,29 L93,29 L102,32 L119,32 L119,38 L143,38 L143,42 L118,42 L107,45 L92,45 L88,51 L78,51 L78,44 L60,44 L58,57 L48,59 L46,44 L35,45 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M27,32 L45,29 L93,29 L102,32 L119,32 L119,38 L143,38 L143,42 L118,42 L107,45 L92,45 L88,51 L78,51 L78,44 L60,44 L58,57 L48,59 L46,44 L35,45 Z" fill="url(#${shineId})"/>
        <path d="M54,44 L55,61 L66,64 L73,45 Z" fill="#111827" stroke="#090d16" stroke-width="1.2"/>
        <rect x="50" y="23" width="38" height="5" rx="1.5" fill="#0f172a" stroke="#64748b" stroke-width="1"/>
        <path d="M57,24H82M37,35H43M38,40H43M38,45H43M93,31H116M122,39H141" stroke="#fff" stroke-width=".75" opacity=".76"/>
        <path d="M98,34V42M103,34V42M108,34V42M113,34V42" stroke="#0f172a" stroke-width="1"/>
        <circle cx="43" cy="38" r="1.2" fill="#cbd5e1"/><circle cx="96" cy="39" r="1.2" fill="#cbd5e1"/>
      `;
      break;
    case 'compact-rifle':
      shape = `
        <path d="M5,41 L30,40 L39,46 L36,55 L8,57 Z" fill="#334155" stroke="#090d16" stroke-width="1.5"/>
        <path d="M30,39 L42,32 L85,32 L94,29 L117,29 L117,36 L100,37 L92,43 L75,43 L78,53 L68,56 L63,43 L48,43 L43,55 L34,55 L37,44 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M30,39 L42,32 L85,32 L94,29 L117,29 L117,36 L100,37 L92,43 L75,43 L78,53 L68,56 L63,43 L48,43 L43,55 L34,55 L37,44 Z" fill="url(#${shineId})"/>
        <path d="M117,31H143V35H117Z" fill="#64748b" stroke="#090d16" stroke-width="1"/>
        <path d="M57,43L58,61L68,63L74,44Z" fill="#111827" stroke="#090d16" stroke-width="1.2"/>
        <path d="M43,34H89M46,37H57M76,37H93M119,32H141" stroke="#fff" stroke-width=".75" opacity=".72"/>
        <path d="M49,31V36M54,31V36M59,31V36M64,31V36M69,31V36" stroke="#0f172a" stroke-width="1"/>
        <circle cx="39" cy="41" r="1.3" fill="#cbd5e1"/><circle cx="96" cy="37" r="1.3" fill="#cbd5e1"/>
      `;
      break;
    case 'm4a1s':
    case 'm4a4':
    case 'rifle':
      shape = `
        <path d="M7,43 L34,42 L42,32 L88,32 L94,27 L124,27 L124,35 L102,35 L96,42 L77,42 L82,60 L70,61 L65,42 L49,42 L44,56 L35,56 L39,44 L7,51 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M7,43 L34,42 L42,32 L88,32 L94,27 L124,27 L124,35 L102,35 L96,42 L77,42 L82,60 L70,61 L65,42 L49,42 L44,56 L35,56 L39,44 L7,51 Z" fill="url(#${shineId})"/>
        <line x1="45" y1="30" x2="120" y2="30" stroke="${c2}" stroke-width="2" stroke-dasharray="3,2"/>
        <rect x="124" y="29" width="20" height="5" rx="1.5" fill="#334155" stroke="#090d16" stroke-width="1.2"/>
        <path d="M44,33.5 L88,33.5 L94,28.5 L121,28.5" fill="none" stroke="#ffffff" stroke-width="0.7" opacity="0.7"/>
        <path d="M52,43 L72,43 L78,58 M81,44 L91,41" fill="none" stroke="#0f172a" stroke-width="0.8" opacity="0.68"/>
        <circle cx="39" cy="41" r="1.2" fill="#cbd5e1"/><circle cx="99" cy="38" r="1.2" fill="#cbd5e1"/>
        <path d="M126,30 L141,30 M127,32 L141,32" stroke="#94a3b8" stroke-width="0.65"/>
      `;
      break;
    case 'm249':
      shape = `
        <path d="M5,42 L31,40 L41,33 L98,33 L105,37 L123,37 L123,44 L99,44 L92,48 L44,46 L39,55 L30,55 L34,45 L6,49 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.7"/>
        <path d="M5,42 L31,40 L41,33 L98,33 L105,37 L123,37 L123,44 L99,44 L92,48 L44,46 L39,55 L30,55 L34,45 L6,49 Z" fill="url(#${shineId})"/>
        <rect x="123" y="38.5" width="21" height="3.5" fill="#64748b" stroke="#090d16" stroke-width="1"/>
        <path d="M61,31 L61,23 L92,23 L92,31 M65,25 L88,25" fill="none" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M62,24 L91,24" stroke="${c2}" stroke-width="1.2"/>
        <rect x="70" y="46" width="22" height="14" rx="2" fill="#1e293b" stroke="${c2}" stroke-width="1.2"/>
        <path d="M74,49 L88,49 M74,53 L88,53 M74,57 L88,57" stroke="#cbd5e1" stroke-width="0.8" opacity="0.72"/>
        <path d="M104,45 L99,64 M116,45 L120,64" stroke="#64748b" stroke-width="2.2"/>
        <path d="M95,65 L103,65 M116,65 L124,65" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M43,34 L97,34 M47,37 L58,37 M75,37 L94,37" stroke="#ffffff" stroke-width="0.7" opacity="0.68"/>
        <circle cx="40" cy="41" r="1.2" fill="#cbd5e1"/><circle cx="99" cy="41" r="1.2" fill="#cbd5e1"/>
      `;
      break;
    case 'sawedoff':
      shape = `
        <path d="M8,43 L29,39 L48,39 L59,34 L91,34 L98,39 L112,39 L112,47 L90,47 L83,54 L72,54 L76,46 L54,45 L47,57 L38,57 L41,46 L9,50 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.7"/>
        <path d="M8,43 L29,39 L48,39 L59,34 L91,34 L98,39 L112,39 L112,47 L90,47 L83,54 L72,54 L76,46 L54,45 L47,57 L38,57 L41,46 L9,50 Z" fill="url(#${shineId})"/>
        <rect x="108" y="37" width="31" height="4.5" rx="1" fill="#64748b" stroke="#090d16" stroke-width="1.2"/>
        <rect x="108" y="43.5" width="31" height="4.5" rx="1" fill="#334155" stroke="#090d16" stroke-width="1.2"/>
        <ellipse cx="139" cy="39.2" rx="2" ry="2.7" fill="#020617" stroke="#cbd5e1" stroke-width=".8"/>
        <ellipse cx="139" cy="45.7" rx="2" ry="2.7" fill="#020617" stroke="#cbd5e1" stroke-width=".8"/>
        <circle cx="102" cy="41.5" r="4" fill="#0f172a" stroke="${c2}" stroke-width="1.4"/>
        <path d="M43,40L48,46M47,39L52,45M59,36H88" stroke="#fff" stroke-width=".8" opacity=".7"/>
        <circle cx="65" cy="40" r="1.4" fill="#cbd5e1"/><circle cx="95" cy="42" r="1.4" fill="#cbd5e1"/>
      `;
      break;
    case 'tec9':
      shape = `
        <path d="M17,31 L38,29 L47,24 L90,24 L99,29 L117,29 L117,35 L96,35 L90,41 L68,41 L70,51 L62,53 L58,40 L43,40 L39,53 L30,53 L33,39 L17,40 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.7"/>
        <path d="M17,31 L38,29 L47,24 L90,24 L99,29 L117,29 L117,35 L96,35 L90,41 L68,41 L70,51 L62,53 L58,40 L43,40 L39,53 L30,53 L33,39 L17,40 Z" fill="url(#${shineId})"/>
        <rect x="116" y="30" width="24" height="4" rx="1" fill="#64748b" stroke="#090d16" stroke-width="1"/>
        <path d="M42,27L89,27M47,24L91,24" stroke="#fff" stroke-width=".8" opacity=".7"/>
        <path d="M47,30V36M52,29V36M57,29V36M62,29V36M67,29V36" stroke="#0f172a" stroke-width="1.4"/>
        <path d="M42,40L39,63L49,65L57,41Z" fill="#111827" stroke="${c2}" stroke-width="1.2"/>
        <path d="M41,47L52,49M40,53L50,55M39,59L48,61" stroke="#94a3b8" stroke-width=".8"/>
        <circle cx="93" cy="32" r="2" fill="#cbd5e1"/><circle cx="37" cy="36" r="1.3" fill="#cbd5e1"/>
      `;
      break;
    case 'g3sg1':
      shape = `
        <path d="M5,43 L27,42 L41,36 L93,36 L99,33 L130,33 L130,37 L101,39 L94,45 L52,45 L47,56 L37,56 L41,46 L5,49 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.7"/>
        <path d="M5,43 L27,42 L41,36 L93,36 L99,33 L130,33 L130,37 L101,39 L94,45 L52,45 L47,56 L37,56 L41,46 L5,49 Z" fill="url(#${shineId})"/>
        <rect x="48" y="20" width="42" height="8" rx="3" fill="#111827" stroke="${c2}" stroke-width="1.3"/>
        <rect x="45" y="18" width="7" height="12" rx="2" fill="#334155" stroke="#090d16" stroke-width="1"/>
        <rect x="86" y="18" width="7" height="12" rx="2" fill="#334155" stroke="#090d16" stroke-width="1"/>
        <path d="M53,20H85M53,27H85" stroke="#94a3b8" stroke-width="1"/>
        <path d="M56,28V35M82,28V35M93,39L125,39" stroke="#64748b" stroke-width="2"/>
        <path d="M47,45L54,64L64,63L58,44Z" fill="#111827" stroke="#090d16" stroke-width="1.2"/>
        <path d="M60,37H91M65,40H87" stroke="#fff" stroke-width=".7" opacity=".75"/>
        <circle cx="37" cy="43" r="1.4" fill="#cbd5e1"/><circle cx="97" cy="40" r="1.4" fill="#cbd5e1"/>
      `;
      break;
    case 'scar20':
      shape = `
        <path d="M5,43 L30,41 L40,34 L89,34 L98,30 L130,30 L130,36 L101,39 L95,45 L55,45 L50,56 L40,56 L44,46 L5,50 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.7"/>
        <path d="M5,43 L30,41 L40,34 L89,34 L98,30 L130,30 L130,36 L101,39 L95,45 L55,45 L50,56 L40,56 L44,46 L5,50 Z" fill="url(#${shineId})"/>
        <rect x="48" y="18" width="43" height="8" rx="3" fill="#111827" stroke="${c2}" stroke-width="1.3"/>
        <rect x="45" y="16" width="7" height="12" rx="2" fill="#334155" stroke="#090d16" stroke-width="1"/>
        <rect x="87" y="16" width="7" height="12" rx="2" fill="#334155" stroke="#090d16" stroke-width="1"/>
        <path d="M57,26V34M81,26V34M96,37L129,37" stroke="#64748b" stroke-width="2"/>
        <path d="M50,45L53,63M62,45L59,63M49,63H55M57,63H63" stroke="#cbd5e1" stroke-width="1.5"/>
        <path d="M40,36H90M42,39H83" stroke="#fff" stroke-width=".7" opacity=".72"/>
        <rect x="31" y="39" width="10" height="4" rx="1" fill="#0f172a" stroke="${c2}" stroke-width=".8"/>
        <circle cx="38" cy="43" r="1.3" fill="#cbd5e1"/><circle cx="97" cy="38" r="1.3" fill="#cbd5e1"/>
      `;
      break;
    case 'zeus':
      shape = `
        <path d="M26,20 L82,20 L91,27 L91,39 L78,45 L75,56 L64,56 L61,44 L34,44 L29,38 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.8"/>
        <path d="M26,20 L82,20 L91,27 L91,39 L78,45 L75,56 L64,56 L61,44 L34,44 L29,38 Z" fill="url(#${shineId})"/>
        <path d="M80,25L119,25L139,31L119,37L89,37" fill="none" stroke="#64748b" stroke-width="4" stroke-linejoin="round"/>
        <path d="M117,25L137,31L117,37" fill="none" stroke="${c2}" stroke-width="1.8"/>
        <path d="M38,44L34,63L45,67L55,45Z" fill="#111827" stroke="#090d16" stroke-width="1.5"/>
        <path d="M35,50L50,54M34,56L47,60" stroke="#94a3b8" stroke-width="1"/>
        <rect x="44" y="25" width="28" height="12" rx="3" fill="#090d16" stroke="${c2}" stroke-width="1.2"/>
        <path d="M50,31H66M58,26L54,32L61,32L57,37" fill="none" stroke="#67e8f9" stroke-width="1.5"/>
        <path d="M119,22L124,17M126,23L134,19M121,39L129,44" stroke="#fef08a" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="32" cy="30" r="2" fill="#cbd5e1"/><circle cx="81" cy="29" r="2" fill="#cbd5e1"/>
      `;
      break;
    case 'negev':
      shape = `
        <path d="M5,42 L30,40 L40,33 L98,33 L107,37 L126,37 L126,45 L99,45 L91,50 L46,47 L40,56 L30,56 L34,46 L6,49 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.7"/>
        <path d="M5,42 L30,40 L40,33 L98,33 L107,37 L126,37 L126,45 L99,45 L91,50 L46,47 L40,56 L30,56 L34,46 L6,49 Z" fill="url(#${shineId})"/>
        <rect x="126" y="39" width="17" height="4" fill="#64748b" stroke="#090d16" stroke-width="1"/>
        <path d="M54,32V23H96V33M60,25H91" fill="none" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <rect x="68" y="48" width="25" height="15" rx="2" fill="#1e293b" stroke="${c2}" stroke-width="1.2"/>
        <path d="M72,51H89M72,55H89M72,59H89" stroke="#cbd5e1" stroke-width=".8"/>
        <path d="M102,46L97,64M117,46L122,64M94,65H102M119,65H127" stroke="#64748b" stroke-width="2"/>
        <path d="M43,34H99M45,37H55M76,37H95" stroke="#fff" stroke-width=".7" opacity=".72"/>
        <circle cx="39" cy="41" r="1.3" fill="#cbd5e1"/><circle cx="100" cy="41" r="1.3" fill="#cbd5e1"/>
      `;
      break;
    case 'awp':
    case 'sniper':
      shape = `
        <path d="M5,45 L36,44 L45,35 L92,35 L96,33 L134,33 L134,36 L98,36 L92,43 L54,43 L47,56 L38,56 L41,46 L5,50 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M5,45 L36,44 L45,35 L92,35 L96,33 L134,33 L134,36 L98,36 L92,43 L54,43 L47,56 L38,56 L41,46 L5,50 Z" fill="url(#${shineId})"/>
        <rect x="50" y="20" width="42" height="7.5" rx="3.5" fill="#0f172a" stroke="${c2}" stroke-width="1.5"/>
        <rect x="47" y="19" width="6" height="9.5" rx="1.5" fill="#1e293b" stroke="${c2}" stroke-width="1.2"/>
        <rect x="89" y="18.5" width="7" height="10.5" rx="2" fill="#1e293b" stroke="${c2}" stroke-width="1.2"/>
        <line x1="60" y1="27.5" x2="60" y2="35" stroke="#64748b" stroke-width="2.5"/>
        <line x1="80" y1="27.5" x2="80" y2="35" stroke="#64748b" stroke-width="2.5"/>
        <rect x="133" y="29.5" width="10" height="9" rx="1.5" fill="${c2}" stroke="#090d16" stroke-width="1.2"/>
        <ellipse cx="53" cy="23.7" rx="2.4" ry="3.5" fill="#020617" stroke="#cbd5e1" stroke-width="0.7"/>
        <ellipse cx="88.5" cy="23.7" rx="2.4" ry="3.5" fill="#020617" stroke="#cbd5e1" stroke-width="0.7"/>
        <path d="M53,21.8 L53,25.6 M88.5,21.8 L88.5,25.6" stroke="#38bdf8" stroke-width="0.7" opacity="0.85"/>
        <path d="M42,46 L54,44 L59,43 M99,38 L127,38" fill="none" stroke="#ffffff" stroke-width="0.7" opacity="0.65"/>
        <circle cx="31" cy="47" r="1.1" fill="#cbd5e1"/>
      `;
      break;
    case 'karambit':
      shape = `
        <circle cx="29" cy="32" r="9.5" fill="none" stroke="#1e293b" stroke-width="5"/>
        <circle cx="29" cy="32" r="9.5" fill="none" stroke="${c2}" stroke-width="1.4" stroke-dasharray="4,2"/>
        <path d="M37,35 Q54,31 66,34 C88,37 111,46 126,59 C105,55 82,49 62,43 L36,39 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.7"/>
        <path d="M37,35 Q54,31 66,34 C88,37 111,46 126,59 C105,55 82,49 62,43 L36,39 Z" fill="url(#${shineId})"/>
        <path d="M66,35 C86,38 106,45 121,55" fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.8"/>
        <path d="M71,37 C88,40 105,46 118,53" fill="none" stroke="${c2}" stroke-width="0.65" opacity="0.82"/>
        <path d="M45,36 L62,38 M51,33 L64,35" stroke="#ffffff" stroke-width="0.7" opacity="0.55"/>
        <circle cx="29" cy="32" r="3.1" fill="#64748b" stroke="#cbd5e1" stroke-width="0.6"/>
      `;
      break;
    case 'butterfly':
    case 'bayonet':
    case 'knife':
      shape = `
        <path d="M18,45 L56,41 L58,32 L62,32 L62,50 L58,50 L56,46 L18,51 Z" fill="#1e293b" stroke="#090d16" stroke-width="1.5"/>
        <line x1="26" y1="45" x2="50" y2="43" stroke="${c2}" stroke-width="2" stroke-dasharray="3,2"/>
        <path d="M62,34 L114,34 L134,41 L112,48 L62,48 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M62,34 L114,34 L134,41 L112,48 L62,48 Z" fill="url(#${shineId})"/>
        <line x1="65" y1="46" x2="112" y2="46" stroke="#ffffff" stroke-width="1.3" opacity="0.8"/>
        <path d="M66,36 L112,36 L127,41 L111,43 L66,43 Z" fill="none" stroke="#ffffff" stroke-width="0.7" opacity="0.66"/>
        <path d="M22,43 L51,40 M25,46 L49,44 M33,39 L48,38" stroke="#94a3b8" stroke-width="0.75" opacity="0.72"/>
        <circle cx="57" cy="41" r="1.8" fill="#cbd5e1" stroke="#0f172a" stroke-width="0.5"/>
      `;
      break;
    case 'gloves':
      shape = `
        <path d="M26,24 Q32,13 42,15 L59,20 L67,48 L33,56 L24,40 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M26,24 Q32,13 42,15 L59,20 L67,48 L33,56 L24,40 Z" fill="url(#${shineId})"/>
        <path d="M28,26L27,17Q27,13 30,13Q33,13 33,17L34,25M35,23L34,13Q34,9 37,9Q40,9 40,13L41,23M42,21L42,12Q42,8 45,9Q48,9 48,13L49,24M50,23L51,15Q52,12 55,13Q58,14 57,18L56,28" fill="url(#${patId})" stroke="#0f172a" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M29,16L31,24M36,12L38,22M44,12L45,21M53,16L53,24" stroke="#fff" stroke-width=".7" opacity=".66"/>
        <rect x="33" y="25" width="22" height="6" rx="2" fill="${c2}" stroke="#090d16" stroke-width="1"/>
        <path d="M35,27H53M36,29H52" stroke="#fff" stroke-width=".65" opacity=".65"/>
        <path d="M24,34Q19,36 20,41L28,46L32,41L28,31Z" fill="url(#${patId})" stroke="#0f172a" stroke-width="1"/>
        <path d="M83,22 Q92,13 103,15 L118,26 L109,56 L75,49 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M83,22 Q92,13 103,15 L118,26 L109,56 L75,49 Z" fill="url(#${shineId})"/>
        <path d="M80,28L80,18Q80,14 83,14Q86,14 86,18L86,24M88,23L88,13Q88,9 91,9Q94,9 94,13L94,23M96,23L97,13Q97,9 100,10Q103,11 102,15L102,25M104,26L106,18Q107,15 110,16Q113,17 112,21L109,31" fill="url(#${patId})" stroke="#0f172a" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M82,17L83,25M90,12L91,22M99,13L99,22M108,19L107,27" stroke="#fff" stroke-width=".7" opacity=".66"/>
        <rect x="88" y="25" width="22" height="6" rx="2" fill="${c2}" stroke="#090d16" stroke-width="1"/>
        <path d="M90,27H108M91,29H107" stroke="#fff" stroke-width=".65" opacity=".65"/>
        <path d="M118,34Q123,36 122,41L114,46L110,41L114,31Z" fill="url(#${patId})" stroke="#0f172a" stroke-width="1"/>
        <path d="M28,29 Q37,35 62,32 M29,35 Q39,41 63,38 M30,41 Q40,47 65,44 M84,30 Q98,36 114,32 M81,37 Q96,43 112,39 M79,44 Q94,49 110,46" fill="none" stroke="#ffffff" stroke-width="0.7" opacity="0.58"/>
        <path d="M35,34L37,46M43,34L45,47M51,34L53,47M91,34L93,45M99,34L101,45M107,34L108,43" stroke="#0f172a" stroke-width=".65" stroke-dasharray="1.4 1.5" opacity=".82"/>
        <path d="M35,51 L62,45 M81,45 L107,51" fill="none" stroke="#0f172a" stroke-width="1" opacity="0.52"/>
      `;
      break;
    case 'smg':
    case 'shotgun':
      shape = `
        <path d="M16,41 L35,33 L95,33 L99,37 L122,37 L122,44 L95,44 L87,59 L75,59 L80,44 L54,44 L50,57 L40,57 L43,45 L16,49 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M16,41 L35,33 L95,33 L99,37 L122,37 L122,44 L95,44 L87,59 L75,59 L80,44 L54,44 L50,57 L40,57 L43,45 L16,49 Z" fill="url(#${shineId})"/>
        <rect x="44" y="36" width="38" height="3.5" rx="1" fill="#090d16" opacity="0.65"/>
        <rect x="122" y="38.5" width="12" height="3.5" fill="#64748b"/>
        <path d="M39,34 L92,34 M41,36 L56,36 M61,36 L77,36" stroke="#ffffff" stroke-width="0.65" opacity="0.72"/>
        <path d="M28,42 L36,39 M30,45 L38,42 M97,38 L117,38" stroke="#cbd5e1" stroke-width="0.7" opacity="0.6"/>
        <circle cx="39" cy="41" r="1.2" fill="#cbd5e1"/><circle cx="91" cy="42" r="1.2" fill="#cbd5e1"/>
      `;
      break;
    case 'p90':
      shape = `
        <path d="M5,35 L23,31 L37,33 L42,40 L39,50 L25,55 L8,52 Z" fill="#334155" stroke="#090d16" stroke-width="1.6"/>
        <path d="M24,34 L42,29 L93,30 L106,34 L119,34 L119,40 L142,40 L142,44 L118,44 L109,48 L91,48 L83,54 L69,53 L68,45 L43,45 L40,53 L29,53 L33,44 L24,43 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M24,34 L42,29 L93,30 L106,34 L119,34 L119,40 L142,40 L142,44 L118,44 L109,48 L91,48 L83,54 L69,53 L68,45 L43,45 L40,53 L29,53 L33,44 L24,43 Z" fill="url(#${shineId})"/>
        <path d="M48,21 L96,21 L104,29 L99,33 L45,32 Z" fill="#111827" stroke="#090d16" stroke-width="1.4"/>
        <path d="M54,23H93M50,27H98M46,31H101" stroke="#cbd5e1" stroke-width=".75" opacity=".8"/>
        <path d="M105,35V44M110,36V44M115,36V44M120,40H140" stroke="#fff" stroke-width=".8" opacity=".76"/>
        <path d="M73,45L75,61L86,63L91,47Z" fill="#111827" stroke="#090d16" stroke-width="1.2"/>
        <circle cx="41" cy="39" r="1.3" fill="#cbd5e1"/><circle cx="104" cy="40" r="1.3" fill="#cbd5e1"/>
      `;
      break;
    case 'deagle':
      shape = `
        <path d="M16,33 L37,31 L46,25 L105,25 L116,29 L126,29 L126,36 L113,38 L105,43 L80,43 L73,58 L60,58 L62,42 L45,42 L40,54 L30,54 L34,41 L17,40 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.8"/>
        <path d="M16,33 L37,31 L46,25 L105,25 L116,29 L126,29 L126,36 L113,38 L105,43 L80,43 L73,58 L60,58 L62,42 L45,42 L40,54 L30,54 L34,41 L17,40 Z" fill="url(#${shineId})"/>
        <rect x="125" y="30" width="17" height="5" rx="1" fill="#64748b" stroke="#090d16" stroke-width="1.2"/>
        <path d="M47,26L104,26M50,29L98,29M110,31H122" stroke="#fff" stroke-width=".8" opacity=".76"/>
        <path d="M45,33V39M51,32V39M57,32V39M63,32V39M69,32V39M75,32V39" stroke="#0f172a" stroke-width="1.3"/>
        <path d="M53,44Q58,55 64,55M81,42L89,39" fill="none" stroke="#cbd5e1" stroke-width=".8"/>
        <circle cx="40" cy="36" r="1.4" fill="#cbd5e1"/><circle cx="105" cy="34" r="1.4" fill="#cbd5e1"/>
      `;
      break;
    case 'revolver':
      shape = `
        <path d="M18,31 L38,29 L47,24 L92,24 L101,28 L114,28 L114,35 L102,37 L96,42 L77,42 L72,57 L58,57 L61,41 L45,41 L40,53 L30,53 L34,40 L18,39 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.8"/>
        <path d="M18,31 L38,29 L47,24 L92,24 L101,28 L114,28 L114,35 L102,37 L96,42 L77,42 L72,57 L58,57 L61,41 L45,41 L40,53 L30,53 L34,40 L18,39 Z" fill="url(#${shineId})"/>
        <rect x="113" y="29" width="28" height="5" rx="1" fill="#64748b" stroke="#090d16" stroke-width="1.2"/>
        <circle cx="80" cy="38" r="8" fill="#334155" stroke="#cbd5e1" stroke-width="1.2"/>
        <circle cx="80" cy="38" r="4.3" fill="#0f172a" stroke="${c2}" stroke-width=".8"/>
        <path d="M42,25L92,25M46,28H90M116,30H138" stroke="#fff" stroke-width=".75" opacity=".75"/>
        <path d="M51,43L55,56M61,44L63,56M48,34L41,31L36,34" fill="none" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="38" cy="36" r="1.3" fill="#cbd5e1"/><circle cx="99" cy="33" r="1.3" fill="#cbd5e1"/>
      `;
      break;
    case 'usps':
      shape = `
        <path d="M23,33 L42,31 L49,26 L99,26 L108,30 L118,30 L118,37 L103,39 L97,43 L79,43 L73,56 L61,56 L63,42 L48,42 L43,54 L34,54 L37,41 L23,40 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.7"/>
        <path d="M23,33 L42,31 L49,26 L99,26 L108,30 L118,30 L118,37 L103,39 L97,43 L79,43 L73,56 L61,56 L63,42 L48,42 L43,54 L34,54 L37,41 L23,40 Z" fill="url(#${shineId})"/>
        <rect x="114" y="31" width="28" height="5" rx="2" fill="#334155" stroke="#090d16" stroke-width="1.2"/>
        <rect x="138" y="31.8" width="4" height="3.3" fill="#020617"/>
        <path d="M49,27H97M52,30H102M117,32H137" stroke="#fff" stroke-width=".75" opacity=".72"/>
        <path d="M52,32V38M57,32V38M62,32V38M67,32V38M72,32V38" stroke="#0f172a" stroke-width="1"/>
        <path d="M53,43L56,58L65,59L70,43" fill="#111827" stroke="${c2}" stroke-width="1.1"/>
        <path d="M55,48L67,50M54,53L65,55" stroke="#94a3b8" stroke-width=".75"/>
        <circle cx="43" cy="37" r="1.3" fill="#cbd5e1"/><circle cx="105" cy="35" r="1.3" fill="#cbd5e1"/>
      `;
      break;
    default:
      shape = `
        <path d="M32,23 L103,23 L109,35 L68,35 L61,60 L44,60 L50,36 L32,35 Z" fill="url(#${patId})" stroke="#090d16" stroke-width="1.6"/>
        <path d="M32,23 L103,23 L109,35 L68,35 L61,60 L44,60 L50,36 L32,35 Z" fill="url(#${shineId})"/>
        <rect x="40" y="26" width="58" height="4" rx="1" fill="${c2}" opacity="0.9"/>
        <rect x="64" y="25" width="14" height="3.5" fill="#090d16"/>
        <path d="M43,24 L99,24 M48,33 L65,33 M81,33 L103,33" stroke="#ffffff" stroke-width="0.7" opacity="0.68"/>
        <path d="M43,27 L43,32 M46,27 L46,32 M49,27 L49,31" stroke="#0f172a" stroke-width="0.75" opacity="0.8"/>
        <circle cx="86" cy="34" r="1.4" fill="#cbd5e1"/><circle cx="92" cy="34" r="1.4" fill="#cbd5e1"/>
      `;
      break;
  }

  return `<svg viewBox="0 0 148 72" xmlns="http://www.w3.org/2000/svg">${defs}${shape}</svg>`;
}

// === 3. БАЗА ДАНИХ КЕЙСІВ ТА КАПСУЛ (ЖОРСТКИЙ РЕБАЛАНС ЦІН І ШАНСІВ ~68% RTP) ===
const CASES_DATA = [
  // КАПСУЛИ ТА БРЕЛОКИ (6 шт.)
  {
    id: 'capsule-majors', name: 'Copenhagen Holo Capsule', cat: 'capsules', boxStyle: 'capsule', tag: 'Наклейки', price: 2.20, bc1: '#0284c7', bc2: '#38bdf8', emblem: '🏷️',
    items: [
      { weapon: 'Наклейка', skin: 'NAVI (Paper)', price: 0.45, rarity: 'blue', rarityName: 'Вищого класу', type: 'sticker', c1: '#eab308', c2: '#1e293b', pattern: 'stripe', weight: 52 },
      { weapon: 'Наклейка', skin: 'FaZe Clan (Paper)', price: 0.55, rarity: 'blue', rarityName: 'Вищого класу', type: 'sticker', c1: '#dc2626', c2: '#18181b', pattern: 'stripe', weight: 32 },
      { weapon: 'Наклейка', skin: 'G2 Esports (Glitter)', price: 1.80, rarity: 'purple', rarityName: 'Примітне', type: 'sticker', c1: '#dc2626', c2: '#f8fafc', pattern: 'hex', weight: 11 },
      { weapon: 'Наклейка', skin: 'Team Spirit (Holo)', price: 11.50, rarity: 'pink', rarityName: 'Екзотичне', type: 'sticker', c1: '#0284c7', c2: '#38bdf8', pattern: 'fade', weight: 3.4 },
      { weapon: 'Наклейка', skin: 'NAVI (Holo)', price: 28.00, rarity: 'pink', rarityName: 'Екзотичне', type: 'sticker', c1: '#facc15', c2: '#f97316', pattern: 'fade', weight: 1.3 },
      { weapon: 'Наклейка', skin: 'Crown (Foil)', price: 240.00, rarity: 'gold', rarityName: 'Контрабанда', type: 'sticker', c1: '#ca8a04', c2: '#fef08a', pattern: 'hex', weight: 0.3 }
    ]
  },
  {
    id: 'capsule-stockholm', name: 'Stockholm 2021 Contenders', cat: 'capsules', boxStyle: 'capsule', tag: 'Holo Стікери', price: 4.50, bc1: '#0d9488', bc2: '#5eead4', emblem: '🌟',
    items: [
      { weapon: 'Наклейка', skin: 'MOUZ (Paper)', price: 0.75, rarity: 'blue', rarityName: 'Вищого класу', type: 'sticker', c1: '#dc2626', c2: '#f8fafc', pattern: 'stripe', weight: 52 },
      { weapon: 'Наклейка', skin: 'Heroic (Paper)', price: 0.85, rarity: 'blue', rarityName: 'Вищого класу', type: 'sticker', c1: '#b91c1c', c2: '#fbbf24', pattern: 'stripe', weight: 32 },
      { weapon: 'Наклейка', skin: 'FURIA (Holo)', price: 6.50, rarity: 'purple', rarityName: 'Примітне', type: 'sticker', c1: '#18181b', c2: '#38bdf8', pattern: 'fade', weight: 11 },
      { weapon: 'Наклейка', skin: 'Virtus.Pro (Holo)', price: 19.00, rarity: 'pink', rarityName: 'Екзотичне', type: 'sticker', c1: '#ea580c', c2: '#a855f7', pattern: 'fade', weight: 3.4 },
      { weapon: 'Наклейка', skin: 'MOUZ (Holo)', price: 72.00, rarity: 'red', rarityName: 'Таємне', type: 'sticker', c1: '#ef4444', c2: '#facc15', pattern: 'fade', weight: 1.3 },
      { weapon: 'Наклейка', skin: 'DickStacy (Gold)', price: 185.00, rarity: 'gold', rarityName: 'Легендарне', type: 'sticker', c1: '#ca8a04', c2: '#fef08a', pattern: 'hex', weight: 0.3 }
    ]
  },
  {
    id: 'capsule-paris', name: 'Paris 2023 Legends Glitter', cat: 'capsules', boxStyle: 'capsule', tag: 'Париж 2023', price: 5.50, bc1: '#1d4ed8', bc2: '#f43f5e', emblem: '🗼',
    items: [
      { weapon: 'Наклейка', skin: 'Vitality (Paper)', price: 0.80, rarity: 'blue', rarityName: 'Вищого класу', type: 'sticker', c1: '#facc15', c2: '#18181b', pattern: 'stripe', weight: 54 },
      { weapon: 'Наклейка', skin: 'GamerLegion (Glitter)', price: 2.40, rarity: 'purple', rarityName: 'Примітне', type: 'sticker', c1: '#0284c7', c2: '#f8fafc', pattern: 'hex', weight: 30 },
      { weapon: 'Наклейка', skin: 'Monte (Holo)', price: 12.50, rarity: 'pink', rarityName: 'Екзотичне', type: 'sticker', c1: '#eab308', c2: '#38bdf8', pattern: 'fade', weight: 12 },
      { weapon: 'Наклейка', skin: 'Vitality (Holo)', price: 34.00, rarity: 'red', rarityName: 'Таємне', type: 'sticker', c1: '#facc15', c2: '#f97316', pattern: 'fade', weight: 3.4 },
      { weapon: 'Наклейка', skin: 'ZywOo (Gold)', price: 165.00, rarity: 'gold', rarityName: 'Легендарне', type: 'sticker', c1: '#ca8a04', c2: '#fef08a', pattern: 'hex', weight: 0.6 }
    ]
  },
  {
    id: 'capsule-katowice', name: 'Katowice 2014 Legend Capsule', cat: 'capsules', boxStyle: 'capsule', tag: 'Легенди Holo', price: 95.00, bc1: '#7e22ce', bc2: '#ec4899', emblem: '💎',
    items: [
      { weapon: 'Наклейка', skin: 'Virtus.Pro (Paper)', price: 8.50, rarity: 'blue', rarityName: 'Вищого класу', type: 'sticker', c1: '#ea580c', c2: '#f8fafc', pattern: 'stripe', weight: 52 },
      { weapon: 'Наклейка', skin: 'Ninjas in Pyjamas (Paper)', price: 11.00, rarity: 'blue', rarityName: 'Вищого класу', type: 'sticker', c1: '#a16207', c2: '#fde047', pattern: 'stripe', weight: 32 },
      { weapon: 'Наклейка', skin: 'Fnatic (Holo)', price: 48.00, rarity: 'purple', rarityName: 'Примітне', type: 'sticker', c1: '#f97316', c2: '#18181b', pattern: 'fade', weight: 11 },
      { weapon: 'Наклейка', skin: 'Reason Gaming (Holo)', price: 260.00, rarity: 'pink', rarityName: 'Екзотичне', type: 'sticker', c1: '#dc2626', c2: '#facc15', pattern: 'fade', weight: 3.4 },
      { weapon: 'Наклейка', skin: 'Titan (Holo)', price: 1450.00, rarity: 'red', rarityName: 'Таємне', type: 'sticker', c1: '#1d4ed8', c2: '#38bdf8', pattern: 'fade', weight: 1.3 },
      { weapon: 'Наклейка', skin: 'iBUYPOWER (Holo)', price: 2200.00, rarity: 'gold', rarityName: 'Легендарне', type: 'sticker', c1: '#991b1b', c2: '#f43f5e', pattern: 'fade', weight: 0.3 }
    ]
  },
  {
    id: 'charms-missing-link', name: 'Missing Link Charms', cat: 'capsules', boxStyle: 'capsule', tag: 'Брелоки CS2', price: 4.50, bc1: '#db2777', bc2: '#facc15', emblem: '🧿',
    items: [
      { weapon: 'Брелок', skin: 'Lil\' Whiskers', price: 0.90, rarity: 'blue', rarityName: 'Вищого класу', type: 'charm', c1: '#f97316', c2: '#fef08a', pattern: 'stripe', weight: 52 },
      { weapon: 'Брелок', skin: 'Lil\' Ava', price: 1.25, rarity: 'blue', rarityName: 'Вищого класу', type: 'charm', c1: '#2563eb', c2: '#93c5fd', pattern: 'stripe', weight: 32 },
      { weapon: 'Брелок', skin: 'Pocket AWP', price: 4.10, rarity: 'purple', rarityName: 'Примітне', type: 'charm', c1: '#15803d', c2: '#a3e635', pattern: 'camo', weight: 11 },
      { weapon: 'Брелок', skin: 'Hot Howl', price: 16.50, rarity: 'pink', rarityName: 'Екзотичне', type: 'charm', c1: '#dc2626', c2: '#facc15', pattern: 'tiger', weight: 3.4 },
      { weapon: 'Брелок', skin: 'Semi-Precious', price: 48.00, rarity: 'red', rarityName: 'Таємне', type: 'charm', c1: '#0284c7', c2: '#38bdf8', pattern: 'fade', weight: 1.3 },
      { weapon: 'Брелок', skin: 'Baby Karat T (Gold)', price: 145.00, rarity: 'gold', rarityName: 'Рідкісний брелок', type: 'charm', c1: '#eab308', c2: '#fef9c3', pattern: 'hex', weight: 0.3 }
    ]
  },
  {
    id: 'charms-small-arms', name: 'Small Arms Gun Buddies', cat: 'capsules', boxStyle: 'capsule', tag: 'Міні-зброя', price: 5.20, bc1: '#2563eb', bc2: '#38bdf8', emblem: '🔫',
    items: [
      { weapon: 'Брелок', skin: 'Lil\' Cap Gun', price: 1.10, rarity: 'blue', rarityName: 'Вищого класу', type: 'charm', c1: '#64748b', c2: '#f97316', pattern: 'stripe', weight: 52 },
      { weapon: 'Брелок', skin: 'Backsplash', price: 1.60, rarity: 'blue', rarityName: 'Вищого класу', type: 'charm', c1: '#0284c7', c2: '#facc15', pattern: 'camo', weight: 32 },
      { weapon: 'Брелок', skin: 'Whittle Knife', price: 5.20, rarity: 'purple', rarityName: 'Примітне', type: 'charm', c1: '#78350f', c2: '#d97706', pattern: 'stripe', weight: 11 },
      { weapon: 'Брелок', skin: 'Die-cast AK', price: 19.00, rarity: 'pink', rarityName: 'Екзотичне', type: 'charm', c1: '#dc2626', c2: '#f472b6', pattern: 'fade', weight: 3.4 },
      { weapon: 'Брелок', skin: 'Titeenium AWP', price: 54.00, rarity: 'red', rarityName: 'Таємне', type: 'charm', c1: '#1d4ed8', c2: '#38bdf8', pattern: 'hex', weight: 1.3 },
      { weapon: 'Брелок', skin: 'Baby Karat CT (Gold)', price: 165.00, rarity: 'gold', rarityName: 'Рідкісний брелок', type: 'charm', c1: '#f59e0b', c2: '#fef08a', pattern: 'hex', weight: 0.3 }
    ]
  },

  // БЮДЖЕТНІ КЕЙСИ (8 шт., 120–1 450 pts)
  {
    id: 'starter-eco', name: 'Starter Eco Box', cat: 'budget', tag: 'Старт', price: 1.20, bc1: '#475569', bc2: '#94a3b8', emblem: '📦',
    items: [
      { weapon: 'P250', skin: 'Sand Dune', price: 0.20, rarity: 'blue', rarityName: 'Армійське', type: 'pistol', c1: '#78716c', c2: '#d6d3d1', pattern: 'camo', weight: 52 },
      { weapon: 'MP9', skin: 'Storm', price: 0.32, rarity: 'blue', rarityName: 'Армійське', type: 'smg', c1: '#334155', c2: '#94a3b8', pattern: 'camo', weight: 32 },
      { weapon: 'Glock-18', skin: 'Bunsen Burner', price: 1.50, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#0f172a', c2: '#0ea5e9', pattern: 'stripe', weight: 11.5 },
      { weapon: 'AK-47', skin: 'Safari Mesh', price: 3.60, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#57534e', c2: '#a8a29e', pattern: 'camo', weight: 3.5 },
      { weapon: 'AWP', skin: 'Worm God', price: 10.50, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#f8fafc', c2: '#65a30d', pattern: 'hex', weight: 1.0 }
    ]
  },
  {
    id: 'pistol-rush', name: 'Pistol Round Box', cat: 'budget', tag: 'Пістолети', price: 2.80, bc1: '#0284c7', bc2: '#38bdf8', emblem: '🔫',
    items: [
      { weapon: 'P2000', skin: 'Gnarled', price: 0.40, rarity: 'blue', rarityName: 'Армійське', type: 'pistol', c1: '#1e1b4b', c2: '#a855f7', pattern: 'stripe', weight: 52 },
      { weapon: 'CZ75-Auto', skin: 'Imprint', price: 0.65, rarity: 'blue', rarityName: 'Армійське', type: 'pistol', c1: '#334155', c2: '#cbd5e1', pattern: 'hex', weight: 32 },
      { weapon: 'USP-S', skin: 'Cortex', price: 3.90, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#1e293b', c2: '#f472b6', pattern: 'stripe', weight: 11.5 },
      { weapon: 'Glock-18', skin: 'Water Elemental', price: 9.20, rarity: 'pink', rarityName: 'Засекречене', type: 'pistol', c1: '#dc2626', c2: '#38bdf8', pattern: 'fade', weight: 3.5 },
      { weapon: 'Desert Eagle', skin: 'Code Red', price: 36.00, rarity: 'red', rarityName: 'Таємне', type: 'pistol', c1: '#dc2626', c2: '#f8fafc', pattern: 'stripe', weight: 1.0 }
    ]
  },
  {
    id: 'smg-rusher', name: 'SMG Eco Rush Case', cat: 'budget', tag: 'Пістолети-кулемети', price: 3.60, bc1: '#0f766e', bc2: '#2dd4bf', emblem: '💨',
    items: [
      { weapon: 'MP5-SD', skin: 'Lab Rats', price: 0.55, rarity: 'blue', rarityName: 'Армійське', type: 'smg', c1: '#1e293b', c2: '#ef4444', pattern: 'hex', weight: 52 },
      { weapon: 'UMP-45', skin: 'Primal Saber', price: 1.95, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#090d16', c2: '#38bdf8', pattern: 'tiger', weight: 32 },
      { weapon: 'MAC-10', skin: 'Disco Tech', price: 5.40, rarity: 'pink', rarityName: 'Засекречене', type: 'smg', c1: '#ec4899', c2: '#22d3ee', pattern: 'fade', weight: 11.5 },
      { weapon: 'MP9', skin: 'Mount Fuji', price: 11.80, rarity: 'pink', rarityName: 'Засекречене', type: 'smg', c1: '#f8fafc', c2: '#f472b6', pattern: 'stripe', weight: 3.5 },
      { weapon: 'P90', skin: 'Death by Kitty', price: 48.00, rarity: 'red', rarityName: 'Таємне', type: 'smg', c1: '#db2777', c2: '#facc15', pattern: 'tiger', weight: 1.0 }
    ]
  },
  {
    id: 'shadow-case', name: 'Shadow & Falchion Box', cat: 'budget', tag: 'Тіньові ножі', price: 11.50, bc1: '#312e81', bc2: '#818cf8', emblem: '🗡️',
    items: [
      { weapon: 'Dual Berettas', skin: 'Dualing Dragons', price: 0.85, rarity: 'blue', rarityName: 'Армійське', type: 'pistol', c1: '#18181b', c2: '#dc2626', pattern: 'tiger', weight: 58 },
      { weapon: 'AK-47', skin: 'Frontside Misty', price: 12.50, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#090d16', c2: '#38bdf8', pattern: 'stripe', weight: 28 },
      { weapon: 'M4A1-S', skin: 'Golden Coil', price: 34.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#090d16', c2: '#eab308', pattern: 'tiger', weight: 10 },
      { weapon: 'USP-S', skin: 'Kill Confirmed', price: 58.00, rarity: 'red', rarityName: 'Таємне', type: 'pistol', c1: '#991b1b', c2: '#facc15', pattern: 'hex', weight: 3.6 },
      { weapon: '★ Shadow Daggers', skin: 'Fade', price: 240.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 0.4 }
    ]
  },
  {
    id: 'danger-zone', name: 'Danger Zone Case', cat: 'budget', tag: 'Виживання', price: 12.00, bc1: '#b45309', bc2: '#f59e0b', emblem: '☢️',
    items: [
      { weapon: 'MP9', skin: 'Modest Threat', price: 0.70, rarity: 'blue', rarityName: 'Армійське', type: 'smg', c1: '#27272a', c2: '#dc2626', pattern: 'stripe', weight: 55 },
      { weapon: 'USP-S', skin: 'Flashback', price: 1.60, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#15803d', c2: '#facc15', pattern: 'camo', weight: 30 },
      { weapon: 'Desert Eagle', skin: 'Mecha Industries', price: 8.50, rarity: 'pink', rarityName: 'Засекречене', type: 'pistol', c1: '#f8fafc', c2: '#ef4444', pattern: 'hex', weight: 10.5 },
      { weapon: 'AK-47', skin: 'Asiimov', price: 46.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#ffffff', c2: '#f97316', pattern: 'stripe', weight: 4.1 },
      { weapon: '★ Talon Knife', skin: 'Fade', price: 860.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 0.4 }
    ]
  },
  {
    id: 'fracture', name: 'Fracture Case', cat: 'budget', tag: 'Хіт', price: 11.00, bc1: '#b91c1c', bc2: '#f97316', emblem: '💥',
    items: [
      { weapon: 'PP-Bizon', skin: 'Runic', price: 0.65, rarity: 'blue', rarityName: 'Армійське', type: 'smg', c1: '#1c1917', c2: '#ea580c', pattern: 'hex', weight: 52 },
      { weapon: 'SG 553', skin: 'Ol\' Rusty', price: 0.85, rarity: 'blue', rarityName: 'Армійське', type: 'rifle', c1: '#78350f', c2: '#d97706', pattern: 'camo', weight: 32 },
      { weapon: 'Glock-18', skin: 'Vogue', price: 4.80, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#be185d', c2: '#fde047', pattern: 'stripe', weight: 11.2 },
      { weapon: 'AK-47', skin: 'Legion of Anubis', price: 19.50, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#b45309', c2: '#fef08a', pattern: 'hex', weight: 3.2 },
      { weapon: 'Desert Eagle', skin: 'Printstream', price: 48.00, rarity: 'red', rarityName: 'Таємне', type: 'pistol', c1: '#ffffff', c2: '#94a3b8', pattern: 'hex', weight: 1.2 },
      { weapon: '★ Skeleton Knife', skin: 'Crimson Web', price: 720.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#991b1b', c2: '#18181b', pattern: 'hex', weight: 0.2 }
    ]
  },
  {
    id: 'recoil-case', name: 'Recoil Case', cat: 'budget', tag: 'Зміїний', price: 9.50, bc1: '#15803d', bc2: '#84cc16', emblem: '🐍',
    items: [
      { weapon: 'Negev', skin: 'Drop Me', price: 0.60, rarity: 'blue', rarityName: 'Армійське', type: 'machinegun', c1: '#334155', c2: '#facc15', pattern: 'stripe', weight: 52 },
      { weapon: 'M4A4', skin: 'Poly Mag', price: 1.40, rarity: 'blue', rarityName: 'Армійське', type: 'rifle', c1: '#3f6212', c2: '#a3e635', pattern: 'camo', weight: 32 },
      { weapon: 'R8 Revolver', skin: 'Crazy 8', price: 3.60, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#7e22ce', c2: '#f472b6', pattern: 'hex', weight: 11.2 },
      { weapon: 'AK-47', skin: 'Ice Coaled', price: 17.50, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#0284c7', c2: '#10b981', pattern: 'fade', weight: 3.2 },
      { weapon: 'AWP', skin: 'Chromatic Aberration', price: 31.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#18181b', c2: '#ec4899', pattern: 'stripe', weight: 1.2 },
      { weapon: '★ Broken Fang Gloves', skin: 'Jade', price: 440.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#047857', c2: '#e2e8f0', pattern: 'hex', weight: 0.2 }
    ]
  },
  {
    id: 'snakebite-case', name: 'Snakebite Case', cat: 'budget', tag: 'Укус змії', price: 14.50, bc1: '#4d7c0f', bc2: '#facc15', emblem: '🦂',
    items: [
      { weapon: 'Nova', skin: 'Windblown', price: 0.70, rarity: 'blue', rarityName: 'Армійське', type: 'shotgun', c1: '#0f172a', c2: '#38bdf8', pattern: 'stripe', weight: 55 },
      { weapon: 'MP9', skin: 'Food Chain', price: 3.20, rarity: 'pink', rarityName: 'Засекречене', type: 'smg', c1: '#ec4899', c2: '#facc15', pattern: 'tiger', weight: 30 },
      { weapon: 'Galil AR', skin: 'Chromatic Aberration', price: 6.80, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#18181b', c2: '#a855f7', pattern: 'stripe', weight: 10.6 },
      { weapon: 'USP-S', skin: 'The Traitor', price: 39.00, rarity: 'red', rarityName: 'Таємне', type: 'pistol', c1: '#991b1b', c2: '#facc15', pattern: 'hex', weight: 4.1 },
      { weapon: '★ Sport Gloves', skin: 'Slingshot', price: 1480.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#dc2626', c2: '#f8fafc', pattern: 'stripe', weight: 0.3 }
    ]
  },

  // КЛАСИЧНІ КЕЙСИ (12 шт., 1 400–8 500 pts та перебалансовані шанси)
  {
    id: 'kilowatt', name: 'Kilowatt Case', cat: 'classic', tag: 'CS2 Новинка', price: 14.00, bc1: '#d97706', bc2: '#facc15', emblem: '⚡',
    items: [
      { weapon: 'Nova', skin: 'Dark Sigil', price: 0.90, rarity: 'blue', rarityName: 'Армійське', type: 'shotgun', c1: '#334155', c2: '#64748b', pattern: 'hex', weight: 52 },
      { weapon: 'UMP-45', skin: 'Motorized', price: 1.25, rarity: 'blue', rarityName: 'Армійське', type: 'smg', c1: '#475569', c2: '#f97316', pattern: 'stripe', weight: 32 },
      { weapon: 'MP7', skin: 'Just Smile', price: 4.10, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#7e22ce', c2: '#facc15', pattern: 'hex', weight: 11.2 },
      { weapon: 'M4A1-S', skin: 'Black Lotus', price: 21.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#4c1d95', c2: '#ec4899', pattern: 'stripe', weight: 3.3 },
      { weapon: 'AK-47', skin: 'Inheritance', price: 98.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#f8fafc', c2: '#2563eb', pattern: 'hex', weight: 1.2 },
      { weapon: '★ Kukri Knife', skin: 'Fade', price: 640.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#f43f5e', c2: '#facc15', pattern: 'fade', weight: 0.3 }
    ]
  },
  {
    id: 'gallery-case', name: 'Gallery Armory Case', cat: 'classic', tag: 'Арсенал CS2', price: 16.50, bc1: '#0369a1', bc2: '#38bdf8', emblem: '🖼️',
    items: [
      { weapon: 'R8 Revolver', skin: 'Tango', price: 1.05, rarity: 'blue', rarityName: 'Армійське', type: 'pistol', c1: '#dc2626', c2: '#facc15', pattern: 'stripe', weight: 55 },
      { weapon: 'P90', skin: 'Randy Rush', price: 3.40, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#7e22ce', c2: '#22d3ee', pattern: 'hex', weight: 30 },
      { weapon: 'AK-47', skin: 'The Outsiders', price: 15.50, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#1e293b', c2: '#f97316', pattern: 'camo', weight: 10.6 },
      { weapon: 'M4A1-S', skin: 'Vaporwave', price: 84.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#f8fafc', c2: '#ec4899', pattern: 'fade', weight: 4.0 },
      { weapon: '★ Kukri Knife', skin: 'Slaughter', price: 520.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#991b1b', c2: '#f87171', pattern: 'tiger', weight: 0.4 }
    ]
  },
  {
    id: 'fever-case', name: 'Fever CS2 Case', cat: 'classic', tag: 'Лихоманка', price: 24.00, bc1: '#be123c', bc2: '#fb7185', emblem: '🔥',
    items: [
      { weapon: 'XM1014', skin: 'Mockingbird', price: 1.15, rarity: 'blue', rarityName: 'Армійське', type: 'shotgun', c1: '#0f172a', c2: '#38bdf8', pattern: 'stripe', weight: 55 },
      { weapon: 'Glock-18', skin: 'Shinobu', price: 6.20, rarity: 'pink', rarityName: 'Засекречене', type: 'pistol', c1: '#4c1d95', c2: '#f472b6', pattern: 'hex', weight: 30 },
      { weapon: 'FAMAS', skin: 'Bad Trip', price: 14.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#15803d', c2: '#facc15', pattern: 'tiger', weight: 10.6 },
      { weapon: 'AWP', skin: 'Printstream', price: 118.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#ffffff', c2: '#38bdf8', pattern: 'hex', weight: 4.0 },
      { weapon: '★ Nomad Knife', skin: 'Doppler Ruby', price: 1350.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#991b1b', c2: '#f43f5e', pattern: 'stripe', weight: 0.4 }
    ]
  },
  {
    id: 'dreams-nightmares', name: 'Dreams & Nightmares', cat: 'classic', tag: 'Метелик', price: 19.50, bc1: '#4338ca', bc2: '#2dd4bf', emblem: '👁️',
    items: [
      { weapon: 'Five-SeveN', skin: 'Scrawl', price: 1.10, rarity: 'blue', rarityName: 'Армійське', type: 'pistol', c1: '#1e293b', c2: '#22c55e', pattern: 'camo', weight: 52 },
      { weapon: 'MAC-10', skin: 'Ensnared', price: 1.35, rarity: 'blue', rarityName: 'Армійське', type: 'smg', c1: '#064e3b', c2: '#34d399', pattern: 'hex', weight: 32 },
      { weapon: 'USP-S', skin: 'Ticket to Hell', price: 2.20, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#090d16', c2: '#e2e8f0', pattern: 'hex', weight: 11.2 },
      { weapon: 'MP9', skin: 'Starlight Protector', price: 8.10, rarity: 'pink', rarityName: 'Засекречене', type: 'smg', c1: '#f8fafc', c2: '#a855f7', pattern: 'stripe', weight: 3.3 },
      { weapon: 'AK-47', skin: 'Nightwish', price: 28.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#312e81', c2: '#2dd4bf', pattern: 'stripe', weight: 1.2 },
      { weapon: '★ Butterfly Knife', skin: 'Gamma Doppler', price: 2150.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#059669', c2: '#34d399', pattern: 'stripe', weight: 0.3 }
    ]
  },
  {
    id: 'revolution', name: 'Revolution Case', cat: 'classic', tag: 'Рукавиці', price: 24.50, bc1: '#be185d', bc2: '#f472b6', emblem: '🔥',
    items: [
      { weapon: 'MAG-7', skin: 'Insomnia', price: 1.20, rarity: 'blue', rarityName: 'Армійське', type: 'shotgun', c1: '#1e1b4b', c2: '#818cf8', pattern: 'hex', weight: 55 },
      { weapon: 'P90', skin: 'Neoqueen', price: 2.70, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#701a75', c2: '#f472b6', pattern: 'stripe', weight: 30 },
      { weapon: 'AWP', skin: 'Duality', price: 9.40, rarity: 'pink', rarityName: 'Засекречене', type: 'sniper', c1: '#7f1d1d', c2: '#fbbf24', pattern: 'tiger', weight: 10.6 },
      { weapon: 'M4A4', skin: 'Temukau', price: 34.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#f8fafc', c2: '#38bdf8', pattern: 'stripe', weight: 4.0 },
      { weapon: '★ Sport Gloves', skin: 'Vice', price: 2450.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#ec4899', c2: '#38bdf8', pattern: 'stripe', weight: 0.4 }
    ]
  },
  {
    id: 'prisma-2', name: 'Prisma 2 Case', cat: 'classic', tag: 'Призма', price: 16.00, bc1: '#db2777', bc2: '#38bdf8', emblem: '🔮',
    items: [
      { weapon: 'AUG', skin: 'Tom Cat', price: 1.30, rarity: 'blue', rarityName: 'Армійське', type: 'rifle', c1: '#1e293b', c2: '#f97316', pattern: 'stripe', weight: 55 },
      { weapon: 'SSG 08', skin: 'Fever Dream', price: 2.60, rarity: 'purple', rarityName: 'Заборонене', type: 'sniper', c1: '#090d16', c2: '#ec4899', pattern: 'stripe', weight: 30 },
      { weapon: 'AK-47', skin: 'Phantom Disruptor', price: 12.50, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#18181b', c2: '#f59e0b', pattern: 'tiger', weight: 10.6 },
      { weapon: 'M4A1-S', skin: 'Player Two', price: 65.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#facc15', c2: '#3b82f6', pattern: 'hex', weight: 4.0 },
      { weapon: '★ Ursus Knife', skin: 'Doppler', price: 540.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#6d28d9', c2: '#ec4899', pattern: 'stripe', weight: 0.4 }
    ]
  },
  {
    id: 'chroma-3', name: 'Chroma 3 Case', cat: 'classic', tag: 'Класика', price: 29.00, bc1: '#059669', bc2: '#34d399', emblem: '💠',
    items: [
      { weapon: 'Galil AR', skin: 'Firefight', price: 1.70, rarity: 'blue', rarityName: 'Армійське', type: 'rifle', c1: '#18181b', c2: '#ef4444', pattern: 'stripe', weight: 55 },
      { weapon: 'SSG 08', skin: 'Ghost Crusader', price: 3.80, rarity: 'purple', rarityName: 'Заборонене', type: 'sniper', c1: '#f8fafc', c2: '#3b82f6', pattern: 'hex', weight: 30 },
      { weapon: 'AUG', skin: 'Fleet Flock', price: 9.80, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#0369a1', c2: '#bae6fd', pattern: 'camo', weight: 10.6 },
      { weapon: 'M4A1-S', skin: 'Chantico\'s Fire', price: 56.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#dc2626', c2: '#facc15', pattern: 'tiger', weight: 4.0 },
      { weapon: '★ M9 Bayonet', skin: 'Doppler Sapphire', price: 3200.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#1d4ed8', c2: '#60a5fa', pattern: 'stripe', weight: 0.4 }
    ]
  },
  {
    id: 'spectrum-2', name: 'Spectrum 2 Case', cat: 'classic', tag: 'Спектр', price: 23.00, bc1: '#6d28d9', bc2: '#a855f7', emblem: '🌈',
    items: [
      { weapon: 'Glock-18', skin: 'Off World', price: 1.45, rarity: 'blue', rarityName: 'Армійське', type: 'pistol', c1: '#1e3a8a', c2: '#93c5fd', pattern: 'camo', weight: 55 },
      { weapon: 'MP9', skin: 'Goo', price: 3.10, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#0f172a', c2: '#22c55e', pattern: 'tiger', weight: 30 },
      { weapon: 'M4A1-S', skin: 'Leaded Glass', price: 13.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#0284c7', c2: '#f97316', pattern: 'hex', weight: 10.6 },
      { weapon: 'AK-47', skin: 'The Empress', price: 68.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#1d4ed8', c2: '#eab308', pattern: 'hex', weight: 4.0 },
      { weapon: '★ Butterfly Knife', skin: 'Tiger Tooth', price: 1980.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#d97706', c2: '#18181b', pattern: 'tiger', weight: 0.4 }
    ]
  },
  {
    id: 'horizon-case', name: 'Horizon Case', cat: 'classic', tag: 'Горизонт', price: 18.00, bc1: '#0369a1', bc2: '#38bdf8', emblem: '🌅',
    items: [
      { weapon: 'MP9', skin: 'Capillary', price: 1.35, rarity: 'blue', rarityName: 'Армійське', type: 'smg', c1: '#334155', c2: '#f43f5e', pattern: 'stripe', weight: 55 },
      { weapon: 'CZ75-Auto', skin: 'Eco', price: 2.90, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#f8fafc', c2: '#16a34a', pattern: 'stripe', weight: 30 },
      { weapon: 'FAMAS', skin: 'Eye of Athena', price: 11.80, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#78350f', c2: '#38bdf8', pattern: 'hex', weight: 10.6 },
      { weapon: 'AK-47', skin: 'Neon Rider', price: 82.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#7e22ce', c2: '#38bdf8', pattern: 'stripe', weight: 4.0 },
      { weapon: '★ Stiletto Knife', skin: 'Slaughter', price: 690.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#b91c1c', c2: '#f87171', pattern: 'tiger', weight: 0.4 }
    ]
  },
  {
    id: 'riptide-case', name: 'Operation Riptide', cat: 'classic', tag: 'Хижий потік', price: 24.00, bc1: '#0e7490', bc2: '#22d3ee', emblem: '🦈',
    items: [
      { weapon: 'Glock-18', skin: 'Snack Attack', price: 4.50, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#ec4899', c2: '#facc15', pattern: 'hex', weight: 55 },
      { weapon: 'MAC-10', skin: 'Toybox', price: 9.40, rarity: 'pink', rarityName: 'Засекречене', type: 'smg', c1: '#2563eb', c2: '#facc15', pattern: 'stripe', weight: 30 },
      { weapon: 'Desert Eagle', skin: 'Ocean Drive', price: 56.00, rarity: 'red', rarityName: 'Таємне', type: 'pistol', c1: '#db2777', c2: '#22d3ee', pattern: 'fade', weight: 10.6 },
      { weapon: 'AK-47', skin: 'Leet Museo', price: 76.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#ca8a04', c2: '#2563eb', pattern: 'hex', weight: 4.0 },
      { weapon: '★ Huntsman Knife', skin: 'Gamma Doppler', price: 640.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#059669', c2: '#34d399', pattern: 'stripe', weight: 0.4 }
    ]
  },
  {
    id: 'anubis-collection', name: 'Anubis Collection Package', cat: 'classic', tag: 'Єгипет', price: 25.00, bc1: '#b45309', bc2: '#fde047', emblem: '🏺',
    items: [
      { weapon: 'XM1014', skin: 'Hieroglyph', price: 2.10, rarity: 'blue', rarityName: 'Армійське', type: 'shotgun', c1: '#92400e', c2: '#facc15', pattern: 'hex', weight: 56 },
      { weapon: 'P90', skin: 'ScaraB Rush', price: 7.50, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#1d4ed8', c2: '#eab308', pattern: 'hex', weight: 30 },
      { weapon: 'FAMAS', skin: 'Waters of Nephthys', price: 42.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#0284c7', c2: '#38bdf8', pattern: 'fade', weight: 10.2 },
      { weapon: 'P250', skin: 'Apep\'s Curse', price: 68.00, rarity: 'pink', rarityName: 'Засекречене', type: 'pistol', c1: '#ca8a04', c2: '#10b981', pattern: 'tiger', weight: 3.1 },
      { weapon: 'M4A4', skin: 'Eye of Horus', price: 490.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#f8fafc', c2: '#eab308', pattern: 'hex', weight: 0.7 }
    ]
  },
  {
    id: 'glove-case', name: 'Operation Hydra & Gloves', cat: 'classic', tag: 'Топ рукавиці', price: 85.00, bc1: '#0f766e', bc2: '#2dd4bf', emblem: '🧤',
    items: [
      { weapon: 'FAMAS', skin: 'Mecha Industries', price: 4.50, rarity: 'purple', rarityName: 'Заборонене', type: 'rifle', c1: '#f8fafc', c2: '#ef4444', pattern: 'hex', weight: 56 },
      { weapon: 'M4A1-S', skin: 'Flashback', price: 7.80, rarity: 'purple', rarityName: 'Заборонене', type: 'rifle', c1: '#15803d', c2: '#facc15', pattern: 'camo', weight: 30 },
      { weapon: 'AWP', skin: 'Oni Taiji', price: 240.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#7e22ce', c2: '#ef4444', pattern: 'tiger', weight: 11.8 },
      { weapon: '★ Specialist Gloves', skin: 'Crimson Kimono', price: 1950.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#dc2626', c2: '#18181b', pattern: 'hex', weight: 1.7 },
      { weapon: '★ Sport Gloves', skin: 'Pandora\'s Box', price: 3600.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#6b21a8', c2: '#18181b', pattern: 'hex', weight: 0.5 }
    ]
  },

  // КОЛЕКЦІЙНІ КЕЙСИ (10 шт., 3 600–44 000 pts)
  {
    id: 'asiimov-lab', name: 'Asiimov Sci-Fi Box', cat: 'collection', tag: 'Колекція', price: 36.00, bc1: '#ea580c', bc2: '#ffffff', emblem: '🚀',
    items: [
      { weapon: 'P250', skin: 'Asiimov', price: 6.50, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#ffffff', c2: '#f97316', pattern: 'stripe', weight: 55 },
      { weapon: 'P90', skin: 'Asiimov', price: 15.00, rarity: 'pink', rarityName: 'Засекречене', type: 'smg', c1: '#ffffff', c2: '#f97316', pattern: 'stripe', weight: 30 },
      { weapon: 'AK-47', skin: 'Asiimov (FN)', price: 72.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#ffffff', c2: '#f97316', pattern: 'stripe', weight: 10.6 },
      { weapon: 'AWP', skin: 'Asiimov', price: 120.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#ffffff', c2: '#f97316', pattern: 'stripe', weight: 3.6 },
      { weapon: 'M4A4', skin: 'Asiimov', price: 190.00, rarity: 'gold', rarityName: 'Легендарне', type: 'rifle', c1: '#ffffff', c2: '#f97316', pattern: 'stripe', weight: 0.8 }
    ]
  },
  {
    id: 'hyper-beast-box', name: 'Hyper Beast Collection', cat: 'collection', tag: 'Монстри', price: 48.00, bc1: '#0284c7', bc2: '#ec4899', emblem: '👹',
    items: [
      { weapon: 'Nova', skin: 'Hyper Beast', price: 8.50, rarity: 'purple', rarityName: 'Заборонене', type: 'shotgun', c1: '#0284c7', c2: '#f43f5e', pattern: 'tiger', weight: 55 },
      { weapon: 'Five-SeveN', skin: 'Hyper Beast', price: 29.00, rarity: 'red', rarityName: 'Таємне', type: 'pistol', c1: '#0284c7', c2: '#facc15', pattern: 'tiger', weight: 30 },
      { weapon: 'M4A1-S', skin: 'Hyper Beast', price: 48.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#0284c7', c2: '#ec4899', pattern: 'tiger', weight: 10.6 },
      { weapon: 'AWP', skin: 'Hyper Beast (FN)', price: 130.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#0284c7', c2: '#10b981', pattern: 'tiger', weight: 3.6 },
      { weapon: '★ Flip Knife', skin: 'Doppler Black Pearl', price: 920.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#312e81', c2: '#a855f7', pattern: 'stripe', weight: 0.8 }
    ]
  },
  {
    id: 'printstream-box', name: 'Printstream Pearl Box', cat: 'collection', tag: 'Перламутр', price: 66.00, bc1: '#334155', bc2: '#f8fafc', emblem: '🤍',
    items: [
      { weapon: 'USP-S', skin: 'Whiteout', price: 14.00, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#f8fafc', c2: '#cbd5e1', pattern: 'stripe', weight: 55 },
      { weapon: 'USP-S', skin: 'Printstream', price: 54.00, rarity: 'red', rarityName: 'Таємне', type: 'pistol', c1: '#ffffff', c2: '#38bdf8', pattern: 'hex', weight: 28 },
      { weapon: 'Desert Eagle', skin: 'Printstream', price: 66.00, rarity: 'red', rarityName: 'Таємне', type: 'pistol', c1: '#ffffff', c2: '#ec4899', pattern: 'hex', weight: 12.2 },
      { weapon: 'M4A1-S', skin: 'Printstream', price: 170.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#ffffff', c2: '#a855f7', pattern: 'hex', weight: 4.0 },
      { weapon: '★ Karambit', skin: 'Damascus Steel', price: 780.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#e2e8f0', c2: '#64748b', pattern: 'stripe', weight: 0.8 }
    ]
  },
  {
    id: 'neon-cyber-box', name: 'Cyberpunk Neon Vault', cat: 'collection', tag: 'Неон', price: 42.00, bc1: '#6b21a8', bc2: '#22d3ee', emblem: '🌆',
    items: [
      { weapon: 'MAC-10', skin: 'Neon Rider', price: 15.00, rarity: 'red', rarityName: 'Таємне', type: 'smg', c1: '#7e22ce', c2: '#22d3ee', pattern: 'stripe', weight: 55 },
      { weapon: 'MP7', skin: 'Bloodsport', price: 19.50, rarity: 'red', rarityName: 'Таємне', type: 'smg', c1: '#dc2626', c2: '#f8fafc', pattern: 'hex', weight: 29 },
      { weapon: 'M4A4', skin: 'Neo-Noir', price: 36.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#1e1b4b', c2: '#ec4899', pattern: 'stripe', weight: 11.2 },
      { weapon: 'AWP', skin: 'Neo-Noir', price: 52.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#1e1b4b', c2: '#38bdf8', pattern: 'stripe', weight: 4.0 },
      { weapon: '★ M9 Bayonet', skin: 'Ultraviolet', price: 680.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#090d16', c2: '#9333ea', pattern: 'carbon', weight: 0.8 }
    ]
  },
  {
    id: 'ak47-kings', name: 'AK-47 Kings Case', cat: 'collection', tag: 'Тільки AK-47', price: 68.00, bc1: '#b45309', bc2: '#facc15', emblem: '👑',
    items: [
      { weapon: 'AK-47', skin: 'Slate', price: 6.50, rarity: 'purple', rarityName: 'Заборонене', type: 'rifle', c1: '#090d16', c2: '#334155', pattern: 'carbon', weight: 54 },
      { weapon: 'AK-47', skin: 'Redline', price: 26.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#18181b', c2: '#dc2626', pattern: 'carbon', weight: 30 },
      { weapon: 'AK-47', skin: 'Empress', price: 62.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#1d4ed8', c2: '#facc15', pattern: 'hex', weight: 11 },
      { weapon: 'AK-47', skin: 'Bloodsport', price: 115.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#dc2626', c2: '#f8fafc', pattern: 'hex', weight: 3.5 },
      { weapon: 'AK-47', skin: 'Vulcan', price: 295.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#1d4ed8', c2: '#f8fafc', pattern: 'hex', weight: 1.2 },
      { weapon: 'AK-47', skin: 'Fire Serpent', price: 1150.00, rarity: 'gold', rarityName: 'Легендарне', type: 'rifle', c1: '#15803d', c2: '#facc15', pattern: 'camo', weight: 0.3 }
    ]
  },
  {
    id: 'awp-legends', name: 'AWP Sniper Legends', cat: 'collection', tag: 'Тільки AWP', price: 82.00, bc1: '#1d4ed8', bc2: '#60a5fa', emblem: '🎯',
    items: [
      { weapon: 'AWP', skin: 'Atheris', price: 7.50, rarity: 'purple', rarityName: 'Заборонене', type: 'sniper', c1: '#090d16', c2: '#10b981', pattern: 'tiger', weight: 55 },
      { weapon: 'AWP', skin: 'Hyper Beast', price: 52.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#0284c7', c2: '#f43f5e', pattern: 'tiger', weight: 30 },
      { weapon: 'AWP', skin: 'Wildfire', price: 92.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#18181b', c2: '#f97316', pattern: 'tiger', weight: 10.6 },
      { weapon: 'AWP', skin: 'Containment Breach', price: 210.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#14532d', c2: '#a3e635', pattern: 'camo', weight: 3.7 },
      { weapon: 'AWP', skin: 'Fade', price: 1180.00, rarity: 'gold', rarityName: 'Легендарне', type: 'sniper', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 0.7 }
    ]
  },
  {
    id: 'gods-monsters', name: 'Gods & Monsters Collection', cat: 'collection', tag: 'Міфологія', price: 320.00, bc1: '#0e7490', bc2: '#67e8f9', emblem: '🔱',
    items: [
      { weapon: 'MP9', skin: 'Pandora\'s Box', price: 24.00, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#1d4ed8', c2: '#60a5fa', pattern: 'hex', weight: 55 },
      { weapon: 'M4A4', skin: 'Poseidon', price: 380.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#0369a1', c2: '#22d3ee', pattern: 'tiger', weight: 29 },
      { weapon: 'M4A1-S', skin: 'Icarus Fell', price: 460.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#0f172a', c2: '#38bdf8', pattern: 'fade', weight: 11.5 },
      { weapon: 'M4A1-S', skin: 'Hot Rod', price: 890.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#991b1b', c2: '#ef4444', pattern: 'stripe', weight: 3.8 },
      { weapon: 'AWP', skin: 'Medusa', price: 1850.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#065f46', c2: '#38bdf8', pattern: 'tiger', weight: 0.7 }
    ]
  },
  {
    id: 'havoc-control', name: 'Control & Havoc Operation', cat: 'collection', tag: 'Операція', price: 440.00, bc1: '#15803d', bc2: '#4ade80', emblem: '🎖️',
    items: [
      { weapon: 'USP-S', skin: 'Target Acquired', price: 65.00, rarity: 'pink', rarityName: 'Засекречене', type: 'pistol', c1: '#dc2626', c2: '#f8fafc', pattern: 'hex', weight: 55 },
      { weapon: 'M4A1-S', skin: 'Blue Phosphor', price: 540.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#1e3a8a', c2: '#38bdf8', pattern: 'fade', weight: 29 },
      { weapon: 'AK-47', skin: 'Panthera onca', price: 290.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#78350f', c2: '#f59e0b', pattern: 'tiger', weight: 11.5 },
      { weapon: 'AK-47', skin: 'X-Ray', price: 1150.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#991b1b', c2: '#facc15', pattern: 'hex', weight: 3.8 },
      { weapon: 'AWP', skin: 'Fade (100%)', price: 1320.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 0.7 }
    ]
  },
  {
    id: 'fade-marble-vault', name: 'Fade & Marble Vault', cat: 'collection', tag: 'Градієнт', price: 245.00, bc1: '#db2777', bc2: '#facc15', emblem: '✨',
    items: [
      { weapon: 'MAC-10', skin: 'Fade', price: 38.00, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 55 },
      { weapon: 'UMP-45', skin: 'Fade', price: 44.00, rarity: 'pink', rarityName: 'Засекречене', type: 'smg', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 29 },
      { weapon: 'M4A1-S', skin: 'Fade', price: 480.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 11.5 },
      { weapon: '★ Bowie Knife', skin: 'Marble Fade', price: 520.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#dc2626', c2: '#3b82f6', pattern: 'fade', weight: 3.8 },
      { weapon: '★ Butterfly Knife', skin: 'Fade', price: 3400.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 0.7 }
    ]
  },
  {
    id: 'dragon-lore', name: 'Cobblestone Souvenir', cat: 'collection', tag: 'Драгон Лор', price: 360.00, bc1: '#ca8a04', bc2: '#fef08a', emblem: '🐉',
    items: [
      { weapon: 'USP-S', skin: 'Royal Blue', price: 8.50, rarity: 'blue', rarityName: 'Армійське', type: 'pistol', c1: '#1e40af', c2: '#60a5fa', pattern: 'stripe', weight: 55 },
      { weapon: 'MP9', skin: 'Dark Age', price: 36.00, rarity: 'purple', rarityName: 'Заборонене', type: 'smg', c1: '#1e293b', c2: '#94a3b8', pattern: 'carbon', weight: 29 },
      { weapon: 'Desert Eagle', skin: 'Hand Cannon', price: 220.00, rarity: 'purple', rarityName: 'Заборонене', type: 'pistol', c1: '#78350f', c2: '#fbbf24', pattern: 'hex', weight: 11.5 },
      { weapon: 'M4A1-S', skin: 'Knight', price: 980.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#18181b', c2: '#eab308', pattern: 'carbon', weight: 4.1 },
      { weapon: 'AWP', skin: 'Dragon Lore', price: 5600.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#ca8a04', c2: '#ef4444', pattern: 'hex', weight: 0.4 }
    ]
  },

  // VIP ТА ЕЛІТНІ КЕЙСИ (6 шт., 68 000–285 000 pts без гарантованого x5-абузу)
  {
    id: 'howl-contraband', name: 'Contraband Vault', cat: 'elite', tag: 'Контрабанда', price: 880.00, bc1: '#991b1b', bc2: '#ef4444', emblem: '🐺',
    items: [
      { weapon: 'Glock-18', skin: 'Fade', price: 155.00, rarity: 'pink', rarityName: 'Засекречене', type: 'pistol', c1: '#ec4899', c2: '#facc15', pattern: 'fade', weight: 56 },
      { weapon: 'AK-47', skin: 'Hydroponic', price: 440.00, rarity: 'pink', rarityName: 'Засекречене', type: 'rifle', c1: '#15803d', c2: '#f8fafc', pattern: 'stripe', weight: 30 },
      { weapon: 'AWP', skin: 'Desert Hydra', price: 1950.00, rarity: 'red', rarityName: 'Таємне', type: 'sniper', c1: '#b45309', c2: '#f8fafc', pattern: 'tiger', weight: 11.2 },
      { weapon: 'M4A4', skin: 'Howl', price: 4800.00, rarity: 'gold', rarityName: 'Контрабанда', type: 'rifle', c1: '#991b1b', c2: '#f97316', pattern: 'tiger', weight: 2.8 }
    ]
  },
  {
    id: 'karambit-special', name: 'Karambit Sanctuary', cat: 'elite', tag: 'Тільки Karambit', price: 680.00, bc1: '#991b1b', bc2: '#f59e0b', emblem: '🌙',
    items: [
      { weapon: '★ Karambit', skin: 'Boreal Forest', price: 120.00, rarity: 'red', rarityName: 'Таємне', type: 'knife', c1: '#14532d', c2: '#78716c', pattern: 'camo', weight: 54 },
      { weapon: '★ Karambit', skin: 'Night', price: 240.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#090d16', c2: '#334155', pattern: 'carbon', weight: 30 },
      { weapon: '★ Karambit', skin: 'Tiger Tooth', price: 720.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#d97706', c2: '#18181b', pattern: 'tiger', weight: 10.5 },
      { weapon: '★ Karambit', skin: 'Autotronic', price: 840.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#b91c1c', c2: '#e2e8f0', pattern: 'hex', weight: 3.6 },
      { weapon: '★ Karambit', skin: 'Marble Fade', price: 1620.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#dc2626', c2: '#3b82f6', pattern: 'fade', weight: 1.5 },
      { weapon: '★ Karambit', skin: 'Doppler Ruby', price: 3900.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#991b1b', c2: '#f43f5e', pattern: 'stripe', weight: 0.4 }
    ]
  },
  {
    id: 'butterfly-sanctuary', name: 'Butterfly Knives Vault', cat: 'elite', tag: 'Тільки Butterfly', price: 1250.00, bc1: '#4338ca', bc2: '#38bdf8', emblem: '🦋',
    items: [
      { weapon: '★ Butterfly Knife', skin: 'Urban Masked', price: 185.00, rarity: 'red', rarityName: 'Таємне', type: 'knife', c1: '#475569', c2: '#cbd5e1', pattern: 'camo', weight: 56 },
      { weapon: '★ Butterfly Knife', skin: 'Case Hardened', price: 590.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#1d4ed8', c2: '#eab308', pattern: 'camo', weight: 29 },
      { weapon: '★ Butterfly Knife', skin: 'Slaughter', price: 1350.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#991b1b', c2: '#f43f5e', pattern: 'tiger', weight: 10.5 },
      { weapon: '★ Butterfly Knife', skin: 'Marble Fade', price: 2650.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#dc2626', c2: '#3b82f6', pattern: 'fade', weight: 3.7 },
      { weapon: '★ Butterfly Knife', skin: 'Doppler Sapphire', price: 9200.00, rarity: 'gold', rarityName: 'Унікальний ніж', type: 'knife', c1: '#1d4ed8', c2: '#60a5fa', pattern: 'stripe', weight: 0.8 }
    ]
  },
  {
    id: 'gloves-royale', name: 'Gloves Royale Elite', cat: 'elite', tag: 'Тільки рукавиці', price: 980.00, bc1: '#7e22ce', bc2: '#f472b6', emblem: '🥊',
    items: [
      { weapon: '★ Hand Wraps', skin: 'Cobalt Skulls', price: 220.00, rarity: 'red', rarityName: 'Таємне', type: 'gloves', c1: '#1d4ed8', c2: '#38bdf8', pattern: 'hex', weight: 56 },
      { weapon: '★ Moto Gloves', skin: 'Spearmint', price: 540.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#f8fafc', c2: '#10b981', pattern: 'stripe', weight: 29 },
      { weapon: '★ Driver Gloves', skin: 'King Snake', price: 820.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#f8fafc', c2: '#cbd5e1', pattern: 'tiger', weight: 10.5 },
      { weapon: '★ Sport Gloves', skin: 'Superconductor', price: 2100.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#475569', c2: '#38bdf8', pattern: 'hex', weight: 3.7 },
      { weapon: '★ Sport Gloves', skin: 'Hedge Maze', price: 4400.00, rarity: 'gold', rarityName: 'Рідкісні рукавиці', type: 'gloves', c1: '#15803d', c2: '#f8fafc', pattern: 'hex', weight: 0.8 }
    ]
  },
  {
    id: 'emerald-sapphire-vip', name: 'Gems: Ruby, Sapphire & Emerald', cat: 'elite', tag: 'Дорогоцінні', price: 2650.00, bc1: '#047857', bc2: '#34d399', emblem: '💚',
    items: [
      { weapon: '★ Falchion Knife', skin: 'Gamma Doppler Emerald', price: 390.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#047857', c2: '#34d399', pattern: 'stripe', weight: 56 },
      { weapon: '★ Bayonet', skin: 'Doppler Ruby', price: 1450.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#991b1b', c2: '#f43f5e', pattern: 'stripe', weight: 29 },
      { weapon: '★ Talon Knife', skin: 'Doppler Sapphire', price: 2800.00, rarity: 'gold', rarityName: 'Рідкісний ніж', type: 'knife', c1: '#1d4ed8', c2: '#38bdf8', pattern: 'stripe', weight: 10.5 },
      { weapon: '★ Karambit', skin: 'Gamma Doppler Emerald', price: 9800.00, rarity: 'gold', rarityName: 'Унікальний ніж', type: 'knife', c1: '#047857', c2: '#10b981', pattern: 'stripe', weight: 3.7 },
      { weapon: '★ Butterfly Knife', skin: 'Gamma Doppler Emerald', price: 15500.00, rarity: 'gold', rarityName: 'Унікальний ніж', type: 'knife', c1: '#047857', c2: '#34d399', pattern: 'stripe', weight: 0.8 }
    ]
  },
  {
    id: 'billionaire-club', name: 'Billionaire Collector', cat: 'elite', tag: 'Ексклюзив', price: 2850.00, bc1: '#090d16', bc2: '#ffd700', emblem: '💎',
    items: [
      { weapon: 'AK-47', skin: 'Gold Arabesque', price: 480.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#ca8a04', c2: '#fef08a', pattern: 'hex', weight: 55 },
      { weapon: 'AK-47', skin: 'Wild Lotus', price: 1850.00, rarity: 'red', rarityName: 'Таємне', type: 'rifle', c1: '#15803d', c2: '#f97316', pattern: 'tiger', weight: 28 },
      { weapon: 'AWP', skin: 'The Prince', price: 3200.00, rarity: 'gold', rarityName: 'Легендарне', type: 'sniper', c1: '#991b1b', c2: '#facc15', pattern: 'hex', weight: 11.5 },
      { weapon: 'AWP', skin: 'Gungnir', price: 7200.00, rarity: 'gold', rarityName: 'Легендарне', type: 'sniper', c1: '#0284c7', c2: '#e0f2fe', pattern: 'hex', weight: 3.8 },
      { weapon: '★ Butterfly Knife', skin: 'Doppler Ruby', price: 8800.00, rarity: 'gold', rarityName: 'Унікальний ніж', type: 'knife', c1: '#991b1b', c2: '#f43f5e', pattern: 'stripe', weight: 1.4 },
      { weapon: '★ M9 Bayonet', skin: 'Gamma Doppler Emerald', price: 14800.00, rarity: 'gold', rarityName: 'Унікальний ніж', type: 'knife', c1: '#047857', c2: '#10b981', pattern: 'stripe', weight: 0.3 }
    ]
  }
];

const WEAPON_SKIN_SETS = [
  {
    weapon: 'M249',
    type: 'machinegun',
    skins: [
      ['Dune Protocol', '#9a6b45', '#e7c89b', 'camo'],
      ['Ashen Circuit', '#1f2937', '#a8b4c3', 'hex'],
      ['Solar Barrage', '#7c2d12', '#facc15', 'tiger'],
      ['Jade Recoil', '#064e3b', '#34d399', 'stripe'],
      ['Blue Shrapnel', '#0c4a6e', '#38bdf8', 'hex'],
      ['Rusted Comet', '#7c2d12', '#fb7185', 'fade'],
      ['Arctic Feed', '#dbeafe', '#3b82f6', 'camo'],
      ['Violet Payload', '#4c1d95', '#c4b5fd', 'stripe'],
      ['Carbon Grid', '#111827', '#94a3b8', 'hex'],
      ['Crimson Conveyor', '#7f1d1d', '#f87171', 'stripe'],
      ['Verdant Armor', '#14532d', '#86efac', 'camo'],
      ['Copper Atlas', '#78350f', '#fb923c', 'tiger'],
      ['Neon Barricade', '#4a044e', '#e879f9', 'hex'],
      ['Glacier Machine', '#155e75', '#67e8f9', 'fade'],
      ['Night Munitions', '#020617', '#818cf8', 'stripe'],
      ['Redline Furnace', '#450a0a', '#ef4444', 'tiger'],
      ['Empire Alloy', '#713f12', '#fde047', 'hex'],
      ['Ghost Ammunition', '#475569', '#f8fafc', 'fade'],
      ['Turbine Bloom', '#134e4a', '#5eead4', 'stripe'],
      ['Titan Reserve', '#312e81', '#eab308', 'camo']
    ]
  },
  {
    weapon: 'AUG',
    type: 'rifle',
    skins: [
      ['Lilac Alloy', '#581c87', '#e9d5ff', 'stripe'],
      ['Copper Current', '#78350f', '#fdba74', 'fade'],
      ['Tidal Glass', '#164e63', '#67e8f9', 'hex'],
      ['Meadow Circuit', '#14532d', '#bef264', 'camo'],
      ['Ember Bloom', '#7f1d1d', '#fb923c', 'tiger'],
      ['Polar Prism', '#0c4a6e', '#bae6fd', 'fade'],
      ['Signal Orchid', '#701a75', '#f0abfc', 'hex'],
      ['Dust Runner', '#57534e', '#d6d3d1', 'camo'],
      ['Black Icework', '#0f172a', '#38bdf8', 'stripe'],
      ['Lemon Static', '#3f6212', '#fef08a', 'hex'],
      ['Magma Lens', '#7c2d12', '#fca5a5', 'tiger'],
      ['Mossy Frequency', '#365314', '#a3e635', 'camo'],
      ['Royal Voltage', '#312e81', '#c4b5fd', 'stripe'],
      ['Coral Blueprint', '#881337', '#fda4af', 'fade'],
      ['Chrome Lagoon', '#164e63', '#e2e8f0', 'hex'],
      ['Cinder Spectrum', '#292524', '#fb923c', 'tiger'],
      ['Aurora Circuit', '#064e3b', '#5eead4', 'stripe'],
      ['Velvet Refraction', '#581c87', '#f0abfc', 'fade'],
      ['Saffron Current', '#854d0e', '#fde047', 'hex'],
      ['Prismatic Crown', '#1e1b4b', '#f8fafc', 'camo']
    ]
  },
  {
    weapon: 'MP5-SD',
    type: 'smg',
    skins: [
      ['Quiet Moss', '#365314', '#bef264', 'camo'],
      ['Midnight Hush', '#020617', '#64748b', 'stripe'],
      ['Blue Frequency', '#1e3a8a', '#7dd3fc', 'hex'],
      ['Rose Echo', '#881337', '#f9a8d4', 'fade'],
      ['Graphite Whisper', '#27272a', '#a1a1aa', 'stripe'],
      ['Pine Shadow', '#052e16', '#4ade80', 'camo'],
      ['Violet Mute', '#3b0764', '#d8b4fe', 'hex'],
      ['Copper Silence', '#7c2d12', '#fdba74', 'tiger'],
      ['Arctic Static', '#164e63', '#cffafe', 'fade'],
      ['Signal Bloom', '#4a044e', '#e879f9', 'stripe'],
      ['Rain Check', '#334155', '#38bdf8', 'camo'],
      ['Olive Hush', '#3f6212', '#d9f99d', 'hex'],
      ['Crimson Murmur', '#7f1d1d', '#fca5a5', 'stripe'],
      ['Neon Undertone', '#115e59', '#5eead4', 'fade'],
      ['Ink Spill', '#18181b', '#c4b5fd', 'hex'],
      ['Golden Decibel', '#713f12', '#fde68a', 'tiger'],
      ['Frosted Relay', '#0c4a6e', '#bae6fd', 'camo'],
      ['Orchid Static', '#701a75', '#f5d0fe', 'stripe'],
      ['Nocturne Wave', '#172554', '#818cf8', 'fade'],
      ['Silent Aurora', '#064e3b', '#a7f3d0', 'hex']
    ]
  },
  {
    weapon: 'P90',
    type: 'smg',
    skins: [
      ['Burnout Orange', '#7c2d12', '#fdba74', 'tiger'],
      ['Circuit Breaker', '#111827', '#22d3ee', 'hex'],
      ['Mango Drift', '#9a3412', '#facc15', 'fade'],
      ['Deep Current', '#164e63', '#2dd4bf', 'stripe'],
      ['Rose Velocity', '#881337', '#fb7185', 'hex'],
      ['Overgrowth', '#14532d', '#a3e635', 'camo'],
      ['Ultraviolet Run', '#3b0764', '#c4b5fd', 'stripe'],
      ['Frostline', '#1e3a8a', '#e0f2fe', 'fade'],
      ['Blacktop Pulse', '#18181b', '#a3a3a3', 'camo'],
      ['Cherry Signal', '#7f1d1d', '#fda4af', 'stripe'],
      ['Toxic Raceway', '#365314', '#d9f99d', 'tiger'],
      ['Aqua Velocity', '#0e7490', '#67e8f9', 'hex'],
      ['Static Carnival', '#701a75', '#f0abfc', 'fade'],
      ['Copper Sprint', '#78350f', '#fb923c', 'camo'],
      ['Phantom Lanes', '#0f172a', '#818cf8', 'stripe'],
      ['Solar Flareout', '#9a3412', '#fde047', 'tiger'],
      ['Mint Overdrive', '#064e3b', '#99f6e4', 'hex'],
      ['Cobalt Rush', '#1e40af', '#93c5fd', 'fade'],
      ['Prism Sprint', '#312e81', '#f472b6', 'stripe'],
      ['Last Lap', '#292524', '#f8fafc', 'camo']
    ]
  },
  {
    weapon: 'AWP',
    type: 'sniper',
    skins: [
      ['Blue Hour', '#172554', '#93c5fd', 'fade'],
      ['Copper Scope', '#78350f', '#fdba74', 'stripe'],
      ['Wild Latitude', '#14532d', '#bef264', 'tiger'],
      ['Rose Nebula', '#701a75', '#f0abfc', 'hex'],
      ['Desert Mirage', '#854d0e', '#fde68a', 'camo'],
      ['Frozen Meridian', '#164e63', '#cffafe', 'fade'],
      ['Crimson Zenith', '#7f1d1d', '#fca5a5', 'stripe'],
      ['Night Parallax', '#020617', '#818cf8', 'hex'],
      ['Moss Observatory', '#365314', '#a3e635', 'camo'],
      ['Solar Reticle', '#9a3412', '#facc15', 'tiger'],
      ['Tidal Horizon', '#0c4a6e', '#67e8f9', 'fade'],
      ['Violet Crosswind', '#3b0764', '#d8b4fe', 'stripe'],
      ['Chrome Eclipse', '#1f2937', '#e2e8f0', 'hex'],
      ['Sakura Longview', '#881337', '#fbcfe8', 'fade'],
      ['Phantom Coordinates', '#111827', '#94a3b8', 'camo'],
      ['Emerald Nightfall', '#064e3b', '#6ee7b7', 'tiger'],
      ['Electric Summit', '#1e40af', '#38bdf8', 'stripe'],
      ['Cinder Comet', '#292524', '#fb923c', 'hex'],
      ['Golden Distance', '#713f12', '#fde047', 'fade'],
      ['Last Light', '#312e81', '#f8fafc', 'camo']
    ]
  }
].map(collection => {
  const rarityForIndex = index => {
    if (index < 8) return { rarity: 'blue', rarityName: 'Армійське', weight: 6.5 };
    if (index < 13) return { rarity: 'purple', rarityName: 'Заборонене', weight: 6.4 };
    if (index < 17) return { rarity: 'pink', rarityName: 'Засекречене', weight: 2.75 };
    if (index < 19) return { rarity: 'red', rarityName: 'Таємне', weight: 1.7 };
    return { rarity: 'gold', rarityName: 'Контрабанда', weight: 0.6 };
  };
  const prices = [0.85, 1.1, 1.45, 1.85, 2.4, 3.1, 3.85, 4.7, 5.5, 6.8, 8.4, 10.5, 12.8, 19, 26, 34, 46, 88, 145, 420];
  return {
    weapon: collection.weapon,
    type: collection.type,
    items: collection.skins.map(([skin, c1, c2, pattern], index) => ({
      weapon: collection.weapon,
      skin,
      price: prices[index],
      ...rarityForIndex(index),
      type: collection.type,
      c1,
      c2,
      pattern
    }))
  };
});

const WEAPON_SKIN_PRICE_CURVE = [
  0.4, 0.55, 0.7, 0.85, 1.05, 1.3, 1.6, 2, 2.5, 3.1,
  3.8, 4.7, 5.8, 7.2, 8.8, 10.8, 13, 16, 19.5, 24,
  29, 35, 42, 50, 60, 72, 86, 103, 124, 150,
  180, 216, 260, 312, 374, 449, 539, 647, 776, 930
];

const NEW_WEAPON_SKIN_BLUEPRINTS = [
  {
    weapon: 'Sawed-Off',
    type: 'shotgun',
    priceScale: 0.72,
    prefixes: ['Ashen', 'Copper', 'Rogue', 'Sundown', 'Weathered'],
    finishes: ['Buckshot', 'Cinder', 'Sawdust', 'Ritual', 'Hide', 'Ridge', 'Lantern', 'Reckoning'],
    palettes: [['#292524', '#d6a86a'], ['#78350f', '#fdba74'], ['#334155', '#94a3b8'], ['#365314', '#bef264'], ['#450a0a', '#f87171']],
    patterns: ['camo', 'tiger', 'hex', 'fade', 'stripe']
  },
  {
    weapon: 'Tec-9',
    type: 'pistol',
    priceScale: 0.82,
    prefixes: ['Neon', 'Crimson', 'Metro', 'Pulse', 'Midnight'],
    finishes: ['Courier', 'Circuit', 'Reverb', 'Drift', 'Static', 'Cipher', 'Velocity', 'Signal'],
    palettes: [['#111827', '#22d3ee'], ['#7f1d1d', '#fb7185'], ['#312e81', '#c4b5fd'], ['#064e3b', '#5eead4'], ['#292524', '#facc15']],
    patterns: ['carbon', 'hex', 'fade', 'asiimov', 'stripe']
  },
  {
    weapon: 'G3SG1',
    type: 'sniper',
    priceScale: 1.12,
    prefixes: ['Longview', 'Quiet', 'Verdant', 'Frost', 'Vanguard'],
    finishes: ['Parallax', 'Thicket', 'Vector', 'Meridian', 'Watch', 'Relay', 'Nomad', 'Sentinel'],
    palettes: [['#172554', '#93c5fd'], ['#14532d', '#bef264'], ['#334155', '#e2e8f0'], ['#78350f', '#fdba74'], ['#450a0a', '#fca5a5']],
    patterns: ['camo', 'hex', 'fade', 'carbon', 'stripe']
  },
  {
    weapon: 'SCAR-20',
    type: 'sniper',
    priceScale: 1.28,
    prefixes: ['Apex', 'Carbon', 'Tempest', 'Whiteout', 'Cobalt'],
    finishes: ['Overwatch', 'Recon', 'Firewall', 'Crosshair', 'Stormline', 'Outrider', 'Spitfire', 'Vanguard'],
    palettes: [['#0f172a', '#38bdf8'], ['#1c1917', '#fb923c'], ['#312e81', '#f472b6'], ['#0c4a6e', '#bae6fd'], ['#14532d', '#a3e635']],
    patterns: ['carbon', 'hex', 'fade', 'asiimov', 'tiger']
  },
  {
    weapon: 'Zeus x27',
    type: 'utility',
    priceScale: 0.94,
    prefixes: ['Arc', 'Storm', 'Static', 'Voltaic', 'Thunder'],
    finishes: ['Charge', 'Ion', 'Pulse', 'Discharge', 'Coil', 'Surge', 'Aurora', 'Echo'],
    palettes: [['#082f49', '#67e8f9'], ['#312e81', '#c4b5fd'], ['#14532d', '#86efac'], ['#7f1d1d', '#fca5a5'], ['#713f12', '#fde047']],
    patterns: ['hex', 'fade', 'carbon', 'stripe', 'camo']
  }
];

const NEW_WEAPON_SKIN_SETS = NEW_WEAPON_SKIN_BLUEPRINTS.map(blueprint => ({
  weapon: blueprint.weapon,
  type: blueprint.type,
  items: blueprint.prefixes.flatMap(prefix => blueprint.finishes.map(finish => `${prefix} ${finish}`))
    .map((skin, index) => {
      let rarity;
      let rarityName;
      let weight;
      if (index < 16) {
        rarity = 'blue';
        rarityName = 'Армійське';
        weight = 3.25;
      } else if (index < 26) {
        rarity = 'purple';
        rarityName = 'Заборонене';
        weight = 3.2;
      } else if (index < 34) {
        rarity = 'pink';
        rarityName = 'Засекречене';
        weight = 1.375;
      } else if (index < 38) {
        rarity = 'red';
        rarityName = 'Таємне';
        weight = 1;
      } else {
        rarity = 'gold';
        rarityName = 'Контрабанда';
        weight = 0.15;
      }

      const palette = blueprint.palettes[index % blueprint.palettes.length];
      return {
        weapon: blueprint.weapon,
        skin,
        price: +(WEAPON_SKIN_PRICE_CURVE[index] * blueprint.priceScale).toFixed(2),
        rarity,
        rarityName,
        type: blueprint.type,
        c1: palette[0],
        c2: palette[1],
        pattern: blueprint.patterns[index % blueprint.patterns.length],
        weight
      };
    })
}));

function getWeaponCaseType(set) {
  if (set.weapon === 'M249') return ['rifle', 'sniper', 'machinegun'];
  if (set.weapon === 'Zeus x27') return ['pistol'];
  return [set.type];
}

const weaponCaseBaseTypes = new Map(CASES_DATA.map(caseData => [
  caseData.id,
  new Set(caseData.items.map(item => item.type))
]));

function getEligibleCasesForWeapon(set) {
  return CASES_DATA.filter(caseData => {
    if (caseData.cat === 'capsules') return false;
    const isDedicatedAwpCase = caseData.id === 'awp-legends';
    const isRestrictedCase = /^тільки/i.test(caseData.tag || '');
    if (set.weapon === 'AWP' && isDedicatedAwpCase) return true;
    if (isRestrictedCase) return false;
    if ((set.weapon === 'G3SG1' || set.weapon === 'SCAR-20') && isDedicatedAwpCase) return false;
    const compatibleTypes = getWeaponCaseType(set);
    const baseTypes = weaponCaseBaseTypes.get(caseData.id);
    return baseTypes && compatibleTypes.some(type => baseTypes.has(type));
  });
}

const weaponCaseLoad = new Map(CASES_DATA.map(caseData => [caseData.id, 0]));
const weaponSkinSetsToDistribute = [...WEAPON_SKIN_SETS, ...NEW_WEAPON_SKIN_SETS];
weaponSkinSetsToDistribute.forEach(set => {
  const eligibleCases = getEligibleCasesForWeapon(set);
  if (eligibleCases.length === 0) {
    throw new Error(`No compatible existing case found for ${set.weapon} skins.`);
  }

  set.items.forEach(item => {
    const caseData = eligibleCases.reduce((best, candidate) => {
      const priceDistance = Math.abs(Math.log(candidate.price / item.price));
      const distributionPenalty = (weaponCaseLoad.get(candidate.id) || 0) * 0.7;
      const score = priceDistance + distributionPenalty;
      return !best || score < best.score ? { caseData: candidate, score } : best;
    }, null).caseData;
    caseData.items.push(item);
    weaponCaseLoad.set(caseData.id, (weaponCaseLoad.get(caseData.id) || 0) + 1);
  });
});

const BOT_NAMES = ['S1mple_Fan', 'B1t_UA', 'KyivShooter', 'NatusVincere', 'AWP_God', 'Donk_Peek', 'ZywOo_Style'];
const WEARS = [
  { short: 'FN', full: 'Прямо з заводу' },
  { short: 'MW', full: 'Трохи поношене' },
  { short: 'FT', full: 'Після польових випробувань' },
  { short: 'WW', full: 'Поношене' }
];

const ALL_SKINS_POOL = [];
const seenSkinNames = new Set();
CASES_DATA.forEach(c => {
  c.items.forEach(item => {
    const fullName = `${item.weapon} | ${item.skin}`;
    if (!seenSkinNames.has(fullName)) {
      seenSkinNames.add(fullName);
      ALL_SKINS_POOL.push({ ...item });
    }
  });
});
ALL_SKINS_POOL.sort((a, b) => a.price - b.price);

// === 4. СТАН ДОДАТКУ ТА АВТОЗБЕРЕЖЕННЯ ===
const SAVE_KEY = 'cs2_case_drop_save_v8';
const CRYSTAL_SYSTEM_VERSION = 1;
const STARTING_BALANCE_VERSION = 1;
const LEGACY_STARTING_POINTS = 250;
const LEGACY_PASS_PREMIUM_PRICE = 1250;
const QUEST_REFRESH_INTERVAL = 8 * 60 * 60 * 1000;
const QUESTS_PER_CYCLE = 3;
const WALLET_BANKS = Object.freeze([
  { id: 'amber-grove', name: 'Amber Grove', descriptor: 'Теплі кольори й природний стиль', currency: 'UAH', mark: 'AG', palette: ['#142c3b', '#a76435', '#f7c873'] },
  { id: 'skybridge', name: 'Skybridge Finance', descriptor: 'Міський ритм і швидкі перекази', currency: 'UAH', mark: 'SB', palette: ['#102d48', '#357da5', '#8ee2ef'] },
  { id: 'dnipro-nova', name: 'Dnipro Nova', descriptor: 'Натхнення берегами Дніпра', currency: 'UAH', mark: 'DN', palette: ['#132f43', '#177f91', '#86eee1'] },
  { id: 'northstar', name: 'Northstar Virtual', descriptor: 'Північне сяйво для USD-балансу', currency: 'USD', mark: 'N', palette: ['#111c42', '#5547a8', '#95e3ff'] },
  { id: 'vistula-nova', name: 'Vistula Nova', descriptor: 'Європейська архітектура та PLN', currency: 'PLN', mark: 'VN', palette: ['#29223e', '#9c4c67', '#f5b88c'] }
]);
const WALLET_EXCHANGE = Object.freeze({
  UAH: { uahPerUnit: 1, pointsPerUnit: 2.5, symbol: '₴' },
  USD: { uahPerUnit: 40, pointsPerUnit: 100, symbol: '$' },
  PLN: { uahPerUnit: 10, pointsPerUnit: 25, symbol: 'zł' }
});
const WALLET_GAME_COOLDOWN = 45 * 1000;
const WALLET_EXTRA_GAME_COOLDOWN = 60 * 1000;
const WALLET_HARD_GAME_COOLDOWN = 2 * 60 * 1000;
const WALLET_GAME_ROUNDS = 3;
const WALLET_REWARD_PER_HIT = 8;
const WALLET_PRO_REACTION_ROUNDS = 5;
const WALLET_PRO_REACTION_REWARD = 12;
const WALLET_CODE_REWARD = 48;
const WALLET_MATH_ROUNDS = 6;
const WALLET_MATH_REWARD_PER_ANSWER = 8;

let state = {
  balance: 0,
  startingBalanceVersion: STARTING_BALANCE_VERSION,
  wallet: {
    earnedUah: 0,
    cards: [],
    gameCooldownUntil: 0,
    timingCooldownUntil: 0,
    memoryCooldownUntil: 0,
    reactionProCooldownUntil: 0,
    codeCooldownUntil: 0,
    mathCooldownUntil: 0
  },
  crystals: 0,
  crystalEconomyVersion: CRYSTAL_SYSTEM_VERSION,
  xp: 0,
  inventory: [],
  stats: {
    casesOpened: 0,
    battlesWon: 0,
    upgradesWon: 0,
    bestDrop: 0
  },
  bonusCasesCounter: 0,
  bonusNextFreeTime: Date.now() + 180000,

  passXp: 0,
  passPremium: false,
  passClaimedFree: [],
  passClaimedPremium: [],
  passFilter: 'all',
  quests: [],
  questsRefreshAt: 0,

  plinkoBet: 5,
  plinkoRisk: 'low',
  plinkoRows: 12,
  plinkoHistory: [],
  plinkoLastMult: null,

  crashBet: 5,
  crashRound: null,
  crashHistory: [],

  activeCase: null,
  activeCategory: 'all',
  openCount: 1,
  isSpinning: false,
  soundEnabled: true,
  pendingWins: [],

  battleMode: '1v1',
  battleCases: [],
  isBattleRunning: false,

  contractSlots: new Array(10).fill(null),

  upgradeSourceUids: [],
  upgradeTarget: null,
  upgradeMultiplier: 2,
  upgradeMode: 'multiplier',
  upgradeChancePercent: 25,
  upgradeChancePreset: 'custom',
  isUpgrading: false,

  inspectSkin: ALL_SKINS_POOL.find(s => s.weapon === 'AK-47' && s.skin === 'Inheritance') || ALL_SKINS_POOL[0],
  inspectTargetUid: null,
  inspectSourceTab: 'all',
  inspectFilterType: 'all',
  inspectSearch: '',
  inspectAutoSpin: true,
  inspectWireframe: false,
  craftedStickers: [null, null, null],
  craftedCharm: null
};

function saveGame() {
  const toSave = {
    balance: state.balance,
    startingBalanceVersion: state.startingBalanceVersion,
    wallet: state.wallet,
    crystals: state.crystals,
    crystalEconomyVersion: state.crystalEconomyVersion,
    xp: state.xp,
    inventory: state.inventory,
    stats: state.stats,
    bonusCasesCounter: state.bonusCasesCounter,
    bonusNextFreeTime: state.bonusNextFreeTime,
    passXp: state.passXp,
    passPremium: state.passPremium,
    passClaimedFree: state.passClaimedFree,
    passClaimedPremium: state.passClaimedPremium,
    quests: state.quests,
    questsRefreshAt: state.questsRefreshAt,
    plinkoBet: state.plinkoBet,
    plinkoRisk: state.plinkoRisk,
    plinkoRows: state.plinkoRows,
    crashBet: state.crashBet,
    crashRound: state.crashRound,
    crashHistory: state.crashHistory
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    const hasCrystalEconomy = data.crystalEconomyVersion === CRYSTAL_SYSTEM_VERSION;
    if (typeof data.balance === 'number') state.balance = data.balance;
    const removedLegacyStartingPoints = data.startingBalanceVersion !== STARTING_BALANCE_VERSION;
    if (removedLegacyStartingPoints) {
      state.balance = Math.max(0, Math.round((state.balance - LEGACY_STARTING_POINTS) * 100) / 100);
    }
    state.startingBalanceVersion = STARTING_BALANCE_VERSION;
    if (data.wallet && typeof data.wallet === 'object') {
      const earnedUah = Number(data.wallet.earnedUah);
      if (Number.isFinite(earnedUah) && earnedUah >= 0 && earnedUah <= 1000000000) {
        state.wallet.earnedUah = Math.round(earnedUah * 100) / 100;
      }
      if (Array.isArray(data.wallet.cards)) {
        const registeredBanks = new Set();
        state.wallet.cards = data.wallet.cards.filter(card => {
          const validBank = card && WALLET_BANKS.some(bank => bank.id === card.bankId);
          const validBalance = card && Number.isFinite(card.balance) && card.balance >= 0 && card.balance <= 1000000000;
          const validNumber = card && typeof card.lastFour === 'string' && /^\d{4}$/.test(card.lastFour);
          if (!validBank || !validBalance || !validNumber || registeredBanks.has(card.bankId)) return false;
          registeredBanks.add(card.bankId);
          return true;
        }).slice(0, WALLET_BANKS.length).map(card => ({
          id: String(card.id || `${card.bankId}-${card.lastFour}`),
          bankId: card.bankId,
          lastFour: card.lastFour,
          nickname: typeof card.nickname === 'string' ? card.nickname.trim().slice(0, 24) : '',
          balance: Math.round(card.balance * 100) / 100
        }));
      }
      if (Number.isFinite(data.wallet.gameCooldownUntil) && data.wallet.gameCooldownUntil >= 0) {
        state.wallet.gameCooldownUntil = data.wallet.gameCooldownUntil;
      }
      if (Number.isFinite(data.wallet.timingCooldownUntil) && data.wallet.timingCooldownUntil >= 0) {
        state.wallet.timingCooldownUntil = data.wallet.timingCooldownUntil;
      }
      if (Number.isFinite(data.wallet.memoryCooldownUntil) && data.wallet.memoryCooldownUntil >= 0) {
        state.wallet.memoryCooldownUntil = data.wallet.memoryCooldownUntil;
      }
      ['reactionProCooldownUntil', 'codeCooldownUntil', 'mathCooldownUntil'].forEach(key => {
        if (Number.isFinite(data.wallet[key]) && data.wallet[key] >= 0) state.wallet[key] = data.wallet[key];
      });
    }
    if (hasCrystalEconomy && Number.isFinite(data.crystals) && data.crystals >= 0) state.crystals = data.crystals;
    if (typeof data.xp === 'number') state.xp = data.xp;
    if (Array.isArray(data.inventory)) state.inventory = data.inventory;
    if (data.stats) state.stats = { ...state.stats, ...data.stats };
    if (typeof data.bonusCasesCounter === 'number') state.bonusCasesCounter = data.bonusCasesCounter;
    if (typeof data.bonusNextFreeTime === 'number') state.bonusNextFreeTime = data.bonusNextFreeTime;
    if (typeof data.passXp === 'number') state.passXp = data.passXp;
    if (hasCrystalEconomy && typeof data.passPremium === 'boolean') state.passPremium = data.passPremium;
    const annulledLegacyPurchase = !hasCrystalEconomy && data.passPremium === true;
    if (annulledLegacyPurchase) {
      state.balance = +(state.balance + LEGACY_PASS_PREMIUM_PRICE).toFixed(2);
      state.passPremium = false;
    }
    if (Array.isArray(data.passClaimedFree)) state.passClaimedFree = data.passClaimedFree;
    if (Array.isArray(data.passClaimedPremium)) state.passClaimedPremium = data.passClaimedPremium;
    let migratedCrystalBonus = 0;
    if (!hasCrystalEconomy && Array.isArray(data.passClaimedFree)) {
      data.passClaimedFree.forEach(tier => {
        const rewardSet = PASS_REWARDS[tier - 1];
        if (rewardSet && rewardSet.free.kind === 'crystals') migratedCrystalBonus += rewardSet.free.amount;
      });
      state.crystals += migratedCrystalBonus;
    }
    if (hasCrystalEconomy && Array.isArray(data.quests)) {
      const seenQuestIds = new Set();
      state.quests = data.quests.filter(quest => {
        const valid = quest && QUEST_DEFINITIONS.some(definition => definition.id === quest.id)
          && !seenQuestIds.has(quest.id);
        if (valid) seenQuestIds.add(quest.id);
        return valid;
      }).slice(0, QUESTS_PER_CYCLE).map(quest => {
        const definition = QUEST_DEFINITIONS.find(item => item.id === quest.id);
        return {
          id: quest.id,
          progress: Math.max(0, Math.min(definition.target, Number(quest.progress) || 0)),
          claimed: quest.claimed === true
        };
      });
    }
    if (hasCrystalEconomy && Number.isFinite(data.questsRefreshAt)) state.questsRefreshAt = data.questsRefreshAt;
    if (typeof data.plinkoBet === 'number' && data.plinkoBet > 0) state.plinkoBet = data.plinkoBet;
    if (data.plinkoRisk) state.plinkoRisk = data.plinkoRisk;
    if (data.plinkoRows) state.plinkoRows = data.plinkoRows;
    if (typeof data.crashBet === 'number' && Number.isFinite(data.crashBet) && data.crashBet >= 0.5) state.crashBet = data.crashBet;
    if (Array.isArray(data.crashHistory)) {
      state.crashHistory = data.crashHistory.filter(value => Number.isFinite(value) && value >= 1).slice(0, 12);
    }
    if (data.crashRound && Number.isFinite(data.crashRound.bet) && data.crashRound.bet >= 0.5
      && Number.isFinite(data.crashRound.startedAt) && Number.isFinite(data.crashRound.crashAt)
      && data.crashRound.crashAt >= 1 && data.crashRound.crashAt <= 100
      && ['running', 'cashedOut', 'crashed'].includes(data.crashRound.status)) {
      state.crashRound = data.crashRound;
    }
    state.crystalEconomyVersion = CRYSTAL_SYSTEM_VERSION;
    if (annulledLegacyPurchase || migratedCrystalBonus > 0 || removedLegacyStartingPoints) {
      saveGame();
      const migrationMessages = [];
      if (removedLegacyStartingPoints) migrationMessages.push('Стартові 25 000 pts більше не нараховуються.');
      if (annulledLegacyPurchase) migrationMessages.push(`Преміум-покупку скасовано, повернено ${formatMoney(LEGACY_PASS_PREMIUM_PRICE)}.`);
      if (migratedCrystalBonus > 0) migrationMessages.push(`За раніше отримані нагороди додано ${migratedCrystalBonus} кристалів.`);
      showToast(`↩️ ${migrationMessages.join(' ')}`);
    }
  } catch (e) {
    console.warn('Помилка завантаження збереження', e);
  }
}

function addXP(amount) {
  const prevRank = getCurrentRankInfo(state.xp).current;
  const gained = Math.max(1, Math.round(amount));
  state.xp += gained;

  const prevPassTier = getPassTier(state.passXp);
  state.passXp += gained;
  const newPassTier = getPassTier(state.passXp);
  if (newPassTier > prevPassTier) {
    showToast(`🎫 Батл-пас: відкрито рівень ${newPassTier}!`);
  }

  const newRank = getCurrentRankInfo(state.xp).current;
  if (newRank.level > prevRank.level) {
    playWinSound();
    triggerRareDropFX();
    showToast(`🎖️ НОВИЙ РАНГ! Рівень ${newRank.level}: ${newRank.name}!`);
  }
}

function registerDropStats(item) {
  if (item.price > state.stats.bestDrop) {
    state.stats.bestDrop = item.price;
  }
  if (item.rarity === 'red' || item.rarity === 'gold') {
    triggerRareDropFX();
  }
}

function triggerRareDropFX() {
  const fx = document.getElementById('rareDropFx');
  fx.classList.remove('hidden');
  setTimeout(() => fx.classList.add('hidden'), 1200);

  const colors = ['#ffd700', '#ef4444', '#38bdf8', '#10b981', '#a855f7'];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = (Math.random() * 0.4) + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2800);
  }
}

// === 5. ЗВУКОВИЙ РУШІЙ ===
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTickSound() {
  if (!state.soundEnabled) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(540, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.035);
  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.035);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.035);
}

function playWinSound() {
  if (!state.soundEnabled) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.08);
    gain.gain.setValueAtTime(0.11, audioCtx.currentTime + idx * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.08 + 0.32);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + idx * 0.08);
    osc.stop(audioCtx.currentTime + idx * 0.08 + 0.32);
  });
}

function playLoseSound() {
  if (!state.soundEnabled) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(220, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(75, audioCtx.currentTime + 0.45);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.45);
}

// === 6. ДОПОМІЖНІ ФУНКЦІЇ ТА ЧЕСНА ЕКОНОМІКА (~68% RTP) ===
function formatMoney(val) {
  const points = Math.round(Number(val) * 100);
  return `${points.toLocaleString('uk-UA')} pts`;
}

function getFullName(item) {
  return `${item.weapon} | ${item.skin}`;
}

function showToast(text) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = text;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function getEconomicWeightedItem(items, casePrice = 1, playerLuckBoost = 1.0) {
  const adjusted = items.map(item => {
    const ratio = item.price / Math.max(0.5, casePrice);
    let econFactor = 1.0;
    if (ratio > 10) econFactor = 0.50 * playerLuckBoost;
    else if (ratio > 3) econFactor = 0.68 * playerLuckBoost;
    else if (ratio > 1.1) econFactor = 0.85 * playerLuckBoost;
    else if (ratio < 0.6) econFactor = 1.25 / Math.sqrt(playerLuckBoost);
    return { item, effWeight: item.weight * econFactor };
  });

  const totalWeight = adjusted.reduce((sum, entry) => sum + entry.effWeight, 0);
  let rnd = Math.random() * totalWeight;
  for (const entry of adjusted) {
    if (rnd < entry.effWeight) return entry.item;
    rnd -= entry.effWeight;
  }
  return items[0];
}

const CASE_RARITY_WEIGHTS = Object.freeze({
  blue: 79.92,
  purple: 15.98,
  pink: 3.2,
  red: 0.64,
  gold: 0.26
});

const CASE_RARITY_ORDER = Object.freeze({
  blue: 0,
  purple: 1,
  pink: 2,
  red: 3,
  gold: 4
});

function getCaseItemWeights(caseObj) {
  if (caseObj.cat === 'capsules') {
    return caseObj.items.map(item => {
      const ratio = item.price / Math.max(0.5, caseObj.price);
      let econFactor = 1.0;
      if (ratio > 10) econFactor = 0.50;
      else if (ratio > 3) econFactor = 0.68;
      else if (ratio > 1.1) econFactor = 0.85;
      else if (ratio < 0.6) econFactor = 1.25;
      return { item, effWeight: item.weight * econFactor };
    });
  }

  const rarityCounts = new Map();
  caseObj.items.forEach(item => {
    rarityCounts.set(item.rarity, (rarityCounts.get(item.rarity) || 0) + 1);
  });

  return caseObj.items.map(item => {
    const rarityWeight = CASE_RARITY_WEIGHTS[item.rarity];
    if (rarityWeight === undefined) {
      throw new Error(`Unsupported case item rarity "${item.rarity}" in ${caseObj.id}`);
    }
    return { item, effWeight: rarityWeight / rarityCounts.get(item.rarity) };
  });
}

function compareCaseItemsByRarityAndPrice(a, b) {
  const rarityOrder = (CASE_RARITY_ORDER[a.rarity] ?? Number.MAX_SAFE_INTEGER)
    - (CASE_RARITY_ORDER[b.rarity] ?? Number.MAX_SAFE_INTEGER);
  return rarityOrder || a.price - b.price || a.weapon.localeCompare(b.weapon) || a.skin.localeCompare(b.skin);
}

function sortCaseItemsByRarityAndPrice(items) {
  return [...items].sort(compareCaseItemsByRarityAndPrice);
}

function getCaseWeightedItem(caseObj) {
  const weightedItems = getCaseItemWeights(caseObj);
  const totalWeight = weightedItems.reduce((sum, entry) => sum + entry.effWeight, 0);
  if (weightedItems.length === 0 || !Number.isFinite(totalWeight) || totalWeight <= 0) {
    throw new Error(`Case "${caseObj.id}" has no valid drop weights`);
  }

  let roll = Math.random() * totalWeight;
  for (const entry of weightedItems) {
    if (roll < entry.effWeight) return entry.item;
    roll -= entry.effWeight;
  }
  return weightedItems[weightedItems.length - 1].item;
}

function getCaseChanceLabels(weightedItems, totalWeight) {
  if (weightedItems.length === 0 || !Number.isFinite(totalWeight) || totalWeight <= 0) {
    throw new Error('Cannot calculate case drop chances without valid weights');
  }

  const unitsPerPercent = 1000;
  const totalUnits = 100 * unitsPerPercent;
  const entries = weightedItems.map((entry, index) => {
    const exactUnits = (entry.effWeight / totalWeight) * totalUnits;
    const units = Math.floor(exactUnits);
    return { index, units, remainder: exactUnits - units };
  });

  // Distribute display rounding so the visible percentages add up to exactly 100%.
  const unitsToDistribute = totalUnits - entries.reduce((sum, entry) => sum + entry.units, 0);
  const byRemainder = [...entries].sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let i = 0; i < unitsToDistribute; i++) {
    byRemainder[i % byRemainder.length].units += 1;
  }

  return entries.map(entry => (entry.units / unitsPerPercent).toFixed(3));
}

function createDropInstance(baseItem) {
  const isAccessory = baseItem.type === 'sticker' || baseItem.type === 'charm';
  const wearObj = WEARS[Math.floor(Math.random() * WEARS.length)];
  const isStatTrak = !isAccessory && Math.random() < 0.08;
  const finalPrice = isStatTrak ? +(baseItem.price * 1.35).toFixed(2) : baseItem.price;
  return {
    ...baseItem,
    price: finalPrice,
    isStatTrak,
    uid: Date.now() + Math.random(),
    wearShort: isAccessory ? 'NEW' : wearObj.short,
    wearFull: isAccessory ? 'Оригінал' : wearObj.full,
    float: isAccessory ? '—' : (Math.random() * 0.45).toFixed(4),
    attachedStickers: [],
    attachedCharm: null
  };
}

// === 7. ДЕТАЛІЗОВАНИЙ 3D-РЕНДЕР НА THREE.JS (EXTRUDE-ПРОФІЛІ + ВИПРАВЛЕНІ НОЖІ) ===
let threeScene = null, threeCamera = null, threeRenderer = null, weaponGroup3D = null, charmGroup3D = null;
let isThreeDragging = false, prevMouseX = 0, prevMouseY = 0;

function drawSkinThemeTexture(ctx, size, theme) {
  const { key, c1, c2 } = theme;
  ctx.fillStyle = c1;
  ctx.fillRect(0, 0, size, size);

  if (key === 'asiimov') {
    for (let y = -size; y < size * 2; y += 300) {
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.moveTo(0, y + 175); ctx.lineTo(0, y + 222); ctx.lineTo(size, y - 36); ctx.lineTo(size, y - 82); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.moveTo(0, y + 58); ctx.lineTo(0, y + 145); ctx.lineTo(size, y - 116); ctx.lineTo(size, y - 202); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      ctx.beginPath();
      ctx.moveTo(size * 0.18, y + 102); ctx.lineTo(size * 0.29, y + 70);
      ctx.lineTo(size * 0.58, y - 10); ctx.lineTo(size * 0.53, y + 10);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(size * 0.08, y + 225); ctx.lineTo(size * 0.88, y - 6); ctx.stroke();
    }
  } else if (key === 'hyperbeast') {
    for (let y = -120; y < size + 160; y += 150) {
      ctx.beginPath();
      ctx.moveTo(-80, y + 52);
      ctx.bezierCurveTo(size * 0.16, y - 85, size * 0.37, y + 125, size * 0.55, y + 22);
      ctx.bezierCurveTo(size * 0.72, y - 70, size * 0.88, y + 100, size + 80, y - 20);
      ctx.strokeStyle = c2;
      ctx.lineWidth = 88;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-80, y + 48);
      ctx.bezierCurveTo(size * 0.16, y - 90, size * 0.37, y + 120, size * 0.55, y + 18);
      ctx.bezierCurveTo(size * 0.72, y - 74, size * 0.88, y + 96, size + 80, y - 24);
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 13;
      ctx.stroke();
    }
    for (let y = 70; y < size; y += 250) {
      for (let x = 60 + (y % 2) * 90; x < size; x += 300) {
        ctx.fillStyle = 'rgba(250,204,21,0.8)';
        ctx.beginPath();
        ctx.moveTo(x, y - 16); ctx.lineTo(x + 13, y); ctx.lineTo(x, y + 16); ctx.lineTo(x - 13, y);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (key === 'nightwish' || key === 'neo-noir') {
    for (let y = -120; y < size + 160; y += 150) {
      ctx.beginPath();
      ctx.moveTo(-80, y + 36);
      ctx.bezierCurveTo(size * 0.18, y - 90, size * 0.36, y + 130, size * 0.54, y + 24);
      ctx.bezierCurveTo(size * 0.73, y - 80, size * 0.88, y + 100, size + 80, y - 18);
      ctx.strokeStyle = c2;
      ctx.lineWidth = 74;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-80, y + 36);
      ctx.bezierCurveTo(size * 0.18, y - 90, size * 0.36, y + 130, size * 0.54, y + 24);
      ctx.bezierCurveTo(size * 0.73, y - 80, size * 0.88, y + 100, size + 80, y - 18);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 12;
      ctx.stroke();
    }
  } else if (key === 'printstream') {
    for (let y = -120; y < size + 150; y += 220) {
      ctx.beginPath();
      ctx.moveTo(-80, y + 120);
      ctx.bezierCurveTo(size * 0.22, y - 20, size * 0.28, y + 230, size * 0.58, y + 96);
      ctx.bezierCurveTo(size * 0.76, y + 12, size * 0.85, y + 170, size + 80, y + 25);
      ctx.strokeStyle = 'rgba(17,24,39,0.88)';
      ctx.lineWidth = 54;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-80, y + 108);
      ctx.bezierCurveTo(size * 0.22, y - 32, size * 0.28, y + 218, size * 0.58, y + 84);
      ctx.bezierCurveTo(size * 0.76, y, size * 0.85, y + 158, size + 80, y + 13);
      ctx.strokeStyle = 'rgba(255,255,255,0.76)';
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    for (let y = 48; y < size; y += 144) {
      for (let x = 40 + (y % 2) * 44; x < size; x += 170) {
        ctx.fillStyle = 'rgba(56,189,248,0.64)';
        ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (key === 'cyrex' || key === 'mecha' || key === 'bright-water' || key === 'ultraviolet') {
    for (let i = -size; i < size * 2; i += 250) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i + 190, 0); ctx.lineTo(i - 180, size); ctx.lineTo(i - 370, size); ctx.closePath();
      ctx.fillStyle = c2;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(i + 175, 0); ctx.lineTo(i - 195, size); ctx.stroke();
    }
    ctx.globalAlpha = 0.55;
    for (let y = 30; y < size; y += 76) {
      ctx.fillStyle = '#fff';
      for (let x = 25 + (y % 2) * 24; x < size; x += 76) ctx.fillRect(x, y, 5, 5);
    }
    ctx.globalAlpha = 1;
  } else if (key === 'doppler' || key === 'gamma-doppler' || key === 'marble-fade' || key === 'fade') {
    const grad = ctx.createLinearGradient(0, 0, size, size * 0.7);
    if (key === 'gamma-doppler') {
      grad.addColorStop(0, '#022c22'); grad.addColorStop(0.45, c1); grad.addColorStop(0.78, c2); grad.addColorStop(1, '#a7f3d0');
    } else if (key === 'marble-fade') {
      grad.addColorStop(0, '#1d4ed8'); grad.addColorStop(0.36, '#f472b6'); grad.addColorStop(0.7, '#fb923c'); grad.addColorStop(1, '#fef08a');
    } else if (key === 'fade') {
      grad.addColorStop(0, '#7c3aed'); grad.addColorStop(0.35, '#ec4899'); grad.addColorStop(0.68, '#f97316'); grad.addColorStop(1, '#facc15');
    } else {
      grad.addColorStop(0, '#0f172a'); grad.addColorStop(0.3, c1); grad.addColorStop(0.62, c2); grad.addColorStop(1, '#312e81');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    for (let row = -1; row < 7; row++) {
      ctx.beginPath();
      const base = row * 190;
      ctx.moveTo(-80, base + 90);
      ctx.bezierCurveTo(size * 0.2, base - 90, size * 0.35, base + 240, size * 0.58, base + 95);
      ctx.bezierCurveTo(size * 0.76, base - 35, size * 0.91, base + 180, size + 80, base + 18);
      ctx.strokeStyle = row % 2 ? 'rgba(255,255,255,0.52)' : c2;
      ctx.lineWidth = row % 2 ? 8 : 18;
      ctx.stroke();
    }
  } else if (key === 'damascus') {
    for (let y = -80; y < size + 100; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= size; x += 128) {
        ctx.quadraticCurveTo(x + 64, y + Math.sin((x + y) / 90) * 18, x + 128, y + Math.sin((x + y + 128) / 90) * 12);
      }
      ctx.strokeStyle = y % 48 ? c2 : 'rgba(255,255,255,0.8)';
      ctx.globalAlpha = y % 48 ? 0.72 : 0.92;
      ctx.lineWidth = y % 48 ? 4 : 2;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (key === 'case-hardened') {
    const colors = ['#1d4ed8', '#2563eb', '#d4a84e', '#93c5fd', '#7c3aed'];
    for (let row = -1; row < 8; row++) {
      for (let col = -1; col < 8; col++) {
        const x = col * 190 + ((row % 2) * 50);
        const y = row * 150;
        const n = Math.abs((row * 17 + col * 29) % colors.length);
        ctx.beginPath();
        ctx.moveTo(x, y); ctx.lineTo(x + 155, y + 20); ctx.lineTo(x + 120, y + 138); ctx.lineTo(x - 16, y + 105); ctx.closePath();
        ctx.fillStyle = colors[n]; ctx.globalAlpha = 0.78; ctx.fill();
        ctx.strokeStyle = '#dbeafe'; ctx.lineWidth = 3; ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  } else if (key === 'camo') {
    for (let i = 0; i < 90; i++) {
      const x = (i * 173) % size;
      const y = (i * 317) % size;
      const rx = 34 + (i * 29) % 70;
      const ry = 24 + (i * 37) % 54;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (i % 7) * 0.13, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? '#0f172a' : c2;
      ctx.globalAlpha = i % 3 === 0 ? 0.5 : 0.76;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (key === 'redline' || key === 'bloodsport' || key === 'tiger-tooth') {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(key === 'tiger-tooth' ? -Math.PI / 5 : Math.PI / 4);
    const spacing = key === 'tiger-tooth' ? 170 : 230;
    for (let x = -size; x < size; x += spacing) {
      ctx.fillStyle = key === 'tiger-tooth' ? c2 : c2;
      ctx.fillRect(x, -size, key === 'redline' ? 42 : 100, size * 2);
      ctx.fillStyle = key === 'tiger-tooth' ? '#7c2d12' : '#f8fafc';
      ctx.globalAlpha = 0.76;
      ctx.fillRect(x + (key === 'redline' ? 42 : 100), -size, 10, size * 2);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  } else if (key === 'crimson-web') {
    for (let cy = 0; cy <= size; cy += 400) {
      for (let cx = 0; cx <= size; cx += 430) {
        for (let ray = 0; ray < 10; ray++) {
          const angle = Math.PI * 2 * ray / 10;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(angle) * 330, cy + Math.sin(angle) * 330);
          ctx.strokeStyle = c2; ctx.globalAlpha = 0.78; ctx.lineWidth = 4; ctx.stroke();
        }
        for (let ring = 1; ring <= 4; ring++) {
          ctx.beginPath(); ctx.arc(cx, cy, ring * 62, 0.12, Math.PI * 2 - 0.12);
          ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 4; ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
  } else if (key === 'dragon-lore') {
    for (let y = -60; y < size + 80; y += 250) {
      for (let x = -40; x < size + 80; x += 270) {
        ctx.save();
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.moveTo(0, -36); ctx.lineTo(32, -12); ctx.lineTo(24, 28);
        ctx.lineTo(0, 48); ctx.lineTo(-24, 28); ctx.lineTo(-32, -12); ctx.closePath();
        ctx.fillStyle = c2;
        ctx.globalAlpha = 0.28;
        ctx.fill();
        ctx.strokeStyle = '#fef3c7'; ctx.globalAlpha = 0.88; ctx.lineWidth = 4;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-18, 8); ctx.lineTo(0, -18); ctx.lineTo(18, 8); ctx.lineTo(0, 29); ctx.closePath();
        ctx.strokeStyle = c2; ctx.globalAlpha = 0.94; ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#fff7cc'; ctx.globalAlpha = 0.9;
        ctx.beginPath(); ctx.arc(0, 4, 5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 0.8;
    for (let y = 30; y < size + 100; y += 320) {
      ctx.beginPath();
      ctx.moveTo(-60, y + 120);
      ctx.lineTo(size * 0.2, y + 120); ctx.lineTo(size * 0.32, y + 48);
      ctx.lineTo(size * 0.48, y + 174); ctx.lineTo(size * 0.64, y + 48);
      ctx.lineTo(size * 0.78, y + 120); ctx.lineTo(size + 70, y + 120);
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.strokeStyle = c2;
      ctx.lineWidth = 4;
      ctx.stroke();
    }
  } else {
    const accent = key === 'dragon-lore' || key === 'gold-arabesque' || key === 'empress' || key === 'inheritance' ? c2 : '#fff';
    for (let row = -1; row < 10; row++) {
      for (let col = -1; col < 10; col++) {
        const x = col * 136 + (row % 2) * 68;
        const y = row * 118;
        ctx.beginPath();
        ctx.moveTo(x, y + 48); ctx.quadraticCurveTo(x + 50, y - 12, x + 100, y + 48);
        ctx.quadraticCurveTo(x + 50, y + 108, x, y + 48);
        ctx.strokeStyle = accent; ctx.globalAlpha = 0.5; ctx.lineWidth = 4; ctx.stroke();
        ctx.beginPath(); ctx.arc(x + 50, y + 48, 12, 0, Math.PI * 2);
        ctx.fillStyle = accent; ctx.globalAlpha = 0.7; ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
}

function drawSkinThemeBump(ctx, size, key) {
  ctx.strokeStyle = '#b0b0b0';
  ctx.fillStyle = '#b0b0b0';
  if (key === 'asiimov') {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(-0.3);
    for (let x = -size; x < size * 1.5; x += 190) {
      ctx.fillStyle = x % 2 ? '#686868' : '#a0a0a0';
      ctx.fillRect(x, -size, 20, size * 2);
      ctx.fillStyle = '#7b7b7b';
      ctx.fillRect(x + 22, -size, 3, size * 2);
    }
    ctx.restore();
  } else if (key === 'hyperbeast') {
    for (let y = -80; y < size + 100; y += 96) {
      ctx.beginPath(); ctx.moveTo(-40, y + 24);
      ctx.bezierCurveTo(size * 0.24, y - 34, size * 0.36, y + 58, size * 0.62, y + 15);
      ctx.bezierCurveTo(size * 0.8, y - 24, size * 0.9, y + 44, size + 40, y + 2);
      ctx.lineWidth = 9; ctx.stroke();
    }
  } else if (key === 'dragon-lore') {
    for (let y = 48; y < size; y += 250) {
      for (let x = 48; x < size; x += 270) {
        ctx.beginPath();
        ctx.moveTo(x, y - 36); ctx.lineTo(x + 32, y - 12); ctx.lineTo(x + 24, y + 28);
        ctx.lineTo(x, y + 48); ctx.lineTo(x - 24, y + 28); ctx.lineTo(x - 32, y - 12);
        ctx.closePath();
        ctx.lineWidth = 5; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - 16, y + 8); ctx.lineTo(x, y - 18); ctx.lineTo(x + 16, y + 8); ctx.lineTo(x, y + 29);
        ctx.closePath(); ctx.lineWidth = 2; ctx.stroke();
      }
    }
  } else if (key === 'printstream') {
    for (let y = -60; y < size + 80; y += 72) {
      ctx.beginPath(); ctx.moveTo(-50, y + 22);
      ctx.bezierCurveTo(size * 0.25, y - 20, size * 0.45, y + 58, size + 50, y + 8);
      ctx.lineWidth = y % 2 ? 2 : 5; ctx.stroke();
    }
  } else if (key === 'tiger-tooth' || key === 'crimson-web') {
    for (let y = -50; y < size + 80; y += 92) {
      for (let x = -60; x < size + 90; x += 110) {
        ctx.beginPath();
        ctx.moveTo(x, y + 26); ctx.quadraticCurveTo(x + 48, y - 18, x + 92, y + 26);
        ctx.quadraticCurveTo(x + 48, y + 72, x, y + 26);
        ctx.lineWidth = 4; ctx.stroke();
      }
    }
  } else if (key === 'damascus' || key === 'doppler' || key === 'gamma-doppler' || key === 'marble-fade' || key === 'fade') {
    for (let y = -80; y < size + 90; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y);
      for (let x = 0; x <= size; x += 120) ctx.quadraticCurveTo(x + 60, y + Math.sin((x + y) / 90) * 14, x + 120, y);
      ctx.lineWidth = y % 48 ? 2 : 4; ctx.stroke();
    }
  } else {
    for (let x = -size; x < size * 2; x += 78) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - size, size);
      ctx.lineWidth = x % 156 ? 2 : 5; ctx.stroke();
    }
    for (let y = 40; y < size; y += 120) {
      ctx.beginPath();
      for (let x = 30; x < size; x += 120) {
        ctx.moveTo(x, y); ctx.lineTo(x + 18, y - 10); ctx.lineTo(x + 36, y);
      }
      ctx.lineWidth = 2; ctx.stroke();
    }
  }
}

function drawFinishMicrodetail(ctx, size, skinName, bump = false) {
  let seed = 0;
  for (let i = 0; i < skinName.length; i++) {
    seed = (seed * 31 + skinName.charCodeAt(i)) >>> 0;
  }
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  ctx.save();
  for (let i = 0; i < 520; i++) {
    const x = next() * size;
    const y = next() * size;
    const length = 5 + next() * 38;
    const angle = (next() - 0.5) * 0.35;
    const dark = next() > 0.48;
    ctx.globalAlpha = bump ? 0.18 + next() * 0.28 : 0.035 + next() * 0.09;
    ctx.strokeStyle = bump
      ? (dark ? '#5d5d5d' : '#b0b0b0')
      : (dark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)');
    ctx.lineWidth = bump ? 1 + next() * 2.2 : 0.45 + next() * 0.85;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.stroke();
  }
  for (let i = 0; i < 360; i++) {
    const x = next() * size;
    const y = next() * size;
    ctx.globalAlpha = bump ? 0.12 + next() * 0.22 : 0.025 + next() * 0.06;
    ctx.fillStyle = bump
      ? (next() > 0.5 ? '#5f5f5f' : '#b5b5b5')
      : (next() > 0.5 ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)');
    ctx.fillRect(x, y, bump ? 1.8 : 1, bump ? 1.8 : 1);
  }
  ctx.restore();
}

function createSkin3DTexture(c1, c2, pattern = 'stripe', skinName = '') {
  const skinTheme = getSkinTheme(skinName);
  if (skinTheme) {
    c1 = skinTheme.c1;
    c2 = skinTheme.c2;
    pattern = skinTheme.key;
  }
  const canvas = document.createElement('canvas');
  const size = 1024;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = c1;
  ctx.fillRect(0, 0, size, size);

  if (skinTheme) {
    drawSkinThemeTexture(ctx, size, skinTheme);
  } else if (pattern === 'fade') {
    const grad = ctx.createLinearGradient(0, 0, size, size * 0.45);
    grad.addColorStop(0, '#3b82f6');
    grad.addColorStop(0.28, c1);
    grad.addColorStop(0.58, c2);
    grad.addColorStop(0.82, c1);
    grad.addColorStop(1, '#fef08a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(-Math.PI / 5);
    for (let x = -size; x < size; x += 74) {
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(x, -size, 2, size * 2);
      ctx.fillStyle = 'rgba(8,12,24,0.06)';
      ctx.fillRect(x + 24, -size, 1, size * 2);
    }
    ctx.restore();
  } else if (pattern === 'hex') {
    const r = 42;
    for (let y = -r; y < size + r; y += r * 1.72) {
      for (let x = -r; x < size + r; x += r * 1.74) {
        const cx = x + (Math.round(y / (r * 1.72)) % 2) * (r * 0.87);
        for (let layer = 0; layer < 2; layer++) {
          const radius = r * (layer === 0 ? 1 : 0.68);
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const px = cx + radius * Math.cos(angle);
            const py = y + radius * Math.sin(angle);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = layer === 0 ? c2 : 'rgba(255,255,255,0.46)';
          ctx.globalAlpha = layer === 0 ? 0.78 : 0.62;
          ctx.lineWidth = layer === 0 ? 3 : 1.5;
          ctx.stroke();
        }
        ctx.globalAlpha = 0.58;
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.arc(cx, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  } else if (pattern === 'tiger') {
    for (let i = -120; i < size + 120; i += 92) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.bezierCurveTo(size * 0.2, i + 48, size * 0.42, i - 34, size * 0.62, i + 12);
      ctx.bezierCurveTo(size * 0.82, i + 48, size * 0.92, i - 26, size, i - 12);
      ctx.lineTo(size, i + 22);
      ctx.bezierCurveTo(size * 0.78, i + 68, size * 0.58, i + 2, size * 0.4, i + 34);
      ctx.bezierCurveTo(size * 0.18, i + 66, size * 0.08, i + 28, 0, i + 36);
      ctx.closePath();
      ctx.fillStyle = c2;
      ctx.globalAlpha = 0.88;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.36)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (pattern === 'camo') {
    for (let i = 0; i < 46; i++) {
      const x = (i * 173) % size;
      const y = (i * 317) % size;
      const rx = 34 + (i * 29) % 46;
      const ry = 24 + (i * 37) % 38;
      ctx.beginPath();
      ctx.moveTo(x - rx, y - ry * 0.35);
      ctx.bezierCurveTo(x - rx * 0.9, y - ry, x - rx * 0.22, y - ry * 1.05, x + rx * 0.18, y - ry * 0.62);
      ctx.bezierCurveTo(x + rx, y - ry * 0.82, x + rx * 1.08, y + ry * 0.1, x + rx * 0.55, y + ry * 0.38);
      ctx.bezierCurveTo(x + rx * 0.38, y + ry, x - rx * 0.32, y + ry * 0.82, x - rx * 0.54, y + ry * 0.56);
      ctx.bezierCurveTo(x - rx * 1.05, y + ry * 0.38, x - rx * 0.72, y - ry * 0.12, x - rx, y - ry * 0.35);
      ctx.fillStyle = i % 3 === 0 ? '#0f172a' : c2;
      ctx.globalAlpha = i % 3 === 0 ? 0.46 : 0.72;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (pattern === 'carbon') {
    const cell = 28;
    for (let y = 0; y < size; y += cell) {
      for (let x = 0; x < size; x += cell) {
        const offset = ((x / cell + y / cell) % 2) * (cell / 2);
        const block = ctx.createLinearGradient(x, y, x + cell, y + cell);
        block.addColorStop(0, 'rgba(255,255,255,0.22)');
        block.addColorStop(0.5, c2);
        block.addColorStop(1, 'rgba(0,0,0,0.42)');
        ctx.fillStyle = block;
        ctx.globalAlpha = 0.62;
        ctx.fillRect(x + offset, y, cell / 2, cell / 2);
        ctx.fillRect(x + cell / 2 - offset, y + cell / 2, cell / 2, cell / 2);
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(x + offset, y, cell / 2, 1.5);
        ctx.fillRect(x + offset, y, 1.5, cell / 2);
      }
    }
    ctx.globalAlpha = 1;
  } else {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(Math.PI / 6);
    for (let x = -size; x < size; x += 48) {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(x + 22, -size, 3, size * 2);
      ctx.fillStyle = c2;
      ctx.globalAlpha = 0.9;
      ctx.fillRect(x, -size, 20, size * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.38)';
      ctx.fillRect(x + 1, -size, 2, size * 2);
      ctx.fillStyle = 'rgba(10,15,28,0.42)';
      ctx.fillRect(x + 17, -size, 2, size * 2);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  drawFinishMicrodetail(ctx, size, skinName);

  ctx.save();
  ctx.globalAlpha = 0.1;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1;
  for (let i = 0; i < 52; i++) {
    const x = (i * 193) % size;
    const y = (i * 307) % size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 12 + (i % 11), y - 3);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffffff';
  for (let y = 13; y < size; y += 34) {
    for (let x = ((y / 34) % 2) * 17; x < size; x += 34) {
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }
  ctx.restore();

  const finish = ctx.createLinearGradient(0, 0, 0, size);
  finish.addColorStop(0, 'rgba(255,255,255,0.14)');
  finish.addColorStop(0.38, 'rgba(255,255,255,0.015)');
  finish.addColorStop(1, 'rgba(0,0,0,0.2)');
  ctx.fillStyle = finish;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.encoding = THREE.sRGBEncoding;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.anisotropy = threeRenderer ? threeRenderer.capabilities.getMaxAnisotropy() : 1;
  tex.generateMipmaps = true;
  return tex;
}

function createSkin3DBumpTexture(pattern, skinName = '') {
  const skinTheme = getSkinTheme(skinName);
  if (skinTheme) pattern = skinTheme.key;
  const canvas = document.createElement('canvas');
  const size = 1024;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  if (skinTheme) {
    drawSkinThemeBump(ctx, size, skinTheme.key);
  } else if (pattern === 'hex') {
    const r = 42;
    for (let y = -r; y < size + r; y += r * 1.72) {
      for (let x = -r; x < size + r; x += r * 1.74) {
        const cx = x + (Math.round(y / (r * 1.72)) % 2) * (r * 0.87);
        for (let layer = 0; layer < 2; layer++) {
          const radius = r * (layer === 0 ? 1 : 0.68);
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const px = cx + radius * Math.cos(angle);
            const py = y + radius * Math.sin(angle);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = layer === 0 ? '#565656' : '#b4b4b4';
          ctx.lineWidth = layer === 0 ? 5 : 2;
          ctx.stroke();
        }
      }
    }
  } else if (pattern === 'tiger') {
    for (let y = -100; y < size + 100; y += 92) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(size * 0.3, y + 34, size * 0.6, y - 28, size, y + 8);
      ctx.strokeStyle = '#595959';
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, y - 5);
      ctx.bezierCurveTo(size * 0.3, y + 29, size * 0.6, y - 33, size, y + 3);
      ctx.strokeStyle = '#a0a0a0';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (pattern === 'stripe') {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(Math.PI / 6);
    for (let x = -size; x < size; x += 48) {
      ctx.fillStyle = '#a0a0a0';
      ctx.fillRect(x, -size, 20, size * 2);
      ctx.fillStyle = '#585858';
      ctx.fillRect(x + 20, -size, 5, size * 2);
    }
    ctx.restore();
  } else if (pattern === 'camo') {
    for (let i = 0; i < 46; i++) {
      const x = (i * 173) % size;
      const y = (i * 317) % size;
      const rx = 34 + (i * 29) % 46;
      const ry = 24 + (i * 37) % 38;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (i % 5) * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? '#626262' : '#9a9a9a';
      ctx.fill();
    }
  } else if (pattern === 'carbon') {
    const cell = 28;
    for (let y = 0; y < size; y += cell) {
      for (let x = 0; x < size; x += cell) {
        const light = (x / cell + y / cell) % 2 === 0;
        ctx.fillStyle = light ? '#a0a0a0' : '#626262';
        ctx.fillRect(x, y, cell / 2, cell / 2);
        ctx.fillRect(x + cell / 2, y + cell / 2, cell / 2, cell / 2);
        ctx.fillStyle = light ? '#6a6a6a' : '#a0a0a0';
        ctx.fillRect(x + cell / 2, y, cell / 2, cell / 2);
        ctx.fillRect(x, y + cell / 2, cell / 2, cell / 2);
      }
    }
  } else if (pattern === 'fade') {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(-Math.PI / 5);
    for (let x = -size; x < size; x += 74) {
      ctx.fillStyle = '#999999';
      ctx.fillRect(x, -size, 3, size * 2);
      ctx.fillStyle = '#6f6f6f';
      ctx.fillRect(x + 24, -size, 2, size * 2);
    }
    ctx.restore();
  }

  drawFinishMicrodetail(ctx, size, skinName, true);

  ctx.save();
  ctx.globalAlpha = 0.36;
  ctx.strokeStyle = '#b0b0b0';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 72; i++) {
    const x = (i * 193) % size;
    const y = (i * 307) % size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 8 + (i % 9), y - 2);
    ctx.stroke();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.anisotropy = threeRenderer ? threeRenderer.capabilities.getMaxAnisotropy() : 1;
  texture.generateMipmaps = true;
  return texture;
}

function makeExtrudedMesh(shape, depth, bevelSize, material, centerZ = true) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: depth,
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize: bevelSize,
    bevelSegments: 4
  });
  if (centerZ) {
    geo.translate(0, 0, -depth / 2);
  }
  return new THREE.Mesh(geo, material);
}

function makeRoundedBoxMesh(width, height, depth, radius, bevelSize, material) {
  const r = Math.min(radius, width / 2, height / 2);
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2 + r, -height / 2);
  shape.lineTo(width / 2 - r, -height / 2);
  shape.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + r);
  shape.lineTo(width / 2, height / 2 - r);
  shape.quadraticCurveTo(width / 2, height / 2, width / 2 - r, height / 2);
  shape.lineTo(-width / 2 + r, height / 2);
  shape.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - r);
  shape.lineTo(-width / 2, -height / 2 + r);
  shape.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + r, -height / 2);
  shape.closePath();
  return makeExtrudedMesh(shape, depth, bevelSize, material);
}

function ensureThreeInitialized() {
  const container = document.getElementById('threeContainer');
  if (!container) return false;

  if (typeof THREE === 'undefined') {
    let fallback = document.getElementById('fallback25D');
    if (!fallback) {
      fallback = document.createElement('div');
      fallback.id = 'fallback25D';
      fallback.style.cssText = 'position:absolute; inset:0; display:flex; align-items:center; justify-content:center; pointer-events:none;';
      container.appendChild(fallback);
    }
    const s = state.inspectSkin;
    if (s) {
      fallback.innerHTML = `<div style="transform:scale(2.6); filter:drop-shadow(0 18px 20px rgba(0,0,0,0.9));">${renderSkinSVG(s.type, s.c1, s.c2, s.pattern, s.weapon, s.skin)}</div>`;
    }
    return false;
  }

  const w = container.clientWidth || 720;
  const h = container.clientHeight || 320;

  if (!threeRenderer) {
    threeScene = new THREE.Scene();
    threeCamera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    threeCamera.position.set(1.85, 0.75, 5.1);
    threeCamera.lookAt(0, 0, 0);

    threeRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    threeRenderer.setSize(w, h);
    threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    threeRenderer.domElement.style.display = 'block';
    threeRenderer.domElement.style.width = '100%';
    threeRenderer.domElement.style.height = '100%';
    container.prepend(threeRenderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    threeScene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(4, 6, 5);
    threeScene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.75);
    fillLight.position.set(-4, 2, 4);
    threeScene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.0);
    rimLight.position.set(-5, -2, -4);
    threeScene.add(rimLight);

    const grid = new THREE.GridHelper(6, 16, 0x334155, 0x1e293b);
    grid.position.y = -1.15;
    threeScene.add(grid);

    weaponGroup3D = new THREE.Group();
    threeScene.add(weaponGroup3D);

    container.addEventListener('mousedown', (e) => {
      isThreeDragging = true;
      state.inspectAutoSpin = false;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isThreeDragging || !weaponGroup3D) return;
      const dx = e.clientX - prevMouseX;
      const dy = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      weaponGroup3D.rotation.y += dx * 0.012;
      weaponGroup3D.rotation.x = Math.max(-1.1, Math.min(1.1, weaponGroup3D.rotation.x + dy * 0.01));
    });

    window.addEventListener('mouseup', () => { isThreeDragging = false; });

    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      threeCamera.position.z = Math.max(2.3, Math.min(8.5, threeCamera.position.z + e.deltaY * 0.004));
    }, { passive: false });

    function animate3D() {
      requestAnimationFrame(animate3D);
      if (!threeRenderer || !threeScene || !threeCamera) return;
      if (weaponGroup3D && state.inspectAutoSpin && !document.getElementById('inspectView').classList.contains('hidden')) {
        weaponGroup3D.rotation.y += 0.01;
      }
      if (charmGroup3D) {
        charmGroup3D.rotation.z = Math.sin(Date.now() * 0.004) * 0.22;
      }
      threeRenderer.render(threeScene, threeCamera);
    }
    animate3D();
  } else {
    threeCamera.aspect = w / h;
    threeCamera.updateProjectionMatrix();
    threeRenderer.setSize(w, h);
  }
  return true;
}

window.addEventListener('resize', () => {
  if (!document.getElementById('inspectView').classList.contains('hidden')) {
    ensureThreeInitialized();
  }
});

function build3DModelForSkin(skin, stickers = [], charm = null) {
  if (!ensureThreeInitialized() || !weaponGroup3D) return;

  const oldGeometries = new Set();
  const oldMaterials = new Set();
  const oldTextures = new Set();
  weaponGroup3D.traverse(object => {
    if (!object.isMesh) return;
    oldGeometries.add(object.geometry);
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach(material => {
      oldMaterials.add(material);
      Object.keys(material).forEach(key => {
        const value = material[key];
        if (value && value.isTexture) oldTextures.add(value);
      });
    });
  });
  oldGeometries.forEach(geometry => geometry.dispose());
  oldTextures.forEach(texture => texture.dispose());
  oldMaterials.forEach(material => material.dispose());

  while (weaponGroup3D.children.length > 0) {
    weaponGroup3D.remove(weaponGroup3D.children[0]);
  }
  charmGroup3D = null;

  const skinTexture = createSkin3DTexture(skin.c1, skin.c2, skin.pattern, skin.skin);

  const matMain = new THREE.MeshStandardMaterial({
    map: skinTexture,
    bumpMap: createSkin3DBumpTexture(skin.pattern, skin.skin),
    bumpScale: 0.032,
    metalness: 0.36,
    roughness: 0.4,
    wireframe: state.inspectWireframe
  });
  const matAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color(skin.c2),
    metalness: 0.62,
    roughness: 0.3,
    wireframe: state.inspectWireframe
  });
  const matDark = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.18,
    roughness: 0.58,
    wireframe: state.inspectWireframe
  });
  const matSteel = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.78,
    roughness: 0.3,
    wireframe: state.inspectWireframe
  });
  const matWood = new THREE.MeshStandardMaterial({
    color: 0x5c2408,
    metalness: 0.08,
    roughness: 0.76,
    wireframe: state.inspectWireframe
  });
  const matRubber = new THREE.MeshStandardMaterial({
    color: 0x111827,
    metalness: 0.04,
    roughness: 0.82,
    wireframe: state.inspectWireframe
  });

  const model = getWeaponModelKey(skin.weapon);

  if (model === 'sticker') {
    const makeDecalShape = (radius, points = 8, rotation = 0) => {
      const shape = new THREE.Shape();
      for (let i = 0; i < points; i++) {
        const angle = (Math.PI * 2 * i) / points + rotation;
        const x = Math.cos(angle) * radius * (i % 2 === 0 ? 1 : 0.88);
        const y = Math.sin(angle) * radius * (i % 2 === 0 ? 1 : 0.88);
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }
      shape.closePath();
      return shape;
    };
    const backing = makeExtrudedMesh(makeDecalShape(1.12), 0.055, 0.025, matDark);
    const faceMaterial = matMain.clone();
    faceMaterial.metalness = 0.68;
    faceMaterial.roughness = 0.24;
    const face = makeExtrudedMesh(makeDecalShape(1.02), 0.025, 0.012, faceMaterial);
    face.position.z = 0.05;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.94, 0.024, 8, 48), matSteel);
    rim.position.z = 0.095;
    const innerRim = new THREE.Mesh(new THREE.TorusGeometry(0.81, 0.009, 6, 48), matAccent);
    innerRim.position.z = 0.096;
    const star = makeExtrudedMesh(makeDecalShape(0.49, 10, -Math.PI / 2), 0.018, 0.008, matAccent);
    star.position.z = 0.09;
    const centerGem = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), matSteel);
    centerGem.position.z = 0.145;
    const foilFlashes = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6;
      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), matSteel);
      glint.position.set(Math.cos(angle) * 0.68, Math.sin(angle) * 0.68, 0.12);
      foilFlashes.push(glint);
    }
    weaponGroup3D.add(backing, face, rim, innerRim, star, centerGem, ...foilFlashes);
    const stickerMonogram = getStickerMonogram(skin.skin);
    if (stickerMonogram) {
      const logoCanvas = document.createElement('canvas');
      logoCanvas.width = 512;
      logoCanvas.height = 160;
      const logoContext = logoCanvas.getContext('2d');
      logoContext.font = '900 96px Arial';
      logoContext.textAlign = 'center';
      logoContext.textBaseline = 'middle';
      logoContext.lineJoin = 'round';
      logoContext.lineWidth = 12;
      logoContext.strokeStyle = '#111827';
      logoContext.strokeText(stickerMonogram, 256, 82, 470);
      logoContext.fillStyle = '#ffffff';
      logoContext.fillText(stickerMonogram, 256, 82, 470);
      const logoTexture = new THREE.CanvasTexture(logoCanvas);
      logoTexture.encoding = THREE.sRGBEncoding;
      const logoMaterial = new THREE.MeshBasicMaterial({ map: logoTexture, transparent: true, depthWrite: false });
      const logo = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.32), logoMaterial);
      logo.position.set(0, -0.02, 0.17);
      weaponGroup3D.add(logo);
    }
    return;
  }

  if (model === 'charm') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 14, 28), matSteel);
    ring.position.y = 0.92;
    const upperLink = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.025, 8, 18), matSteel);
    upperLink.position.y = 0.68;
    upperLink.rotation.x = Math.PI / 2;
    const lowerLink = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.022, 8, 18), matSteel);
    lowerLink.position.y = 0.56;

    const charmShape = new THREE.Shape();
    charmShape.moveTo(-0.37, -0.43);
    charmShape.quadraticCurveTo(-0.52, -0.15, -0.43, 0.27);
    charmShape.quadraticCurveTo(-0.35, 0.51, 0, 0.5);
    charmShape.quadraticCurveTo(0.35, 0.51, 0.43, 0.27);
    charmShape.quadraticCurveTo(0.52, -0.15, 0.37, -0.43);
    charmShape.quadraticCurveTo(0, -0.56, -0.37, -0.43);
    const body = makeExtrudedMesh(charmShape, 0.42, 0.085, matMain);
    const faceplate = makeRoundedBoxMesh(0.6, 0.48, 0.045, 0.14, 0.018, matAccent);
    faceplate.position.set(0, 0.01, 0.225);
    const brow = makeRoundedBoxMesh(0.48, 0.08, 0.045, 0.025, 0.01, matDark);
    brow.position.set(0, 0.34, 0.25);
    const eyeSockets = [-0.16, 0.16].map(x => {
      const socket = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 12), matDark);
      socket.scale.set(1, 1.12, 0.42);
      socket.position.set(x, 0.14, 0.27);
      return socket;
    });
    const eyes = [-0.16, 0.16].map(x => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.064, 16, 12), matSteel);
      eye.position.set(x, 0.14, 0.31);
      return eye;
    });
    const pupils = [-0.16, 0.16].map(x => {
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.029, 12, 10), matRubber);
      pupil.position.set(x, 0.14, 0.366);
      return pupil;
    });
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 10), matSteel);
    nose.scale.set(1.2, 0.8, 0.55);
    nose.position.set(0, 0.015, 0.33);
    const mouthCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.13, -0.08, 0.32),
      new THREE.Vector3(-0.07, -0.14, 0.34),
      new THREE.Vector3(0, -0.11, 0.35),
      new THREE.Vector3(0.07, -0.14, 0.34),
      new THREE.Vector3(0.13, -0.08, 0.32)
    ]);
    const mouth = new THREE.Mesh(new THREE.TubeGeometry(mouthCurve, 16, 0.012, 6, false), matRubber);
    const cheekPads = [-1, 1].map(side => {
      const cheek = makeRoundedBoxMesh(0.16, 0.055, 0.02, 0.025, 0.007, matSteel);
      cheek.position.set(side * 0.24, -0.015, 0.31);
      cheek.rotation.z = side * -0.18;
      return cheek;
    });
    const feet = [-1, 1].map(side => {
      const foot = makeRoundedBoxMesh(0.22, 0.12, 0.22, 0.04, 0.014, matDark);
      foot.position.set(side * 0.18, -0.48, 0.02);
      return foot;
    });
    const sideStuds = [-1, 1].map(side => {
      const stud = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), matSteel);
      stud.position.set(side * 0.44, -0.08, 0.18);
      return stud;
    });
    const charmDetails = [];
    const charmName = (skin.skin || '').toLowerCase();
    if (charmName.includes('whisker')) {
      [-1, 1].forEach(side => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.28, 4), matAccent);
        ear.position.set(side * 0.25, 0.54, 0.04);
        ear.rotation.z = side * 0.18;
        charmDetails.push(ear);
        for (let line = 0; line < 3; line++) {
          const whisker = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.012), matSteel);
          whisker.position.set(side * 0.36, -0.02 - line * 0.045, 0.24);
          whisker.rotation.z = side * (0.08 + line * 0.1);
          charmDetails.push(whisker);
        }
      });
    } else if (charmName.includes('cap gun') || charmName.includes('pocket awp') || charmName.includes('titeenium awp') || charmName.includes('die-cast')) {
      const miniReceiver = makeRoundedBoxMesh(0.54, 0.15, 0.15, 0.04, 0.02, matAccent);
      miniReceiver.position.set(0.3, -0.08, 0.25);
      const miniBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 12), matSteel);
      miniBarrel.rotation.z = Math.PI / 2;
      miniBarrel.position.set(0.68, -0.05, 0.25);
      const miniGrip = makeRoundedBoxMesh(0.13, 0.24, 0.13, 0.04, 0.02, matDark);
      miniGrip.position.set(0.2, -0.25, 0.22);
      charmDetails.push(miniReceiver, miniBarrel, miniGrip);
      if (charmName.includes('die-cast')) {
        const miniStock = makeRoundedBoxMesh(0.28, 0.12, 0.14, 0.035, 0.015, matAccent);
        miniStock.position.set(-0.08, -0.08, 0.24);
        charmDetails.push(miniStock);
      }
    } else if (charmName.includes('whittle knife')) {
      const miniHandle = makeRoundedBoxMesh(0.3, 0.12, 0.13, 0.035, 0.014, matDark);
      miniHandle.position.set(-0.16, -0.06, 0.26);
      const bladeShape = new THREE.Shape();
      bladeShape.moveTo(-0.02, -0.02);
      bladeShape.lineTo(0.28, 0.06);
      bladeShape.lineTo(0.38, 0.14);
      bladeShape.lineTo(0.12, 0.12);
      bladeShape.closePath();
      const miniBlade = makeExtrudedMesh(bladeShape, 0.035, 0.008, matSteel);
      miniBlade.position.set(0.02, -0.08, 0.23);
      charmDetails.push(miniHandle, miniBlade);
    } else if (charmName.includes('karat')) {
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.045, 32), matAccent);
      coin.rotation.x = Math.PI / 2;
      coin.position.set(0, -0.1, 0.27);
      const coinRim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.015, 8, 24), matSteel);
      coinRim.position.set(0, -0.1, 0.3);
      charmDetails.push(coin, coinRim);
    } else if (charmName.includes('ava')) {
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.31, 16, 12), matDark);
      hair.scale.set(1, 0.54, 0.72);
      hair.position.set(0, 0.42, 0.02);
      const ponytail = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), matAccent);
      ponytail.position.set(-0.4, 0.23, -0.05);
      charmDetails.push(hair, ponytail);
    } else if (charmName.includes('backsplash')) {
      [-1, 1].forEach(side => {
        const splash = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), matAccent);
        splash.scale.set(0.65, 1.5, 0.6);
        splash.position.set(side * 0.5, -0.18, 0.1);
        charmDetails.push(splash);
      });
    }
    weaponGroup3D.add(
      ring, upperLink, lowerLink, body, faceplate, brow, ...eyeSockets, ...eyes, ...pupils,
      nose, mouth, ...cheekPads, ...feet, ...sideStuds, ...charmDetails
    );
    return;
  }

  if (model === 'zeus') {
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-0.88, 0.42);
    bodyShape.lineTo(0.52, 0.42);
    bodyShape.quadraticCurveTo(0.8, 0.34, 0.78, 0.08);
    bodyShape.lineTo(0.38, -0.08);
    bodyShape.lineTo(0.24, -0.46);
    bodyShape.lineTo(-0.02, -0.46);
    bodyShape.lineTo(-0.2, -0.08);
    bodyShape.lineTo(-0.72, -0.08);
    bodyShape.quadraticCurveTo(-0.92, 0.02, -0.88, 0.42);
    bodyShape.closePath();
    const body = makeExtrudedMesh(bodyShape, 0.36, 0.06, matMain);
    const battery = makeRoundedBoxMesh(0.72, 0.24, 0.31, 0.07, 0.025, matDark);
    battery.position.set(-0.18, 0.23, 0.035);
    const batteryTrim = makeRoundedBoxMesh(0.56, 0.045, 0.018, 0.018, 0.008, matAccent);
    batteryTrim.position.set(-0.18, 0.24, 0.205);
    const gripRibs = [];
    for (let rib = 0; rib < 4; rib++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, 0.02), matSteel);
      line.position.set(0.12, -0.15 - rib * 0.065, 0.19);
      line.rotation.z = -0.18;
      gripRibs.push(line);
    }
    const prongs = [-0.12, 0.12].map(offset => {
      const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.42, 12), matSteel);
      prong.rotation.z = Math.PI / 2;
      prong.position.set(0.89, 0.22 + offset, 0);
      return prong;
    });
    const prongInsulators = [-0.12, 0.12].map(offset => {
      const insulator = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 12), matDark);
      insulator.rotation.z = Math.PI / 2;
      insulator.position.set(0.68, 0.22 + offset, 0);
      return insulator;
    });
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 10, 20), matAccent);
    coil.position.set(0.22, 0.42, 0.04);
    const safety = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.12), matSteel);
    safety.position.set(-0.66, 0.47, 0);
    const trigger = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 16, Math.PI), matSteel);
    trigger.rotation.z = Math.PI;
    trigger.position.set(-0.08, -0.1, 0.02);
    weaponGroup3D.add(body, battery, batteryTrim, ...gripRibs, ...prongs, ...prongInsulators, coil, safety, trigger);
    return;
  }

  if (model === 'karambit') {
    const handleShape = new THREE.Shape();
    handleShape.moveTo(-1.35, 0.06);
    handleShape.quadraticCurveTo(-0.75, 0.24, -0.15, 0.14);
    handleShape.lineTo(-0.15, -0.12);
    handleShape.quadraticCurveTo(-0.75, -0.02, -1.35, -0.18);
    handleShape.closePath();
    const handle = makeExtrudedMesh(handleShape, 0.2, 0.03, matDark);

    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 16, 32), matSteel);
    ringOuter.position.set(-1.54, -0.04, 0);
    const ringAccent = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 12, 24), matAccent);
    ringAccent.position.set(-1.54, -0.04, 0.04);

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.15, 0.14);
    bladeShape.bezierCurveTo(0.45, 0.12, 1.05, -0.15, 1.48, -0.68);
    bladeShape.bezierCurveTo(1.02, -0.46, 0.45, -0.22, -0.15, -0.12);
    bladeShape.closePath();
    const blade = makeExtrudedMesh(bladeShape, 0.06, 0.02, matMain);
    const fullerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.02, 0.02, 0.052),
      new THREE.Vector3(0.48, -0.015, 0.052),
      new THREE.Vector3(0.98, -0.2, 0.052),
      new THREE.Vector3(1.35, -0.52, 0.052)
    ]);
    const fuller = new THREE.Mesh(new THREE.TubeGeometry(fullerCurve, 24, 0.012, 6, false), matSteel);

    weaponGroup3D.add(handle, ringOuter, ringAccent, blade, fuller);
    return;
  }

  if (model === 'butterfly') {
    const topHandle = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.12, 0.18), matDark);
    topHandle.position.set(-0.88, 0.13, 0);
    topHandle.rotation.z = 0.07;

    const botHandle = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.12, 0.18), matDark);
    botHandle.position.set(-0.88, -0.13, 0);
    botHandle.rotation.z = -0.07;

    const pin1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 12), matAccent);
    pin1.rotation.x = Math.PI / 2;
    pin1.position.set(-0.24, 0.11, 0);
    const pin2 = pin1.clone();
    pin2.position.set(-0.24, -0.11, 0);
    const handleGrooves = [];
    for (let groove = 0; groove < 5; groove++) {
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.075, 0.015), matSteel);
      ridge.position.set(-1.28 + groove * 0.19, 0.13, 0.1);
      handleGrooves.push(ridge);
      const lowerRidge = ridge.clone();
      lowerRidge.position.y = -0.13;
      handleGrooves.push(lowerRidge);
    }

    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.12), matAccent);
    latch.position.set(-1.58, -0.16, 0);

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.22, 0.12);
    bladeShape.lineTo(1.05, 0.12);
    bladeShape.lineTo(1.52, 0.0);
    bladeShape.lineTo(1.05, -0.12);
    bladeShape.lineTo(-0.22, -0.12);
    bladeShape.closePath();
    const blade = makeExtrudedMesh(bladeShape, 0.05, 0.02, matMain);

    weaponGroup3D.add(topHandle, botHandle, pin1, pin2, latch, blade, ...handleGrooves);
    return;
  }

  if (model === 'bayonet' || model === 'knife') {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 1.15, 16), matDark);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(-0.85, 0, 0);

    for (let i = 0; i < 4; i++) {
      const gripRing = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.015, 8, 20), matAccent);
      gripRing.rotation.y = Math.PI / 2;
      gripRing.position.set(-1.2 + i * 0.22, 0, 0);
      weaponGroup3D.add(gripRing);
    }

    const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 16), matSteel);
    pommel.rotation.z = Math.PI / 2;
    pommel.position.set(-1.46, 0, 0);
    const handleSpine = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.035, 0.018), matSteel);
    handleSpine.position.set(-0.86, 0.14, 0.1);

    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.24), matSteel);
    guard.position.set(-0.24, 0.02, 0);
    const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 10, 20), matSteel);
    muzzleRing.position.set(-0.24, 0.24, 0);

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.2, 0.16);
    bladeShape.lineTo(1.08, 0.16);
    bladeShape.quadraticCurveTo(1.34, 0.12, 1.56, -0.02);
    bladeShape.lineTo(1.12, -0.16);
    bladeShape.lineTo(-0.2, -0.16);
    bladeShape.closePath();
    const blade = makeExtrudedMesh(bladeShape, 0.055, 0.022, matMain);
    const fuller = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.018, 0.012), matSteel);
    fuller.position.set(0.52, 0.015, 0.063);

    for (let t = 0; t < 6; t++) {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.07, 4), matSteel);
      tooth.position.set(0.05 + t * 0.15, 0.19, 0);
      weaponGroup3D.add(tooth);
    }

    weaponGroup3D.add(handle, handleSpine, pommel, guard, muzzleRing, blade, fuller);
    return;
  }

  if (model === 'gloves') {
    [-0.78, 0.78].forEach((offsetX, idx) => {
      const side = idx === 0 ? -1 : 1;
      const palmShape = new THREE.Shape();
      palmShape.moveTo(-0.3, -0.45);
      palmShape.lineTo(-0.4, -0.06);
      palmShape.quadraticCurveTo(-0.46, 0.22, -0.32, 0.34);
      palmShape.lineTo(0.28, 0.34);
      palmShape.quadraticCurveTo(0.46, 0.22, 0.4, -0.06);
      palmShape.lineTo(0.3, -0.45);
      palmShape.closePath();
      const palm = makeExtrudedMesh(palmShape, 0.34, 0.065, matMain);
      palm.position.set(offsetX, -0.02, 0);
      palm.rotation.z = side * -0.08;

      const palmGrip = makeRoundedBoxMesh(0.48, 0.28, 0.045, 0.08, 0.018, matRubber);
      palmGrip.position.set(offsetX, -0.14, 0.19);
      palmGrip.rotation.z = side * 0.12;
      const palmRibs = [];
      for (let rib = 0; rib < 5; rib++) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.018, 0.018), matSteel);
        line.position.set(offsetX, -0.24 + rib * 0.05, 0.22);
        line.rotation.z = side * 0.12;
        palmRibs.push(line);
      }

      const cuff = makeRoundedBoxMesh(0.74, 0.3, 0.4, 0.09, 0.045, matRubber);
      cuff.position.set(offsetX, -0.56, 0);
      const cuffBand = makeRoundedBoxMesh(0.78, 0.07, 0.42, 0.025, 0.02, matSteel);
      cuffBand.position.set(offsetX, -0.39, 0.015);
      const cuffStrap = makeRoundedBoxMesh(0.46, 0.12, 0.055, 0.035, 0.018, matMain);
      cuffStrap.position.set(offsetX, -0.55, 0.23);
      const cuffLatch = makeRoundedBoxMesh(0.15, 0.08, 0.025, 0.025, 0.01, matAccent);
      cuffLatch.position.set(offsetX, -0.55, 0.27);

      const backhand = makeRoundedBoxMesh(0.72, 0.34, 0.09, 0.11, 0.035, matDark);
      backhand.position.set(offsetX, 0.12, 0.205);
      const backhandInset = makeRoundedBoxMesh(0.54, 0.21, 0.035, 0.075, 0.014, matMain);
      backhandInset.position.set(offsetX, 0.12, 0.27);
      const knuckles = [];
      for (let finger = 0; finger < 4; finger++) {
        const x = offsetX - 0.27 + finger * 0.18;
        const pad = makeRoundedBoxMesh(0.15, 0.13, 0.055, 0.05, 0.02, matAccent);
        pad.position.set(x, 0.3, 0.25);
        pad.rotation.z = side * (finger - 1.5) * 0.045;
        knuckles.push(pad);
        const stitch = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, 0.012), matSteel);
        stitch.position.set(x, 0.29, 0.285);
        knuckles.push(stitch);
      }

      const fingerMeshes = [];
      const fingerLengths = [0.37, 0.46, 0.43, 0.35];
      for (let finger = 0; finger < 4; finger++) {
        const x = offsetX - 0.27 + finger * 0.18;
        const length = fingerLengths[finger];
        const baseY = 0.34 + length / 2;
        const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.071, 0.078, length * 0.56, 12), matMain);
        lower.position.set(x, baseY - length * 0.22, 0.01);
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.071, length * 0.44, 12), matMain);
        upper.position.set(x + (finger - 1.5) * 0.012, baseY + length * 0.28, 0.01);
        const fingertip = new THREE.Mesh(new THREE.SphereGeometry(0.067, 12, 8), matMain);
        fingertip.scale.set(1, 0.82, 0.92);
        fingertip.position.set(x + (finger - 1.5) * 0.018, 0.34 + length, 0.01);
        const nailPad = makeRoundedBoxMesh(0.075, 0.065, 0.018, 0.025, 0.008, matDark);
        nailPad.position.set(x + (finger - 1.5) * 0.018, 0.34 + length - 0.035, 0.073);
        fingerMeshes.push(lower, upper, fingertip, nailPad);
        [0.42 + length * 0.38, 0.42 + length * 0.72].forEach(y => {
          const seam = new THREE.Mesh(new THREE.TorusGeometry(0.069, 0.008, 6, 14), matRubber);
          seam.rotation.x = Math.PI / 2;
          seam.position.set(x, y, 0.01);
          fingerMeshes.push(seam);
        });
      }
      const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.36, 14), matMain);
      thumb.position.set(offsetX + side * 0.42, -0.005, 0.055);
      thumb.rotation.z = side * 0.72;
      const thumbTip = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 10), matMain);
      thumbTip.position.set(offsetX + side * 0.54, 0.12, 0.06);
      const thumbGuard = makeRoundedBoxMesh(0.19, 0.16, 0.05, 0.045, 0.014, matAccent);
      thumbGuard.position.set(offsetX + side * 0.43, 0.02, 0.16);
      const closureStitches = [];
      for (let stitch = 0; stitch < 6; stitch++) {
        const mark = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.014, 0.012), matSteel);
        mark.position.set(offsetX - 0.18 + stitch * 0.072, -0.54, 0.266);
        closureStitches.push(mark);
      }
      weaponGroup3D.add(
        palm, palmGrip, ...palmRibs, cuff, cuffBand, cuffStrap, cuffLatch, backhand, backhandInset,
        ...knuckles, ...fingerMeshes, thumb, thumbTip, thumbGuard, ...closureStitches
      );
    });
    return;
  }

  const isPistol = model === 'pistol' || model === 'deagle' || model === 'revolver' || model === 'usps' || model === 'tec9';
  const isRevolver = model === 'revolver';
  const isP90 = model === 'p90';
  const isBullpup = model === 'bullpup';
  const isIntegratedStock = isBullpup || isP90;
  const isCompactRifle = model === 'compact-rifle' || model === 'galil';
  const isSMG = model === 'smg' || isP90;
  const isSawedOff = model === 'sawedoff';
  const isShotgun = model === 'shotgun' || isSawedOff;
  const isG3SG1 = model === 'g3sg1';
  const isScar20 = model === 'scar20';
  const isSniper = model === 'awp' || model === 'sniper' || isG3SG1 || isScar20;
  const isM249 = model === 'm249';
  const isNegev = model === 'negev';
  const isMachineGun = isM249 || isNegev;
  const bodyLen = isPistol
    ? (isRevolver ? 1.78 : model === 'deagle' ? 1.72 : model === 'tec9' ? 1.68 : 1.5)
    : isM249 ? 2.85 : isNegev ? 3.05 : isP90 ? 2.25 : isSMG ? 2.05 : isSawedOff ? 1.95 : isBullpup ? 2.45 : isCompactRifle ? 2.35 : isShotgun ? 2.55 : isSniper ? 2.8 : 2.55;
  const receiverDepth = isPistol ? (isRevolver ? 0.42 : 0.34) : isMachineGun ? 0.5 : isBullpup ? 0.46 : 0.42;

  const recShape = new THREE.Shape();
  if (model === 'ak47') {
    recShape.moveTo(-bodyLen * 0.5, -0.13);
    recShape.lineTo(-bodyLen * 0.36, -0.19);
    recShape.lineTo(bodyLen * 0.34, -0.16);
    recShape.lineTo(bodyLen * 0.46, -0.08);
    recShape.lineTo(bodyLen * 0.47, 0.1);
    recShape.lineTo(bodyLen * 0.35, 0.19);
    recShape.lineTo(-bodyLen * 0.31, 0.2);
    recShape.lineTo(-bodyLen * 0.46, 0.12);
  } else if (isPistol) {
    recShape.moveTo(-bodyLen * 0.5, -0.14);
    recShape.lineTo(-bodyLen * 0.34, -0.18);
    recShape.lineTo(bodyLen * 0.37, -0.16);
    recShape.lineTo(bodyLen * 0.5, -0.05);
    recShape.lineTo(bodyLen * 0.49, 0.11);
    recShape.lineTo(bodyLen * 0.36, 0.2);
    recShape.lineTo(-bodyLen * 0.4, 0.19);
    recShape.lineTo(-bodyLen * 0.5, 0.1);
  } else if (isSniper) {
    recShape.moveTo(-bodyLen * 0.5, -0.12);
    recShape.lineTo(-bodyLen * 0.42, -0.19);
    recShape.lineTo(bodyLen * 0.28, -0.16);
    recShape.lineTo(bodyLen * 0.49, -0.08);
    recShape.lineTo(bodyLen * 0.5, 0.09);
    recShape.lineTo(bodyLen * 0.32, 0.18);
    recShape.lineTo(-bodyLen * 0.4, 0.2);
    recShape.lineTo(-bodyLen * 0.5, 0.12);
  } else if (isBullpup || isP90) {
    recShape.moveTo(-bodyLen * 0.5, -0.17);
    recShape.lineTo(-bodyLen * 0.42, -0.22);
    recShape.lineTo(bodyLen * 0.34, -0.2);
    recShape.lineTo(bodyLen * 0.48, -0.1);
    recShape.lineTo(bodyLen * 0.5, 0.1);
    recShape.lineTo(bodyLen * 0.38, 0.19);
    recShape.lineTo(-bodyLen * 0.38, 0.22);
    recShape.lineTo(-bodyLen * 0.5, 0.12);
  } else {
    recShape.moveTo(-bodyLen * 0.5, -0.17);
    recShape.lineTo(bodyLen * 0.38, -0.18);
    recShape.quadraticCurveTo(bodyLen * 0.5, -0.16, bodyLen * 0.5, -0.06);
    recShape.lineTo(bodyLen * 0.49, 0.1);
    recShape.quadraticCurveTo(bodyLen * 0.48, 0.19, bodyLen * 0.39, 0.21);
    recShape.lineTo(-bodyLen * 0.38, 0.22);
    recShape.quadraticCurveTo(-bodyLen * 0.5, 0.2, -bodyLen * 0.5, 0.11);
  }
  recShape.closePath();
  const receiverBevel = isPistol ? 0.045 : 0.055;
  const receiver = makeExtrudedMesh(recShape, receiverDepth, receiverBevel, matMain);

  const railLength = isPistol ? 0.66 : model === 'ak47' ? 0.4 : 0.72;
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(bodyLen * railLength, 0.075, 0.2), matDark);
  topRail.position.set(model === 'ak47' ? -bodyLen * 0.04 : 0, 0.26, 0);
  weaponGroup3D.add(receiver, topRail);
  if (isBullpup) {
    const rearHousing = makeRoundedBoxMesh(0.56, 0.26, 0.38, 0.07, 0.025, matMain);
    rearHousing.position.set(-bodyLen * 0.39, -0.035, 0);
    const cheekPad = makeRoundedBoxMesh(0.38, 0.08, 0.32, 0.035, 0.015, matDark);
    cheekPad.position.set(-bodyLen * 0.39, 0.15, 0.015);
    const buttPlate = makeRoundedBoxMesh(0.08, 0.28, 0.36, 0.025, 0.015, matSteel);
    buttPlate.position.set(-bodyLen * 0.55, -0.02, 0);
    weaponGroup3D.add(rearHousing, cheekPad, buttPlate);
  }
  if (isP90) {
    const rearShellShape = new THREE.Shape();
    rearShellShape.moveTo(-0.42, 0.18);
    rearShellShape.lineTo(0.24, 0.12);
    rearShellShape.lineTo(0.38, -0.04);
    rearShellShape.lineTo(0.26, -0.22);
    rearShellShape.lineTo(-0.34, -0.18);
    rearShellShape.closePath();
    const rearShell = makeExtrudedMesh(rearShellShape, 0.42, 0.055, matMain);
    rearShell.position.set(-bodyLen * 0.38, -0.015, 0);
    const buttPad = makeRoundedBoxMesh(0.09, 0.32, 0.4, 0.03, 0.018, matDark);
    buttPad.position.set(-bodyLen * 0.56, -0.02, 0);
    const topMagazine = makeRoundedBoxMesh(0.9, 0.13, 0.3, 0.045, 0.018, matDark);
    topMagazine.position.set(0.04, 0.38, 0);
    const magazineWindow = makeRoundedBoxMesh(0.56, 0.025, 0.018, 0.01, 0.006, matAccent);
    magazineWindow.position.set(0.04, 0.38, 0.16);
    const carryBridge = makeRoundedBoxMesh(0.62, 0.055, 0.24, 0.02, 0.01, matDark);
    carryBridge.position.set(-0.02, 0.53, 0);
    const bridgeSupports = [-0.27, 0.27].map(x => {
      const support = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.16, 0.2), matSteel);
      support.position.set(x, 0.45, 0);
      return support;
    });
    weaponGroup3D.add(rearShell, buttPad, topMagazine, magazineWindow, carryBridge, ...bridgeSupports);
  }
  if (isBullpup) {
    const opticBase = makeRoundedBoxMesh(0.52, 0.12, 0.26, 0.035, 0.012, matDark);
    opticBase.position.set(0.05, 0.36, 0);
    const opticHousing = makeRoundedBoxMesh(0.4, 0.28, 0.3, 0.08, 0.025, matSteel);
    opticHousing.position.set(0.05, 0.53, 0);
    const opticLens = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.025, 20), matAccent);
    opticLens.rotation.x = Math.PI / 2;
    opticLens.position.set(0.05, 0.53, 0.165);
    weaponGroup3D.add(opticBase, opticHousing, opticLens);
  }
  if (isMachineGun) {
    const handleSupports = [-0.28, 0.3].map(x => {
      const support = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.19, 0.13), matSteel);
      support.position.set(x, 0.36, 0);
      return support;
    });
    const carryHandle = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.055, 0.16), matDark);
    carryHandle.position.set(0.01, 0.47, 0);
    weaponGroup3D.add(...handleSupports, carryHandle);
  }

  const receiverFaceZ = receiverDepth / 2 + receiverBevel + 0.006;
  const ejectionPort = new THREE.Mesh(new THREE.BoxGeometry(bodyLen * 0.19, 0.095, 0.018), matDark);
  ejectionPort.position.set(bodyLen * 0.22, 0.075, receiverFaceZ);
  const boltGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.014, 12);
  const boltSlotGeo = new THREE.BoxGeometry(0.025, 0.004, 0.003);
  const boltPositions = [
    [-bodyLen * 0.39, 0.13], [-bodyLen * 0.16, -0.11],
    [bodyLen * 0.41, 0.13], [bodyLen * 0.1, -0.11]
  ];
  boltPositions.forEach(([x, y], index) => {
    const bolt = new THREE.Mesh(boltGeo, matSteel);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(x, y, receiverFaceZ + 0.02);
    const slot = new THREE.Mesh(boltSlotGeo, matDark);
    slot.position.set(x, y, receiverFaceZ + 0.029);
    slot.rotation.z = index % 2 ? Math.PI / 4 : -Math.PI / 4;
    weaponGroup3D.add(bolt, slot);
  });
  weaponGroup3D.add(ejectionPort);

  const receiverPanel = new THREE.Mesh(
    new THREE.BoxGeometry(bodyLen * (isPistol ? 0.3 : 0.22), 0.065, 0.022),
    matDark
  );
  receiverPanel.position.set(-bodyLen * 0.04, -0.075, receiverFaceZ + 0.012);
  const panelHighlight = new THREE.Mesh(
    new THREE.BoxGeometry(bodyLen * (isPistol ? 0.24 : 0.17), 0.012, 0.008),
    matSteel
  );
  panelHighlight.position.set(-bodyLen * 0.04, -0.065, receiverFaceZ + 0.028);
  const selectorPivot = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.018, 14), matSteel);
  selectorPivot.rotation.x = Math.PI / 2;
  selectorPivot.position.set(-bodyLen * 0.31, 0.035, receiverFaceZ + 0.016);
  const selectorLever = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.025), matDark);
  selectorLever.position.set(-bodyLen * 0.27, 0.02, receiverFaceZ + 0.03);
  selectorLever.rotation.z = -0.28;
  const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.14, 0.04), matSteel);
  trigger.position.set(0.02, -0.29, 0.05);
  trigger.rotation.z = -0.18;
  weaponGroup3D.add(receiverPanel, panelHighlight, selectorPivot, selectorLever, trigger);

  if (!isPistol) {
    const handguardShape = new THREE.Shape();
    handguardShape.moveTo(bodyLen * 0.34, 0.19);
    handguardShape.lineTo(bodyLen * 0.62, 0.17);
    handguardShape.quadraticCurveTo(bodyLen * 0.67, 0.16, bodyLen * 0.67, 0.09);
    handguardShape.lineTo(bodyLen * 0.66, -0.1);
    handguardShape.quadraticCurveTo(bodyLen * 0.64, -0.17, bodyLen * 0.58, -0.17);
    handguardShape.lineTo(bodyLen * 0.34, -0.15);
    handguardShape.closePath();
    const handguardMaterial = model === 'ak47' ? matWood : matMain;
    const handguard = makeExtrudedMesh(handguardShape, 0.42, 0.045, handguardMaterial);
    handguard.position.z = 0.035;
    weaponGroup3D.add(handguard);

    for (let vent = 0; vent < 6; vent++) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.13, 0.014), matDark);
      slot.position.set(bodyLen * 0.38 + vent * (bodyLen * 0.045), 0.005, 0.29);
      weaponGroup3D.add(slot);
    }

    if (model === 'ak47') {
      for (let band = 0; band < 2; band++) {
        const handguardBand = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.045, 16), matSteel);
        handguardBand.rotation.z = Math.PI / 2;
        handguardBand.position.set(bodyLen * 0.37 + band * 0.22, 0.01, 0);
        weaponGroup3D.add(handguardBand);
      }
    } else {
      const sideRail = new THREE.Mesh(new THREE.BoxGeometry(bodyLen * 0.3, 0.055, 0.065), matDark);
      sideRail.position.set(bodyLen * 0.49, -0.19, 0.27);
      weaponGroup3D.add(sideRail);
      for (let ridge = 0; ridge < 7; ridge++) {
        const railRidge = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.07, 0.012), matSteel);
        railRidge.position.set(bodyLen * 0.36 + ridge * (bodyLen * 0.043), -0.19, 0.309);
        weaponGroup3D.add(railRidge);
      }
    }
  }

  const notchesCount = isPistol ? 6 : model === 'ak47' ? 4 : 12;
  for (let n = 0; n < notchesCount; n++) {
    const notch = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.025, 0.2), matSteel);
    notch.position.set(-bodyLen * 0.34 + n * (bodyLen * 0.68 / notchesCount), 0.305, 0);
    weaponGroup3D.add(notch);
  }

  const rearSight = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.16), matDark);
  rearSight.position.set(-bodyLen * 0.37, 0.34, 0);
  const frontSight = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.14, 0.13), matSteel);
  frontSight.position.set(bodyLen * 0.39, 0.34, 0);
  weaponGroup3D.add(rearSight, frontSight);
  if (isPistol) {
    for (let groove = 0; groove < 5; groove++) {
      const serration = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.085, 0.025), matSteel);
      serration.position.set(-bodyLen * 0.29 + groove * 0.055, 0.17, receiverFaceZ + 0.02);
      serration.rotation.z = -0.16;
      weaponGroup3D.add(serration);
    }
  }

  const gripShape = new THREE.Shape();
  gripShape.moveTo(-0.15, 0.28);
  gripShape.lineTo(0.15, 0.28);
  gripShape.lineTo(0.12, -0.18);
  gripShape.quadraticCurveTo(0.1, -0.34, 0.02, -0.42);
  gripShape.lineTo(-0.14, -0.37);
  gripShape.quadraticCurveTo(-0.21, -0.29, -0.2, -0.15);
  gripShape.closePath();
  const grip = makeExtrudedMesh(gripShape, 0.28, 0.035, matDark);
  grip.position.set(-bodyLen * 0.24, -0.44, 0);
  grip.rotation.z = 0.18;
  for (let rib = 0; rib < 5; rib++) {
    const gripRib = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.012), matSteel);
    gripRib.position.set(-bodyLen * 0.24 - 0.025, -0.68 + rib * 0.11, 0.19);
    gripRib.rotation.z = 0.18;
    weaponGroup3D.add(gripRib);
  }

  const triggerGuard = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.022, 8, 16, Math.PI), matSteel);
  triggerGuard.rotation.z = Math.PI;
  triggerGuard.position.set(0.02, -0.22, 0);

  const barrelLen = isPistol ? (isRevolver ? 0.72 : model === 'deagle' ? 0.68 : 0.55) : isSMG ? 1.05 : isSawedOff ? 0.68 : isShotgun ? 1.25 : isSniper ? 1.8 : isMachineGun ? 1.75 : 1.45;
  const barrelRadius = isPistol ? 0.06 : 0.075;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(barrelRadius, barrelRadius * 1.12, barrelLen, 24), matSteel);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(bodyLen * 0.5 + barrelLen * 0.45, isPistol ? 0.12 : 0.08, isSawedOff ? 0.11 : 0);
  const barrelBands = [];
  for (let band = 0; band < (isPistol ? 1 : 3); band++) {
    const bandMesh = new THREE.Mesh(
      new THREE.TorusGeometry(barrelRadius * 1.08, 0.012, 8, 20),
      band === 0 ? matDark : matSteel
    );
    bandMesh.rotation.y = Math.PI / 2;
    bandMesh.position.set(bodyLen * 0.5 + barrelLen * (0.32 + band * 0.2), isPistol ? 0.12 : 0.08, isSawedOff ? 0.11 : 0);
    barrelBands.push(bandMesh);
  }

  const secondSawedOffBarrel = isSawedOff ? barrel.clone() : null;
  if (secondSawedOffBarrel) secondSawedOffBarrel.position.z = -0.11;

  if (isShotgun && !isSawedOff) {
    const lowerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.095, barrelLen * 0.82, 20), matDark);
    lowerTube.rotation.z = Math.PI / 2;
    lowerTube.position.set(bodyLen * 0.5 + barrelLen * 0.38, -0.1, 0);
    const tubeBand = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.018, 10, 24), matSteel);
    tubeBand.rotation.y = Math.PI / 2;
    tubeBand.position.set(bodyLen * 0.5 + barrelLen * 0.78, -0.1, 0);
    weaponGroup3D.add(lowerTube, tubeBand);
    const pump = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.36), matDark);
    pump.position.set(bodyLen * 0.34, -0.12, 0);
    const pumpRidges = [];
    for (let ridge = 0; ridge < 5; ridge++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.18, 0.38), matSteel);
      line.position.set(bodyLen * 0.22 + ridge * 0.055, -0.12, 0.015);
      pumpRidges.push(line);
    }
    weaponGroup3D.add(pump, ...pumpRidges);
  } else if (isSMG) {
    const foregrip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.36, 0.25), matDark);
    foregrip.position.set(bodyLen * 0.39, -0.35, 0);
    const foregripRidges = [];
    for (let ridge = 0; ridge < 4; ridge++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.27), matSteel);
      line.position.set(bodyLen * 0.39, -0.24 - ridge * 0.07, 0.015);
      foregripRidges.push(line);
    }
    weaponGroup3D.add(foregrip, ...foregripRidges);
  }

  const muzzleX = bodyLen * 0.5 + barrelLen * 0.94;
  const barrelCenterY = isPistol ? 0.12 : 0.08;
  const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.016, 12, 28), matDark);
  muzzleRing.rotation.y = Math.PI / 2;
  muzzleRing.position.set(muzzleX, barrelCenterY, isSawedOff ? 0.11 : 0);
  const muzzleBore = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.012, 16), matDark);
  muzzleBore.rotation.z = Math.PI / 2;
  muzzleBore.position.set(muzzleX + 0.008, barrelCenterY, isSawedOff ? 0.11 : 0);

  weaponGroup3D.add(grip, triggerGuard, barrel, muzzleRing, muzzleBore, ...barrelBands);
  if (isRevolver) {
    const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.32, 32), matSteel);
    cylinder.rotation.x = Math.PI / 2;
    cylinder.position.set(-0.02, -0.015, 0.18);
    const cylinderRim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 8, 24), matDark);
    cylinderRim.rotation.x = Math.PI / 2;
    cylinderRim.position.set(-0.02, -0.015, 0.35);
    const chambers = [];
    for (let chamber = 0; chamber < 6; chamber++) {
      const angle = chamber * Math.PI / 3;
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.018, 12), matDark);
      port.rotation.x = Math.PI / 2;
      port.position.set(-0.02 + Math.cos(angle) * 0.11, -0.015 + Math.sin(angle) * 0.11, 0.36);
      chambers.push(port);
    }
    const hammer = makeRoundedBoxMesh(0.14, 0.16, 0.09, 0.025, 0.012, matSteel);
    hammer.position.set(-0.55, 0.2, 0.04);
    weaponGroup3D.add(cylinder, cylinderRim, hammer, ...chambers);
  }
  if (secondSawedOffBarrel) {
    const secondMuzzleRing = muzzleRing.clone();
    secondMuzzleRing.position.z = -0.11;
    const secondMuzzleBore = muzzleBore.clone();
    secondMuzzleBore.position.z = -0.11;
    weaponGroup3D.add(secondSawedOffBarrel, secondMuzzleRing, secondMuzzleBore);
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.48, 16), matSteel);
    hinge.rotation.x = Math.PI / 2;
    hinge.position.set(bodyLen * 0.24, 0.08, 0);
    weaponGroup3D.add(hinge);
  }
  if (isPistol && !isRevolver) {
    const slide = makeRoundedBoxMesh(bodyLen * (model === 'deagle' ? 0.88 : 0.84), 0.18, receiverDepth * 0.82, 0.055, 0.025, matMain);
    slide.position.set(bodyLen * 0.015, 0.19, 0.015);
    const slideHighlight = makeRoundedBoxMesh(bodyLen * 0.56, 0.018, 0.014, 0.008, 0.004, matSteel);
    slideHighlight.position.set(bodyLen * 0.035, 0.28, receiverFaceZ + 0.028);
    const slideSerrations = [];
    for (let groove = 0; groove < 6; groove++) {
      const serration = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.09, 0.016), matDark);
      serration.position.set(-bodyLen * 0.32 + groove * 0.055, 0.19, receiverFaceZ + 0.026);
      serration.rotation.z = -0.12;
      slideSerrations.push(serration);
    }
    const gripPanels = [-1, 1].map(side => {
      const panel = makeRoundedBoxMesh(0.23, 0.42, 0.035, 0.06, 0.012, matRubber);
      panel.position.set(-bodyLen * 0.24, -0.48, side * (receiverDepth * 0.43));
      panel.rotation.z = 0.18;
      return panel;
    });
    const gripTextureRibs = [];
    for (let rib = 0; rib < 6; rib++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.012, 0.012), matSteel);
      line.position.set(-bodyLen * 0.24 - 0.025, -0.64 + rib * 0.055, receiverFaceZ + 0.025);
      line.rotation.z = 0.18;
      gripTextureRibs.push(line);
    }
    weaponGroup3D.add(slide, slideHighlight, ...slideSerrations, ...gripPanels, ...gripTextureRibs);
  } else if (isRevolver) {
    const topStrap = makeRoundedBoxMesh(0.68, 0.12, 0.38, 0.035, 0.018, matSteel);
    topStrap.position.set(-0.02, 0.22, 0);
    const rearSightNotch = makeRoundedBoxMesh(0.14, 0.06, 0.2, 0.02, 0.008, matDark);
    rearSightNotch.position.set(-bodyLen * 0.39, 0.29, 0);
    weaponGroup3D.add(topStrap, rearSightNotch);
  }
  if (isPistol && !isRevolver) {
    const heelPlate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.3), matSteel);
    heelPlate.position.set(-bodyLen * 0.24 - 0.025, -0.85, 0);
    weaponGroup3D.add(heelPlate);
  }

  if (model === 'tec9') {
    const extendedMag = makeRoundedBoxMesh(0.22, 0.72, 0.28, 0.055, 0.025, matDark);
    extendedMag.position.set(-0.08, -0.69, 0);
    const magBase = makeRoundedBoxMesh(0.28, 0.07, 0.31, 0.02, 0.015, matSteel);
    magBase.position.set(-0.08, -1.05, 0);
    const magRibs = [];
    for (let rib = 0; rib < 5; rib++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.018, 0.012), matSteel);
      line.position.set(-0.08, -0.44 - rib * 0.105, receiverFaceZ + 0.02);
      magRibs.push(line);
    }
    const topCover = makeRoundedBoxMesh(0.92, 0.12, 0.37, 0.03, 0.015, matAccent);
    topCover.position.set(0.03, 0.31, 0);
    weaponGroup3D.add(extendedMag, magBase, ...magRibs, topCover);
  }

  if (isSawedOff) {
    const stockCap = makeRoundedBoxMesh(0.14, 0.36, 0.31, 0.035, 0.02, matWood);
    stockCap.position.set(-bodyLen * 0.52, -0.02, 0);
    const breakLever = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.04), matSteel);
    breakLever.position.set(bodyLen * 0.2, -0.02, receiverFaceZ + 0.035);
    weaponGroup3D.add(stockCap, breakLever);
  }

  if (model === 'usps' || model === 'm4a1s') {
    const silencer = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 1.05, 18), matDark);
    silencer.rotation.z = Math.PI / 2;
    silencer.position.set(bodyLen * 0.5 + barrelLen * 0.65, 0.08, 0);
    const silRing = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 18), matAccent);
    silRing.rotation.z = Math.PI / 2;
    silRing.position.set(bodyLen * 0.5 + 0.25, 0.08, 0);
    weaponGroup3D.add(silencer, silRing);
  }

  if (!isPistol) {
    if (!isIntegratedStock) {
      const stockMat = model === 'ak47' ? matWood : model === 'm4a1s' || model === 'm4a4' ? matDark : matMain;
      const stockShape = new THREE.Shape();
      if (model === 'm4a1s' || model === 'm4a4') {
        stockShape.moveTo(0, 0.15);
        stockShape.lineTo(-0.58, 0.15);
        stockShape.lineTo(-0.54, 0.04);
        stockShape.lineTo(-0.31, 0.04);
        stockShape.lineTo(-0.34, -0.1);
        stockShape.lineTo(-0.68, -0.1);
        stockShape.lineTo(-0.74, -0.24);
        stockShape.lineTo(-1.08, -0.22);
        stockShape.lineTo(-1.12, -0.08);
        stockShape.lineTo(-1.04, 0.17);
      } else if (isSniper) {
        stockShape.moveTo(0, 0.19);
        stockShape.lineTo(-0.55, 0.22);
        stockShape.lineTo(-0.86, 0.16);
        stockShape.lineTo(-1.08, 0.08);
        stockShape.lineTo(-1.16, -0.19);
        stockShape.lineTo(-1.02, -0.33);
        stockShape.lineTo(-0.68, -0.31);
        stockShape.lineTo(-0.38, -0.18);
        stockShape.lineTo(0, -0.13);
      } else {
        stockShape.moveTo(0, 0.16);
        stockShape.lineTo(-0.82, 0.11);
        stockShape.quadraticCurveTo(-1.05, 0.08, -1.13, -0.02);
        stockShape.lineTo(-1.08, -0.27);
        stockShape.quadraticCurveTo(-0.72, -0.28, -0.38, -0.17);
        stockShape.lineTo(0, -0.13);
      }
      stockShape.closePath();
      const stock = makeExtrudedMesh(stockShape, 0.3, 0.045, stockMat);
      const stockX = -bodyLen * 0.48;
      stock.position.set(stockX, 0, 0);
      const buttPadShape = new THREE.Shape();
      buttPadShape.moveTo(-0.08, 0.2);
      buttPadShape.quadraticCurveTo(-0.13, 0.18, -0.13, 0.08);
      buttPadShape.lineTo(-0.13, -0.19);
      buttPadShape.quadraticCurveTo(-0.12, -0.25, -0.06, -0.25);
      buttPadShape.lineTo(0.06, -0.22);
      buttPadShape.lineTo(0.06, 0.18);
      buttPadShape.closePath();
      const buttPad = makeExtrudedMesh(buttPadShape, 0.34, 0.035, matDark);
      buttPad.position.set(stockX - 1.1, -0.02, 0);
      if (isSniper) {
        const cheekRest = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.1, 0.28), matDark);
        cheekRest.position.set(stockX - 0.55, 0.19, 0);
        weaponGroup3D.add(cheekRest);
      }

      if (model === 'ak47') {
        const gasTube = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.95, 18), matMain);
        gasTube.rotation.z = Math.PI / 2;
        gasTube.position.set(bodyLen * 0.5 + 0.42, 0.18, 0);
        const frontSight = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.08), matSteel);
        frontSight.position.set(bodyLen * 0.5 + 1.25, 0.18, 0);
        weaponGroup3D.add(gasTube, frontSight);
      }

      weaponGroup3D.add(stock, buttPad);
      if (model === 'm4a1s' || model === 'm4a4') {
        const bufferTube = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.54, 18), matSteel);
        bufferTube.rotation.z = Math.PI / 2;
        bufferTube.position.set(-bodyLen * 0.55, 0.06, 0);
        const stockLatch = makeRoundedBoxMesh(0.11, 0.18, 0.12, 0.025, 0.01, matDark);
        stockLatch.position.set(-bodyLen * 0.59, -0.015, 0);
        weaponGroup3D.add(bufferTube, stockLatch);
      }
    }
    if (isMachineGun) {
      const boxWidth = isNegev ? 0.7 : 0.56;
      const boxX = isNegev ? 0.48 : 0.38;
      const boxDepth = isNegev ? 0.44 : 0.38;
      const ammoBox = makeRoundedBoxMesh(boxWidth, 0.48, boxDepth, 0.06, 0.025, matDark);
      ammoBox.position.set(boxX, -0.47, 0.02);
      const ammoBoxFace = makeRoundedBoxMesh(boxWidth * 0.82, 0.38, 0.025, 0.04, 0.012, matMain);
      ammoBoxFace.position.set(boxX, -0.47, boxDepth * 0.5 + 0.03);
      const ammoBoxRibs = [];
      for (let rib = 0; rib < 4; rib++) {
        const ammoRib = new THREE.Mesh(new THREE.BoxGeometry(boxWidth * 0.7, 0.018, 0.015), matSteel);
        ammoRib.position.set(boxX, -0.34 - rib * 0.085, boxDepth * 0.5 + 0.05);
        ammoBoxRibs.push(ammoRib);
      }

      const machineGunDetails = [ammoBox, ammoBoxFace, ...ammoBoxRibs];
      if (isNegev) {
        const feedCover = makeRoundedBoxMesh(0.86, 0.17, 0.36, 0.04, 0.018, matSteel);
        feedCover.position.set(0.26, 0.27, 0);
        machineGunDetails.push(feedCover);
        for (let link = 0; link < 6; link++) {
          const round = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.12, 10), matAccent);
          round.rotation.z = Math.PI / 2;
          round.position.set(0.55 + link * 0.1, 0.08, receiverFaceZ + 0.055);
          machineGunDetails.push(round);
        }
      } else {
        const bipodLegs = [-0.12, 0.12].map(offset => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.72, 10), matSteel);
          leg.position.set(1.05 + offset, -0.49, 0);
          leg.rotation.z = offset < 0 ? 0.2 : -0.2;
          return leg;
        });
        const bipodFeet = [-0.12, 0.12].map(offset => {
          const foot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.15), matDark);
          foot.position.set(1.05 + offset * 1.5, -0.86, 0);
          return foot;
        });
        machineGunDetails.push(...bipodLegs, ...bipodFeet);
      }
      weaponGroup3D.add(...machineGunDetails);
    } else if (isP90) {
      const magazineRib = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.018, 0.012), matSteel);
      magazineRib.position.set(0.04, 0.38, 0.175);
      weaponGroup3D.add(magazineRib);
    } else if (!isSawedOff) {
      const magShape = new THREE.Shape();
      if (model === 'ak47') {
        magShape.moveTo(-0.15, 0);
        magShape.lineTo(0.15, 0);
        magShape.quadraticCurveTo(0.22, -0.36, 0.42, -0.82);
        magShape.quadraticCurveTo(0.24, -0.97, -0.02, -0.88);
        magShape.quadraticCurveTo(-0.12, -0.49, -0.15, 0);
      } else {
        magShape.moveTo(-0.14, 0);
        magShape.lineTo(0.16, 0);
        magShape.lineTo(0.2, -0.76);
        magShape.lineTo(-0.12, -0.8);
      }
      magShape.closePath();
      const mag = makeExtrudedMesh(magShape, 0.26, 0.035, model === 'ak47' ? matMain : matDark);
      const magX = isBullpup ? -0.58 : isCompactRifle ? 0.12 : 0.22;
      mag.position.set(magX, -0.18, 0);
      weaponGroup3D.add(mag);
      for (let rib = 0; rib < 4; rib++) {
        const magRib = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.016, 0.012), matSteel);
        magRib.position.set(magX + 0.18, -0.42 - rib * 0.14, 0.18);
        magRib.rotation.z = -0.12;
        weaponGroup3D.add(magRib);
      }
    }
  }

  if (isSniper) {
    const scopeLength = isG3SG1 ? 1.15 : isScar20 ? 1.48 : 1.35;
    const scopeRadius = isG3SG1 ? 0.12 : isScar20 ? 0.105 : 0.11;
    const scopeTube = new THREE.Mesh(new THREE.CylinderGeometry(scopeRadius, scopeRadius, scopeLength, 18), matDark);
    scopeTube.rotation.z = Math.PI / 2;
    scopeTube.position.set(0.05, 0.45, 0);

    const frontBell = new THREE.Mesh(new THREE.CylinderGeometry(scopeRadius * 1.45, scopeRadius, isG3SG1 ? 0.28 : 0.35, 18), matDark);
    frontBell.rotation.z = Math.PI / 2;
    frontBell.position.set(0.75, 0.45, 0);

    const lens = new THREE.Mesh(new THREE.CylinderGeometry(scopeRadius * 1.3, scopeRadius * 1.3, 0.04, 18), matAccent);
    lens.rotation.z = Math.PI / 2;
    lens.position.set(0.92, 0.45, 0);
    const scopeRings = [-0.48, 0.48].map(offset => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(scopeRadius, 0.025, 10, 24), matSteel);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(0.05 + offset, 0.45, 0);
      return ring;
    });

    const mount1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.14), matSteel);
    mount1.position.set(-0.25, 0.33, 0);
    const mount2 = mount1.clone();
    mount2.position.set(0.35, 0.33, 0);

    const muzzleBrake = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.18), matAccent);
    muzzleBrake.position.set(bodyLen * 0.5 + barrelLen * 0.92, 0.08, 0);

    weaponGroup3D.add(scopeTube, frontBell, lens, mount1, mount2, muzzleBrake, ...scopeRings);
    if (isG3SG1 || isScar20) {
      const bipodLegs = [-1, 1].map(side => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, isScar20 ? 0.78 : 0.66, 10), matSteel);
        leg.position.set(bodyLen * 0.39 + side * 0.08, -0.39, 0);
        leg.rotation.z = side * 0.16;
        return leg;
      });
      const bipodFeet = [-1, 1].map(side => {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.035, 0.12), matDark);
        foot.position.set(bodyLen * 0.39 + side * 0.1, isScar20 ? -0.79 : -0.68, 0);
        return foot;
      });
      const cheekComb = makeRoundedBoxMesh(isG3SG1 ? 0.55 : 0.72, 0.13, 0.32, 0.045, 0.02, matAccent);
      cheekComb.position.set(-bodyLen * 0.44, 0.29, 0.02);
      weaponGroup3D.add(...bipodLegs, ...bipodFeet, cheekComb);
    }
  }

  const stickerX = isPistol ? [-0.35, 0.05, 0.42] : [-0.62, 0.02, 0.66];
  stickers.forEach((st, idx) => {
    if (!st) return;
    const stTex = createSkin3DTexture(st.c1, st.c2, 'hex', st.skin);
    const stMat = new THREE.MeshStandardMaterial({
      map: stTex,
      emissive: new THREE.Color(st.c2),
      emissiveIntensity: 0.32
    });
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.34, 6), stMat);
    badge.rotation.x = Math.PI / 2;
    badge.position.set(stickerX[idx], 0.02, 0);
    weaponGroup3D.add(badge);
  });

  if (charm) {
    charmGroup3D = new THREE.Group();
    charmGroup3D.position.set(bodyLen * 0.38, -0.14, 0.19);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.26, 8), matSteel);
    chain.position.y = -0.13;
    const charmTex = createSkin3DTexture(charm.c1, charm.c2, charm.pattern, charm.skin);
    const charmMat = new THREE.MeshStandardMaterial({ map: charmTex, metalness: 0.78, roughness: 0.18 });
    const charmBox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.16), charmMat);
    charmBox.position.y = -0.34;
    charmGroup3D.add(chain, charmBox);
    weaponGroup3D.add(charmGroup3D);
  }
}

let walletReflexGame = { status: 'idle', round: 0, successes: 0, waitTimer: null, signalTimer: null, nextRoundTimer: null };
let walletGameMessage = '';
let pendingWalletBankId = null;
let walletRegistrationTrigger = null;
let walletPrecisionGame = { status: 'idle', progress: 0, startedAt: 0, frameId: null, timeoutId: null };
let walletPrecisionMessage = '';
let walletMemoryGame = { status: 'idle', sequence: [], inputIndex: 0, activeStep: -1, flashTimer: null, stepTimer: null };
let walletMemoryMessage = '';
const WALLET_MEMORY_SYMBOLS = ['●', '▲', '◆', '■'];
let walletProReactionGame = { status: 'idle', round: 0, successes: 0, waitTimer: null, signalTimer: null, nextRoundTimer: null };
let walletProReactionMessage = '';
let walletCodeGame = { status: 'idle', code: '', deadlineAt: 0, timeoutId: null };
let walletCodeMessage = '';
let walletMathGame = { status: 'idle', round: 0, correct: 0, answer: 0, startedAt: 0, timeoutId: null };
let walletMathMessage = '';

function roundWalletAmount(value) {
  return Math.round(value * 100) / 100;
}

function formatWalletCash(value, currency = 'UAH') {
  return `${Number(value).toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${WALLET_EXCHANGE[currency].symbol}`;
}

function getWalletBank(bankId) {
  return WALLET_BANKS.find(bank => bank.id === bankId) || null;
}

function getWalletCard(bankId) {
  return state.wallet.cards.find(card => card.bankId === bankId) || null;
}

function getCardUnitsFromUah(amount, currency) {
  const rate = WALLET_EXCHANGE[currency];
  return Math.floor((amount / rate.uahPerUnit) * 100 + 1e-8) / 100;
}

function getWalletBankRateLabel(bank) {
  const rate = WALLET_EXCHANGE[bank.currency];
  return bank.currency === 'UAH'
    ? '1 ₴ = 2,5 pts'
    : `1 ${rate.symbol} = ${rate.uahPerUnit} ₴ = ${rate.pointsPerUnit} pts`;
}

function renderWalletBankArtwork(bank, instance = 'card') {
  const gradientId = `wallet-art-${instance}-${bank.id}`;
  const scenes = {
    'amber-grove': `
      <circle cx="276" cy="48" r="29" fill="#ffd17b" opacity=".92"/>
      <circle cx="276" cy="48" r="40" fill="#ffd17b" opacity=".12"/>
      <path d="M0 111Q54 78 111 107T224 100T360 94V170H0Z" fill="#264653"/>
      <path d="M0 132Q70 100 137 130T266 121T360 116V170H0Z" fill="#183743"/>
      <g fill="#102a34"><path d="M22 126l16-39 16 39zM48 132l19-48 19 48zM76 132l15-36 15 36zM295 123l17-42 17 42zM321 128l14-35 14 35z"/><path d="M36 124h4v23h-4zM63 130h5v19h-5zM86 130h4v18h-4zM307 120h5v26h-5zM331 125h4v22h-4z"/></g>
      <path d="M0 151Q61 133 125 151T251 149T360 139V170H0Z" fill="#d1844b" opacity=".76"/>
      <path d="M0 154Q80 144 157 157T310 149T360 148" fill="none" stroke="#ffd17b" stroke-width="2" opacity=".7"/>
    `,
    skybridge: `
      <path d="M0 132Q54 115 108 132T216 132T324 130T360 133V170H0Z" fill="#164967"/>
      <path d="M0 146Q72 132 144 147T288 145T360 147V170H0Z" fill="#102e4c"/>
      <g fill="#17344f"><path d="M18 91h24v42H18zM48 78h34v55H48zM89 98h20v35H89zM259 82h27v51h-27zM294 68h38v65h-38zM338 96h18v37h-18z"/></g>
      <path d="M0 117H360" stroke="#9be5ee" stroke-width="4" opacity=".9"/>
      <path d="M28 117Q70 53 114 117M112 117Q170 38 226 117M225 117Q281 56 334 117" fill="none" stroke="#80cfdf" stroke-width="4"/>
      <path d="M70 67v51M169 47v72M280 64v54" stroke="#a8e7ed" stroke-width="2" opacity=".85"/>
      <path d="M0 154Q60 145 121 154T241 153T360 151" fill="none" stroke="#96e8f0" stroke-width="2" opacity=".65"/>
    `,
    'dnipro-nova': `
      <circle cx="302" cy="43" r="23" fill="#a5f3e7" opacity=".85"/>
      <path d="M0 94h32V68h29v31h13V55h35v44h22V76h29v23h20V61h34v39h25V72h32v29h23V51h42v50h24v69H0Z" fill="#23465d"/>
      <path d="M0 113h360v57H0z" fill="#0c596e"/>
      <path d="M0 130Q67 119 133 132T264 129T360 126V170H0Z" fill="#117c8c"/>
      <path d="M0 145Q66 136 132 146T263 145T360 139" fill="none" stroke="#9af1df" stroke-width="3" opacity=".75"/>
      <path d="M93 107v31M267 103v35M84 108h18M258 104h18" stroke="#e0b778" stroke-width="4"/>
      <path d="M93 110Q180 56 267 107" fill="none" stroke="#e9c88d" stroke-width="4"/>
      <path d="M111 118h138M127 124h106" stroke="#d8c28c" stroke-width="2" opacity=".85"/>
    `,
    northstar: `
      <circle cx="292" cy="43" r="26" fill="#b9e8ff" opacity=".9"/>
      <g fill="#fff" opacity=".85"><circle cx="34" cy="32" r="2"/><circle cx="92" cy="53" r="1.7"/><circle cx="174" cy="28" r="2"/><circle cx="229" cy="62" r="1.5"/><circle cx="337" cy="29" r="1.8"/></g>
      <path d="M0 84Q52 32 102 73T208 54T360 68" fill="none" stroke="#73efdb" stroke-width="12" opacity=".42"/>
      <path d="M0 95Q61 50 125 86T243 69T360 78" fill="none" stroke="#85bbff" stroke-width="5" opacity=".75"/>
      <path d="M0 126l57-44 35 32 48-57 46 58 40-42 57 53 33-27 44 31v40H0Z" fill="#303765"/>
      <path d="M0 143l62-34 46 23 54-41 47 39 48-29 53 34 50-25v30H0Z" fill="#171f4a"/>
      <path d="M57 82l15 18-21-5M140 57l18 25-23-9M236 73l15 20-20-9" fill="#e1edff" opacity=".8"/>
    `,
    'vistula-nova': `
      <circle cx="293" cy="42" r="25" fill="#ffd1a6" opacity=".86"/>
      <path d="M0 122h20V85h27v37h12V70h29v52h15V91h27v31h15V78h31v44h17V88h31v34h16V69h31v53h15V83h30v39h34v48H0Z" fill="#4a3555"/>
      <g fill="#d89577"><path d="M26 84h14V67h-14zM65 70h18V54H65zM151 78h17V60h-17zM261 69h18V49h-18zM317 83h18V66h-18z"/></g>
      <path d="M0 133Q55 122 109 137T220 133T360 130V170H0Z" fill="#4b526f"/>
      <path d="M0 151Q77 139 155 152T310 148T360 146" fill="none" stroke="#ffc79d" stroke-width="3" opacity=".8"/>
      <path d="M0 160Q80 150 163 161T326 158T360 156" fill="none" stroke="#d997bb" stroke-width="2" opacity=".75"/>
      <path d="M70 122v-17h11v17M72 105l4-8 4 8M264 121v-22h13v22M266 99l5-9 5 9" fill="none" stroke="#f4c9a7" stroke-width="2"/>
    `
  };
  const scene = scenes[bank.id] || '';
  return `<svg class="wallet-bank-art" viewBox="0 0 360 170" role="img" aria-label="Авторська ілюстрація банку ${bank.name}">
    <defs>
      <linearGradient id="${gradientId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${bank.palette[0]}"/><stop offset=".62" stop-color="${bank.palette[1]}"/><stop offset="1" stop-color="${bank.palette[2]}"/>
      </linearGradient>
      <linearGradient id="${gradientId}-shine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/>
      </linearGradient>
    </defs>
    <rect width="360" height="170" fill="url(#${gradientId})"/>
    ${scene}
    <path d="M-20 35Q82 -14 178 23T384 8" fill="none" stroke="#fff" stroke-width="1" opacity=".18"/>
    <path d="M-20 44Q82 -5 178 32T384 17" fill="none" stroke="#fff" stroke-width="1" opacity=".1"/>
    <rect width="360" height="170" fill="url(#${gradientId}-shine)"/>
    <rect x="14" y="13" width="38" height="27" rx="8" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-opacity=".38"/>
    <text x="33" y="31" text-anchor="middle" fill="#fff" font-family="Segoe UI, sans-serif" font-size="12" font-weight="800">${bank.mark}</text>
    <path d="M328 27h4m5 0h4m5 0h4" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  </svg>`;
}

function renderWalletCards() {
  const grid = document.getElementById('walletBankGrid');
  grid.innerHTML = '';
  WALLET_BANKS.forEach(bank => {
    const card = getWalletCard(bank.id);
    const article = document.createElement('article');
    article.className = `wallet-bank-card${card ? ' is-registered' : ''}`;
    article.dataset.bankId = bank.id;
    article.innerHTML = `
      <div class="wallet-bank-card__art-wrap">
        ${renderWalletBankArtwork(bank)}
        <span class="wallet-bank-card__currency">${bank.currency}</span>
        <span class="wallet-bank-card__art-caption">${card ? `•••• •••• •••• ${card.lastFour}` : 'ВІРТУАЛЬНИЙ ДИЗАЙН'}</span>
        <details class="wallet-bank-card__menu">
          <summary aria-label="Меню ${bank.name}">⋯</summary>
          <div class="wallet-bank-card__menu-panel">
            ${card
              ? `<button type="button" data-wallet-card-action="topup" data-bank-id="${bank.id}">Поповнити картку</button>
                 <button type="button" data-wallet-card-action="convert" data-bank-id="${bank.id}">Конвертувати в pts</button>
                 <button type="button" data-wallet-card-action="delete" data-bank-id="${bank.id}">Видалити картку</button>`
              : `<button type="button" data-wallet-card-action="register" data-bank-id="${bank.id}">Курс, умови й створення</button>`}
          </div>
        </details>
      </div>
      <div class="wallet-bank-card__content">
        <div class="wallet-bank-card__identity">
          <span class="wallet-bank-card__mark">${bank.mark}</span>
          <span><strong class="wallet-bank-card__name">${bank.name}</strong><small>${bank.descriptor}</small></span>
        </div>
        <div class="wallet-bank-card__details">
          <span>${card ? 'Назва картки' : 'Валюта рахунку'}</span>
          <strong class="wallet-bank-card__nickname">${card ? '' : bank.currency}</strong>
        </div>
        ${card
          ? `<div class="wallet-bank-card__details wallet-bank-card__details--balance"><span>Віртуальний баланс</span><strong>${formatWalletCash(card.balance, bank.currency)}</strong></div>`
          : `<div class="wallet-bank-card__rate">${getWalletBankRateLabel(bank)}</div><button class="btn btn--secondary wallet-bank-card__register" type="button">Переглянути умови й створити</button>`}
      </div>
    `;
    if (card) article.querySelector('.wallet-bank-card__nickname').textContent = card.nickname || 'Моя картка';
    else article.querySelector('button').addEventListener('click', event => openWalletRegistration(bank.id, event.currentTarget));
    grid.appendChild(article);
  });
}

function focusWalletOperation(action, bankId) {
  const isTopUp = action === 'topup';
  const select = document.getElementById(isTopUp ? 'walletTopUpCard' : 'walletConvertCard');
  const amount = document.getElementById(isTopUp ? 'walletTopUpAmount' : 'walletConvertAmount');
  select.value = bankId;
  updateWalletPreviews();
  amount.scrollIntoView({ behavior: 'smooth', block: 'center' });
  amount.focus({ preventScroll: true });
}

function handleWalletCardMenuAction(event) {
  const button = event.target.closest('[data-wallet-card-action]');
  if (!button) return;
  const { bankId, walletCardAction: action } = button.dataset;
  const menu = button.closest('details');
  if (menu) menu.open = false;

  if (action === 'register') {
    openWalletRegistration(bankId, button);
    return;
  }
  const card = getWalletCard(bankId);
  if (!card) {
    showToast('⚠️ Цю віртуальну картку вже не знайдено.');
    renderWalletView();
    return;
  }
  if (action === 'topup' || action === 'convert') {
    focusWalletOperation(action, bankId);
    return;
  }
  if (action === 'delete') {
    if (card.balance > 0) {
      showToast('⚠️ Спочатку конвертуй залишок картки у pts.');
      return;
    }
    if (!window.confirm(`Видалити віртуальну картку ${getWalletBank(bankId).name}?`)) return;
    state.wallet.cards = state.wallet.cards.filter(item => item.bankId !== bankId);
    saveGame();
    updateUI();
    showToast('🗑️ Віртуальну картку видалено.');
  }
}

function renderWalletCardOptions(selectId) {
  const select = document.getElementById(selectId);
  const previousValue = select.value;
  const cards = state.wallet.cards.map(card => ({ card, bank: getWalletBank(card.bankId) }))
    .filter(entry => entry.bank);
  select.innerHTML = '<option value="">Оберіть картку</option>';
  cards.forEach(({ card, bank }) => {
    const option = document.createElement('option');
    option.value = bank.id;
    option.textContent = `${bank.name} •••• ${card.lastFour} (${formatWalletCash(card.balance, bank.currency)})`;
    select.appendChild(option);
  });
  if (cards.some(entry => entry.bank.id === previousValue)) select.value = previousValue;
}

function updateWalletPreviews() {
  const topUpCard = getWalletCard(document.getElementById('walletTopUpCard').value);
  const topUpAmount = Number(document.getElementById('walletTopUpAmount').value);
  const topUpPreview = document.getElementById('walletTopUpPreview');
  const topUpBank = topUpCard && getWalletBank(topUpCard.bankId);
  const topUpUnits = topUpBank && Number.isFinite(topUpAmount) && topUpAmount > 0
    ? getCardUnitsFromUah(topUpAmount, topUpBank.currency)
    : 0;
  const topUpSpent = topUpBank ? roundWalletAmount(topUpUnits * WALLET_EXCHANGE[topUpBank.currency].uahPerUnit) : 0;

  if (!topUpCard || !topUpBank || !Number.isFinite(topUpAmount) || topUpAmount <= 0) {
    topUpPreview.textContent = 'Оберіть картку та введіть суму.';
  } else if (topUpSpent < 0.01) {
    topUpPreview.textContent = 'Мінімальна сума для цієї валюти замала.';
  } else {
    topUpPreview.textContent = `Списати ${formatWalletCash(topUpSpent)} → зарахувати ${formatWalletCash(topUpUnits, topUpBank.currency)}. Доступно: ${formatWalletCash(state.wallet.earnedUah)}.`;
  }
  const topUpButton = document.getElementById('walletTopUpBtn');
  topUpButton.disabled = !topUpCard || !topUpBank || topUpSpent < 0.01 || topUpSpent > state.wallet.earnedUah;
  document.getElementById('walletTopUpAmount').max = state.wallet.earnedUah.toFixed(2);

  const convertCard = getWalletCard(document.getElementById('walletConvertCard').value);
  const convertAmount = Number(document.getElementById('walletConvertAmount').value);
  const convertPreview = document.getElementById('walletConvertPreview');
  const convertBank = convertCard && getWalletBank(convertCard.bankId);
  const convertRate = convertBank && WALLET_EXCHANGE[convertBank.currency];
  const points = convertRate && Number.isFinite(convertAmount) && convertAmount > 0
    ? Math.floor(convertAmount * convertRate.pointsPerUnit + 1e-8)
    : 0;

  document.getElementById('walletConvertCurrency').textContent = convertBank ? convertRate.symbol : '—';
  document.getElementById('walletConvertAmount').max = convertCard ? convertCard.balance.toFixed(2) : '';
  if (!convertCard || !convertBank || !Number.isFinite(convertAmount) || convertAmount <= 0) {
    convertPreview.textContent = 'Оберіть картку та введіть суму.';
  } else if (points < 1) {
    convertPreview.textContent = 'Ця сума замала для конвертації.';
  } else {
    convertPreview.textContent = `${formatWalletCash(convertAmount, convertBank.currency)} → ${points.toLocaleString('uk-UA')} pts. На картці: ${formatWalletCash(convertCard.balance, convertBank.currency)}.`;
  }
  const convertButton = document.getElementById('walletConvertBtn');
  convertButton.disabled = !convertCard || !convertBank || points < 1 || convertAmount > convertCard.balance;
}

function renderWalletGameControls() {
  const startButton = document.getElementById('walletGameStartBtn');
  const signalButton = document.getElementById('walletGameSignalBtn');
  const remaining = Math.max(0, state.wallet.gameCooldownUntil - Date.now());
  const onCooldown = remaining > 0;
  startButton.disabled = walletReflexGame.status !== 'idle' || onCooldown;
  startButton.textContent = onCooldown ? `Повторити через ${Math.ceil(remaining / 1000)} с` : '▶ Почати гру';
  signalButton.disabled = !['waiting', 'ready'].includes(walletReflexGame.status);
  signalButton.classList.toggle('is-ready', walletReflexGame.status === 'ready');
  signalButton.textContent = walletReflexGame.status === 'ready'
    ? 'НАТИСНИ ЗАРАЗ!'
    : walletReflexGame.status === 'waiting' ? 'Чекай сигнал…' : 'Чекай сигнал';

  const messages = {
    waiting: `Раунд ${walletReflexGame.round}/${WALLET_GAME_ROUNDS}: дочекайся зеленого сигналу.`,
    ready: 'Зелений сигнал! Натискай!',
    between: walletGameMessage || 'Раунд зараховано. Готуємо наступний…',
    idle: walletGameMessage || (onCooldown
      ? `Наступна спроба буде доступна через ${Math.ceil(remaining / 1000)} с.`
      : 'Готовий? Запусти раунд і дочекайся сигналу.')
  };
  document.getElementById('walletGameStatus').textContent = messages[walletReflexGame.status];
  document.getElementById('walletGameProgress').textContent =
    `Успіхів: ${walletReflexGame.successes} · Раунд: ${walletReflexGame.round}/${WALLET_GAME_ROUNDS}`;
}

function renderWalletPrecisionControls() {
  const button = document.getElementById('walletTimingBtn');
  const remaining = Math.max(0, state.wallet.timingCooldownUntil - Date.now());
  const running = walletPrecisionGame.status === 'running';
  button.disabled = !running && remaining > 0;
  button.textContent = running
    ? 'Зупинити маркер'
    : remaining > 0 ? `Грати через ${Math.ceil(remaining / 1000)} с` : 'Почати раунд';
  button.classList.toggle('is-running', running);
  document.getElementById('walletTimingMarker').style.left = `${walletPrecisionGame.progress * 100}%`;
  document.getElementById('walletTimingStatus').textContent = running
    ? 'Маркер рухається — зупини його в зеленій зоні.'
    : walletPrecisionMessage || (remaining > 0
      ? `Раунд відновиться через ${Math.ceil(remaining / 1000)} секунд.`
      : 'Натисни «Почати», а потім зупини маркер у зеленій зоні.');
}

function updateWalletPrecisionFrame(now) {
  if (walletPrecisionGame.status !== 'running') return;
  const phase = ((now - walletPrecisionGame.startedAt) % 2200) / 2200;
  walletPrecisionGame.progress = phase < 0.5 ? phase * 2 : 2 - phase * 2;
  document.getElementById('walletTimingMarker').style.left = `${walletPrecisionGame.progress * 100}%`;
  walletPrecisionGame.frameId = requestAnimationFrame(updateWalletPrecisionFrame);
}

function startWalletPrecisionGame() {
  if (walletPrecisionGame.status === 'running' || state.wallet.timingCooldownUntil > Date.now()) return;
  walletPrecisionMessage = '';
  walletPrecisionGame = {
    status: 'running',
    progress: 0,
    startedAt: performance.now(),
    frameId: null,
    timeoutId: null
  };
  walletPrecisionGame.timeoutId = setTimeout(() => finishWalletPrecisionGame(true), 10000);
  renderWalletPrecisionControls();
  walletPrecisionGame.frameId = requestAnimationFrame(updateWalletPrecisionFrame);
}

function finishWalletPrecisionGame(timedOut = false) {
  if (walletPrecisionGame.status !== 'running') return;
  if (walletPrecisionGame.frameId !== null) cancelAnimationFrame(walletPrecisionGame.frameId);
  clearTimeout(walletPrecisionGame.timeoutId);
  const difference = Math.abs(walletPrecisionGame.progress - 0.5);
  const reward = timedOut ? 0 : difference <= 0.025 ? 12 : difference <= 0.075 ? 8 : difference <= 0.14 ? 4 : 0;
  state.wallet.earnedUah = roundWalletAmount(state.wallet.earnedUah + reward);
  state.wallet.timingCooldownUntil = Date.now() + WALLET_EXTRA_GAME_COOLDOWN;
  walletPrecisionGame.status = 'idle';
  walletPrecisionMessage = timedOut
    ? 'Час раунду вичерпано — нагороду не отримано.'
    : reward > 0
      ? `Влучність ${Math.round((1 - difference * 2) * 100)}% — зароблено ${formatWalletCash(reward)}.`
      : 'Поза зеленою зоною — цього разу без винагороди.';
  saveGame();
  updateUI();
  renderWalletPrecisionControls();
  showToast(reward > 0 ? `⏱ Зароблено ${formatWalletCash(reward)}!` : '⏱ Раунд завершено. Наступна спроба — за 60 секунд.');
}

function handleWalletPrecisionButton() {
  if (walletPrecisionGame.status === 'running') finishWalletPrecisionGame();
  else startWalletPrecisionGame();
}

function renderWalletMemoryControls() {
  const remaining = Math.max(0, state.wallet.memoryCooldownUntil - Date.now());
  const startButton = document.getElementById('walletMemoryStartBtn');
  startButton.disabled = walletMemoryGame.status !== 'idle' || remaining > 0;
  startButton.textContent = remaining > 0
    ? `Грати через ${Math.ceil(remaining / 1000)} с`
    : walletMemoryGame.status === 'showing' ? 'Запам’ятовуй…' : 'Почати гру';
  document.querySelectorAll('[data-memory-color]').forEach(button => {
    button.disabled = walletMemoryGame.status !== 'input';
  });
  document.querySelectorAll('[data-memory-step]').forEach((slot, index) => {
    const active = walletMemoryGame.status === 'showing' && index === walletMemoryGame.activeStep;
    const complete = walletMemoryGame.status === 'input' && index < walletMemoryGame.inputIndex;
    slot.className = 'wallet-memory-sequence__slot';
    slot.textContent = complete ? '✓' : active ? WALLET_MEMORY_SYMBOLS[walletMemoryGame.sequence[index]] : '•';
    if (active) slot.classList.add('is-lit', `is-color-${walletMemoryGame.sequence[index]}`);
    if (complete) slot.classList.add('is-complete');
  });
  const status = walletMemoryGame.status === 'showing'
    ? 'Запам’ятай порядок кольорових сигналів.'
    : walletMemoryGame.status === 'input'
      ? 'Тепер повтори послідовність.'
      : walletMemoryMessage || (remaining > 0
        ? `Нова гра буде доступна через ${Math.ceil(remaining / 1000)} секунд.`
        : 'Почни гру, щоб побачити сигнали.');
  document.getElementById('walletMemoryStatus').textContent = status;
  document.getElementById('walletMemoryProgress').textContent = walletMemoryGame.status === 'input'
    ? `Правильних натискань: ${walletMemoryGame.inputIndex}/${walletMemoryGame.sequence.length}`
    : 'Нагорода додається за кожен правильний крок.';
}

function showWalletMemoryStep(index) {
  if (walletMemoryGame.status !== 'showing') return;
  if (index >= walletMemoryGame.sequence.length) {
    walletMemoryGame.status = 'input';
    walletMemoryGame.activeStep = -1;
    renderWalletMemoryControls();
    return;
  }
  walletMemoryGame.activeStep = index;
  renderWalletMemoryControls();
  walletMemoryGame.flashTimer = setTimeout(() => {
    walletMemoryGame.activeStep = -1;
    renderWalletMemoryControls();
    walletMemoryGame.stepTimer = setTimeout(() => showWalletMemoryStep(index + 1), 190);
  }, 420);
}

function startWalletMemoryGame() {
  if (walletMemoryGame.status !== 'idle' || state.wallet.memoryCooldownUntil > Date.now()) return;
  walletMemoryMessage = '';
  walletMemoryGame = {
    status: 'showing',
    sequence: Array.from({ length: 4 }, () => Math.floor(Math.random() * WALLET_MEMORY_SYMBOLS.length)),
    inputIndex: 0,
    activeStep: -1,
    flashTimer: null,
    stepTimer: null
  };
  renderWalletMemoryControls();
  walletMemoryGame.stepTimer = setTimeout(() => showWalletMemoryStep(0), 350);
}

function finishWalletMemoryGame(completed) {
  clearTimeout(walletMemoryGame.flashTimer);
  clearTimeout(walletMemoryGame.stepTimer);
  const reward = walletMemoryGame.inputIndex * 4;
  state.wallet.earnedUah = roundWalletAmount(state.wallet.earnedUah + reward);
  state.wallet.memoryCooldownUntil = Date.now() + WALLET_EXTRA_GAME_COOLDOWN;
  walletMemoryGame.status = 'idle';
  walletMemoryGame.activeStep = -1;
  walletMemoryMessage = completed
    ? `Послідовність відтворено! +${formatWalletCash(reward)}.`
    : reward > 0
      ? `Правильних кроків: ${walletMemoryGame.inputIndex}. Зароблено ${formatWalletCash(reward)}.`
      : 'Послідовність не збіглася — спробуй ще раз пізніше.';
  saveGame();
  updateUI();
  renderWalletMemoryControls();
  showToast(reward > 0 ? `🧠 Зароблено ${formatWalletCash(reward)}!` : '🧠 Раунд завершено без винагороди.');
}

function handleWalletMemoryInput(event) {
  const button = event.target.closest('[data-memory-color]');
  if (!button || walletMemoryGame.status !== 'input') return;
  const color = Number(button.dataset.memoryColor);
  if (color !== walletMemoryGame.sequence[walletMemoryGame.inputIndex]) {
    finishWalletMemoryGame(false);
    return;
  }
  walletMemoryGame.inputIndex += 1;
  if (walletMemoryGame.inputIndex === walletMemoryGame.sequence.length) finishWalletMemoryGame(true);
  else renderWalletMemoryControls();
}

function renderWalletProReactionControls() {
  const remaining = Math.max(0, state.wallet.reactionProCooldownUntil - Date.now());
  const active = ['waiting', 'ready', 'between'].includes(walletProReactionGame.status);
  const startButton = document.getElementById('walletReactionProStartBtn');
  const signalButton = document.getElementById('walletReactionProSignalBtn');
  startButton.disabled = active || remaining > 0;
  startButton.textContent = remaining > 0 ? `Грати через ${Math.ceil(remaining / 1000)} с` : 'Почати серію';
  signalButton.disabled = !['waiting', 'ready'].includes(walletProReactionGame.status);
  signalButton.classList.toggle('is-ready', walletProReactionGame.status === 'ready');
  signalButton.textContent = walletProReactionGame.status === 'ready'
    ? 'НАТИСНИ ЗАРАЗ!'
    : walletProReactionGame.status === 'waiting' ? 'Не тисни…' : 'Чекай сигнал';

  const message = {
    waiting: `Раунд ${walletProReactionGame.round}/${WALLET_PRO_REACTION_ROUNDS}: дочекайся сигналу.`,
    ready: 'Зелений сигнал! Реагуй швидко!',
    between: 'Влучно! Готуємо наступний сигнал…',
    idle: walletProReactionMessage || (remaining > 0
      ? `Серія відновиться через ${Math.ceil(remaining / 1000)} секунд.`
      : 'Запусти серію та дочекайся кожного сигналу.')
  };
  document.getElementById('walletReactionProStatus').textContent = message[walletProReactionGame.status];
  document.getElementById('walletReactionProProgress').textContent =
    `Точних натискань: ${walletProReactionGame.successes}/${WALLET_PRO_REACTION_ROUNDS} · до 60 ₴`;
}

function finishWalletProReactionGame(completed) {
  clearTimeout(walletProReactionGame.waitTimer);
  clearTimeout(walletProReactionGame.signalTimer);
  clearTimeout(walletProReactionGame.nextRoundTimer);
  const reward = walletProReactionGame.successes * WALLET_PRO_REACTION_REWARD;
  state.wallet.earnedUah = roundWalletAmount(state.wallet.earnedUah + reward);
  state.wallet.reactionProCooldownUntil = Date.now() + WALLET_HARD_GAME_COOLDOWN;
  walletProReactionGame.status = 'idle';
  walletProReactionMessage = completed
    ? `Серія пройдена! Зароблено ${formatWalletCash(reward)}.`
    : `Серію завершено: ${walletProReactionGame.successes}/${WALLET_PRO_REACTION_ROUNDS}. Зароблено ${formatWalletCash(reward)}.`;
  saveGame();
  updateUI();
  renderWalletProReactionControls();
  showToast(reward > 0 ? `⚡ Зароблено ${formatWalletCash(reward)}!` : '⚡ Серію завершено без винагороди.');
}

function scheduleWalletProReactionRound() {
  walletProReactionGame.status = 'waiting';
  renderWalletProReactionControls();
  walletProReactionGame.waitTimer = setTimeout(() => {
    if (walletProReactionGame.status !== 'waiting') return;
    walletProReactionGame.status = 'ready';
    renderWalletProReactionControls();
    walletProReactionGame.signalTimer = setTimeout(() => finishWalletProReactionGame(false), 950);
  }, 900 + Math.random() * 2100);
}

function startWalletProReactionGame() {
  if (walletProReactionGame.status !== 'idle' || state.wallet.reactionProCooldownUntil > Date.now()) return;
  walletProReactionMessage = '';
  walletProReactionGame = {
    status: 'waiting',
    round: 1,
    successes: 0,
    waitTimer: null,
    signalTimer: null,
    nextRoundTimer: null
  };
  scheduleWalletProReactionRound();
}

function handleWalletProReactionSignal() {
  if (walletProReactionGame.status === 'waiting') {
    finishWalletProReactionGame(false);
    return;
  }
  if (walletProReactionGame.status !== 'ready') return;
  clearTimeout(walletProReactionGame.signalTimer);
  walletProReactionGame.successes += 1;
  if (walletProReactionGame.successes >= WALLET_PRO_REACTION_ROUNDS) {
    finishWalletProReactionGame(true);
    return;
  }
  walletProReactionGame.status = 'between';
  renderWalletProReactionControls();
  walletProReactionGame.nextRoundTimer = setTimeout(() => {
    walletProReactionGame.round += 1;
    scheduleWalletProReactionRound();
  }, 450);
}

function renderWalletCodeControls() {
  const remaining = Math.max(0, state.wallet.codeCooldownUntil - Date.now());
  const input = document.getElementById('walletCodeInput');
  const submit = document.getElementById('walletCodeSubmitBtn');
  const start = document.getElementById('walletCodeStartBtn');
  const canAnswer = walletCodeGame.status === 'input';
  start.disabled = walletCodeGame.status !== 'idle' || remaining > 0;
  start.textContent = remaining > 0 ? `Грати через ${Math.ceil(remaining / 1000)} с` : 'Почати гру';
  input.disabled = !canAnswer;
  submit.disabled = !canAnswer;
  document.getElementById('walletCodeDisplay').textContent =
    walletCodeGame.status === 'showing' ? walletCodeGame.code : '•••••••';
  document.getElementById('walletCodeStatus').textContent = walletCodeGame.status === 'showing'
    ? 'Дивись уважно — код скоро зникне.'
    : walletCodeGame.status === 'input'
      ? `Залишилось ${Math.max(0, Math.ceil((walletCodeGame.deadlineAt - Date.now()) / 1000))} с на одну спробу.`
    : walletCodeMessage || (remaining > 0
      ? `Наступний код буде доступний через ${Math.ceil(remaining / 1000)} секунд.`
      : 'Після старту код з’явиться на короткий час.');
}

function startWalletCodeGame() {
  if (walletCodeGame.status !== 'idle' || state.wallet.codeCooldownUntil > Date.now()) return;
  walletCodeMessage = '';
  walletCodeGame = {
    status: 'showing',
    code: String(Math.floor(1000000 + Math.random() * 9000000)),
    deadlineAt: 0,
    timeoutId: null
  };
  document.getElementById('walletCodeInput').value = '';
  renderWalletCodeControls();
  walletCodeGame.timeoutId = setTimeout(() => {
    if (walletCodeGame.status !== 'showing') return;
    walletCodeGame.status = 'input';
    walletCodeGame.deadlineAt = Date.now() + 8000;
    renderWalletCodeControls();
    document.getElementById('walletCodeInput').focus();
    walletCodeGame.timeoutId = setTimeout(() => finishWalletCodeGame(false), 8000);
  }, 2600);
}

function finishWalletCodeGame(success) {
  clearTimeout(walletCodeGame.timeoutId);
  const reward = success ? WALLET_CODE_REWARD : 0;
  state.wallet.earnedUah = roundWalletAmount(state.wallet.earnedUah + reward);
  state.wallet.codeCooldownUntil = Date.now() + WALLET_HARD_GAME_COOLDOWN;
  walletCodeGame.status = 'idle';
  walletCodeMessage = success
    ? `Код підібрано! Зароблено ${formatWalletCash(reward)}.`
    : 'Код неправильний — винагороди цього разу немає.';
  document.getElementById('walletCodeInput').value = '';
  saveGame();
  updateUI();
  renderWalletCodeControls();
  showToast(success ? `🔐 Зароблено ${formatWalletCash(reward)}!` : '🔐 Код не збігся. Спробуй ще раз пізніше.');
}

function handleWalletCodeSubmit(event) {
  event.preventDefault();
  if (walletCodeGame.status !== 'input') return;
  const enteredCode = document.getElementById('walletCodeInput').value.trim();
  finishWalletCodeGame(enteredCode === walletCodeGame.code);
}

function createWalletMathQuestion() {
  const left = 11 + Math.floor(Math.random() * 19);
  const right = 7 + Math.floor(Math.random() * 12);
  walletMathGame.answer = left * right;
  document.getElementById('walletMathQuestion').textContent = `${left} × ${right} = ?`;
}

function renderWalletMathControls() {
  const remainingCooldown = Math.max(0, state.wallet.mathCooldownUntil - Date.now());
  const playing = walletMathGame.status === 'playing';
  const start = document.getElementById('walletMathStartBtn');
  const input = document.getElementById('walletMathInput');
  const submit = document.getElementById('walletMathSubmitBtn');
  start.disabled = playing || remainingCooldown > 0;
  start.textContent = remainingCooldown > 0
    ? `Грати через ${Math.ceil(remainingCooldown / 1000)} с`
    : 'Почати спринт';
  input.disabled = !playing;
  submit.disabled = !playing;
  if (playing) {
    const secondsLeft = Math.max(0, Math.ceil((walletMathGame.startedAt + 25000 - Date.now()) / 1000));
    document.getElementById('walletMathStatus').textContent =
      `Залишилось ${secondsLeft} с · правильних відповідей: ${walletMathGame.correct}.`;
  } else {
    const message = walletMathMessage || (remainingCooldown > 0
      ? `Наступний спринт через ${Math.ceil(remainingCooldown / 1000)} секунд.`
      : 'Шість прикладів, обмежений час і жодних підказок.');
    document.getElementById('walletMathStatus').textContent = message;
  }
  document.getElementById('walletMathProgress').textContent = playing
    ? `Приклад ${walletMathGame.round}/${WALLET_MATH_ROUNDS} · до 48 ₴`
    : 'До 48 ₴ · перерва 2 хв';
}

function startWalletMathGame() {
  if (walletMathGame.status === 'playing' || state.wallet.mathCooldownUntil > Date.now()) return;
  walletMathMessage = '';
  walletMathGame = {
    status: 'playing',
    round: 1,
    correct: 0,
    answer: 0,
    startedAt: Date.now(),
    timeoutId: null
  };
  document.getElementById('walletMathInput').value = '';
  createWalletMathQuestion();
  renderWalletMathControls();
  document.getElementById('walletMathInput').focus();
  walletMathGame.timeoutId = setTimeout(() => finishWalletMathGame(false), 25000);
}

function finishWalletMathGame(completed) {
  if (walletMathGame.status !== 'playing') return;
  clearTimeout(walletMathGame.timeoutId);
  const reward = walletMathGame.correct * WALLET_MATH_REWARD_PER_ANSWER;
  state.wallet.earnedUah = roundWalletAmount(state.wallet.earnedUah + reward);
  state.wallet.mathCooldownUntil = Date.now() + WALLET_HARD_GAME_COOLDOWN;
  walletMathGame.status = 'idle';
  walletMathMessage = completed
    ? `Спринт завершено: ${walletMathGame.correct}/${WALLET_MATH_ROUNDS}. Зароблено ${formatWalletCash(reward)}.`
    : `Час вичерпано: правильних відповідей ${walletMathGame.correct}. Зароблено ${formatWalletCash(reward)}.`;
  document.getElementById('walletMathInput').value = '';
  saveGame();
  updateUI();
  renderWalletMathControls();
  showToast(reward > 0 ? `∑ Зароблено ${formatWalletCash(reward)}!` : '∑ Час вичерпано — без винагороди.');
}

function handleWalletMathSubmit(event) {
  event.preventDefault();
  if (walletMathGame.status !== 'playing') return;
  const enteredAnswer = Number(document.getElementById('walletMathInput').value);
  if (!Number.isFinite(enteredAnswer)) return;
  if (enteredAnswer === walletMathGame.answer) walletMathGame.correct += 1;
  if (walletMathGame.round >= WALLET_MATH_ROUNDS) {
    finishWalletMathGame(true);
    return;
  }
  walletMathGame.round += 1;
  document.getElementById('walletMathInput').value = '';
  createWalletMathQuestion();
  renderWalletMathControls();
  document.getElementById('walletMathInput').focus();
}

function renderWalletView() {
  document.getElementById('walletEarnedBalance').textContent = formatWalletCash(state.wallet.earnedUah);
  document.getElementById('walletCasePoints').textContent = formatMoney(state.balance);
  renderWalletCards();
  renderWalletCardOptions('walletTopUpCard');
  renderWalletCardOptions('walletConvertCard');
  renderWalletGameControls();
  renderWalletPrecisionControls();
  renderWalletMemoryControls();
  renderWalletProReactionControls();
  renderWalletCodeControls();
  renderWalletMathControls();
  updateWalletPreviews();
}

function openWalletRegistration(bankId, trigger = null) {
  const bank = getWalletBank(bankId);
  if (!bank) {
    showToast('⚠️ Не вдалося знайти цей віртуальний банк.');
    return;
  }
  if (getWalletCard(bankId)) {
    showToast('ℹ️ Для цього банку картку вже створено.');
    return;
  }
  pendingWalletBankId = bankId;
  walletRegistrationTrigger = trigger;
  document.getElementById('walletRegisterBankArt').innerHTML = renderWalletBankArtwork(bank, 'register');
  document.getElementById('walletRegisterBankName').textContent = bank.name;
  document.getElementById('walletRegisterBankDescriptor').textContent = bank.descriptor;
  document.getElementById('walletRegisterCurrency').textContent = `${bank.currency} (${WALLET_EXCHANGE[bank.currency].symbol})`;
  document.getElementById('walletRegisterRate').textContent = getWalletBankRateLabel(bank);
  document.getElementById('walletCardNickname').value = '';
  document.getElementById('walletRegisterConfirm').checked = false;
  document.getElementById('walletRegisterCreateBtn').disabled = true;
  document.getElementById('walletRegisterModal').classList.remove('hidden');
  document.getElementById('walletCardNickname').focus();
}

function closeWalletRegistration(restoreFocus = true) {
  document.getElementById('walletRegisterModal').classList.add('hidden');
  pendingWalletBankId = null;
  if (restoreFocus && walletRegistrationTrigger && walletRegistrationTrigger.isConnected) walletRegistrationTrigger.focus();
  walletRegistrationTrigger = null;
}

function registerWalletCard(bankId, nickname) {
  const bank = getWalletBank(bankId);
  if (!bank) {
    showToast('⚠️ Не вдалося знайти цей віртуальний банк.');
    return;
  }
  if (getWalletCard(bankId)) {
    showToast('ℹ️ Для цього банку картку вже створено.');
    return;
  }
  const lastFour = String(Math.floor(1000 + Math.random() * 9000));
  state.wallet.cards.push({
    id: `${bank.id}-${Date.now()}`,
    bankId: bank.id,
    lastFour,
    nickname: nickname || 'Моя картка',
    balance: 0
  });
  saveGame();
  renderWalletView();
  showToast(`✅ Створено віртуальну картку ${bank.name}.`);
}

function scheduleWalletReflexRound() {
  walletReflexGame.status = 'waiting';
  renderWalletGameControls();
  walletReflexGame.waitTimer = setTimeout(() => {
    if (walletReflexGame.status !== 'waiting') return;
    walletReflexGame.status = 'ready';
    renderWalletGameControls();
    walletReflexGame.signalTimer = setTimeout(() => finishWalletReflexRound(false), 1400);
  }, 700 + Math.random() * 1800);
}

function startWalletReflexGame() {
  if (walletReflexGame.status !== 'idle' || state.wallet.gameCooldownUntil > Date.now()) return;
  walletGameMessage = '';
  walletReflexGame = { status: 'waiting', round: 1, successes: 0, waitTimer: null, signalTimer: null, nextRoundTimer: null };
  scheduleWalletReflexRound();
}

function finishWalletReflexRound(success) {
  clearTimeout(walletReflexGame.waitTimer);
  clearTimeout(walletReflexGame.signalTimer);
  if (success) walletReflexGame.successes += 1;
  if (walletReflexGame.round < WALLET_GAME_ROUNDS) {
    walletGameMessage = success ? 'Влучно! Наступний раунд уже близько.' : 'Раунд пропущено. Спробуй наступний.';
    walletReflexGame.status = 'between';
    renderWalletGameControls();
    walletReflexGame.nextRoundTimer = setTimeout(() => {
      walletReflexGame.round += 1;
      scheduleWalletReflexRound();
    }, 550);
    return;
  }

  const reward = walletReflexGame.successes * WALLET_REWARD_PER_HIT;
  state.wallet.earnedUah = roundWalletAmount(state.wallet.earnedUah + reward);
  state.wallet.gameCooldownUntil = Date.now() + WALLET_GAME_COOLDOWN;
  walletGameMessage = reward > 0
    ? `Гру завершено: +${formatWalletCash(reward)} зароблених.`
    : 'Гру завершено без влучань — цього разу без винагороди.';
  walletReflexGame.status = 'idle';
  saveGame();
  updateUI();
  renderWalletGameControls();
  showToast(reward > 0 ? `🎮 Зароблено ${formatWalletCash(reward)}!` : '🎮 Спробу завершено. Наступна — за 45 секунд.');
}

function handleWalletReflexSignal() {
  if (walletReflexGame.status === 'waiting') finishWalletReflexRound(false);
  else if (walletReflexGame.status === 'ready') finishWalletReflexRound(true);
}

function transferEarnedMoneyToCard() {
  const bankId = document.getElementById('walletTopUpCard').value;
  const card = getWalletCard(bankId);
  const bank = getWalletBank(bankId);
  const requestedAmount = roundWalletAmount(Number(document.getElementById('walletTopUpAmount').value));
  if (!card || !bank || !Number.isFinite(requestedAmount) || requestedAmount <= 0) {
    showToast('⚠️ Обери картку та введи коректну суму.');
    return;
  }
  const cardAmount = getCardUnitsFromUah(requestedAmount, bank.currency);
  const spentAmount = roundWalletAmount(cardAmount * WALLET_EXCHANGE[bank.currency].uahPerUnit);
  if (cardAmount < 0.01 || spentAmount > state.wallet.earnedUah) {
    showToast('⚠️ Недостатньо зароблених коштів або сума замала.');
    return;
  }
  state.wallet.earnedUah = roundWalletAmount(state.wallet.earnedUah - spentAmount);
  card.balance = roundWalletAmount(card.balance + cardAmount);
  document.getElementById('walletTopUpAmount').value = '';
  saveGame();
  updateUI();
  showToast(`💳 На картку зараховано ${formatWalletCash(cardAmount, bank.currency)}.`);
}

function transferCardMoneyToPoints() {
  const bankId = document.getElementById('walletConvertCard').value;
  const card = getWalletCard(bankId);
  const bank = getWalletBank(bankId);
  const amount = roundWalletAmount(Number(document.getElementById('walletConvertAmount').value));
  if (!card || !bank || !Number.isFinite(amount) || amount <= 0) {
    showToast('⚠️ Обери картку та введи коректну суму.');
    return;
  }
  if (amount > card.balance) {
    showToast('⚠️ На віртуальній картці недостатньо коштів.');
    return;
  }
  const points = Math.floor(amount * WALLET_EXCHANGE[bank.currency].pointsPerUnit + 1e-8);
  if (points < 1) {
    showToast('⚠️ Сума замала для конвертації.');
    return;
  }
  card.balance = roundWalletAmount(card.balance - amount);
  state.balance = roundWalletAmount(state.balance + points / 100);
  document.getElementById('walletConvertAmount').value = '';
  saveGame();
  updateUI();
  showToast(`💰 На баланс кейсів зараховано ${points.toLocaleString('uk-UA')} pts.`);
}

document.getElementById('walletGameStartBtn').addEventListener('click', startWalletReflexGame);
document.getElementById('walletGameSignalBtn').addEventListener('click', handleWalletReflexSignal);
document.getElementById('walletTimingBtn').addEventListener('click', handleWalletPrecisionButton);
document.getElementById('walletMemoryStartBtn').addEventListener('click', startWalletMemoryGame);
document.querySelector('.wallet-memory-buttons').addEventListener('click', handleWalletMemoryInput);
document.getElementById('walletReactionProStartBtn').addEventListener('click', startWalletProReactionGame);
document.getElementById('walletReactionProSignalBtn').addEventListener('click', handleWalletProReactionSignal);
document.getElementById('walletCodeStartBtn').addEventListener('click', startWalletCodeGame);
document.getElementById('walletCodeForm').addEventListener('submit', handleWalletCodeSubmit);
document.getElementById('walletMathStartBtn').addEventListener('click', startWalletMathGame);
document.getElementById('walletMathForm').addEventListener('submit', handleWalletMathSubmit);
const walletBankGrid = document.getElementById('walletBankGrid');
walletBankGrid.addEventListener('click', handleWalletCardMenuAction);
walletBankGrid.addEventListener('toggle', event => {
  const menu = event.target;
  if (!(menu instanceof HTMLDetailsElement) || !menu.open) return;
  walletBankGrid.querySelectorAll('.wallet-bank-card__menu[open]').forEach(other => {
    if (other !== menu) other.open = false;
  });
}, true);
walletBankGrid.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const menu = event.target.closest('.wallet-bank-card__menu[open]');
  if (!menu) return;
  menu.open = false;
  menu.querySelector('summary').focus();
});
document.addEventListener('click', event => {
  if (event.target.closest('.wallet-bank-card__menu')) return;
  walletBankGrid.querySelectorAll('.wallet-bank-card__menu[open]').forEach(menu => {
    menu.open = false;
  });
});
document.getElementById('walletTopUpCard').addEventListener('change', updateWalletPreviews);
document.getElementById('walletTopUpAmount').addEventListener('input', updateWalletPreviews);
document.getElementById('walletTopUpBtn').addEventListener('click', transferEarnedMoneyToCard);
document.getElementById('walletConvertCard').addEventListener('change', updateWalletPreviews);
document.getElementById('walletConvertAmount').addEventListener('input', updateWalletPreviews);
document.getElementById('walletConvertBtn').addEventListener('click', transferCardMoneyToPoints);
document.getElementById('walletRegisterConfirm').addEventListener('change', event => {
  document.getElementById('walletRegisterCreateBtn').disabled = !event.currentTarget.checked;
});
document.getElementById('walletRegisterCancelBtn').addEventListener('click', () => closeWalletRegistration());
document.getElementById('walletRegisterCloseBtn').addEventListener('click', () => closeWalletRegistration());
document.getElementById('walletRegisterModal').addEventListener('click', event => {
  if (event.target.id === 'walletRegisterModal') closeWalletRegistration();
});
document.getElementById('walletRegisterCreateBtn').addEventListener('click', () => {
  if (!document.getElementById('walletRegisterConfirm').checked) {
    showToast('⚠️ Підтверди, що картка віртуальна.');
    return;
  }
  if (!pendingWalletBankId) {
    showToast('⚠️ Спочатку обери банк.');
    return;
  }
  const nickname = document.getElementById('walletCardNickname').value.trim().replace(/\s+/g, ' ').slice(0, 24);
  const bankId = pendingWalletBankId;
  closeWalletRegistration(false);
  registerWalletCard(bankId, nickname);
  document.getElementById('walletBanksTitle').focus();
});
document.getElementById('walletRegisterModal').addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeWalletRegistration();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = [...event.currentTarget.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
setInterval(() => {
  if (!document.getElementById('walletView').classList.contains('hidden')) {
    renderWalletGameControls();
    renderWalletPrecisionControls();
    renderWalletMemoryControls();
    renderWalletProReactionControls();
    renderWalletCodeControls();
    renderWalletMathControls();
  }
}, 1000);

// === 8. ПЕРЕМИКАННЯ ВКЛАДОК ===
function switchTab(tabName) {
  if (state.isSpinning || state.isUpgrading || state.isBattleRunning) return;

  const gameTabs = ['games', 'battles', 'contracts', 'upgrade', 'bonus', 'plinko', 'crash'];
  const isGameTab = gameTabs.includes(tabName);
  document.querySelectorAll('.nav-tab[data-tab]').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabName || (isGameTab && t.dataset.tab === 'games'));
  });

  ['gamesView', 'catalogView', 'caseOpenView', 'battlesView', 'contractsView', 'upgradeView', 'bonusView', 'battlePassView', 'plinkoView', 'crashView', 'inspectView', 'profileView', 'walletView']
    .forEach(id => document.getElementById(id).classList.add('hidden'));

  if (tabName === 'games') document.getElementById('gamesView').classList.remove('hidden');
  else if (tabName === 'cases') document.getElementById('catalogView').classList.remove('hidden');
  else if (tabName === 'battles') {
    document.getElementById('battlesView').classList.remove('hidden');
    renderBattlesSetup();
  } else if (tabName === 'contracts') {
    document.getElementById('contractsView').classList.remove('hidden');
    renderContractsView();
  } else if (tabName === 'upgrade') {
    document.getElementById('upgradeView').classList.remove('hidden');
    renderUpgradeView();
  } else if (tabName === 'bonus') {
    document.getElementById('bonusView').classList.remove('hidden');
    renderBonusView();
  } else if (tabName === 'battlepass') {
    document.getElementById('battlePassView').classList.remove('hidden');
    renderBattlePassView();
  } else if (tabName === 'plinko') {
    document.getElementById('plinkoView').classList.remove('hidden');
    initPlinkoView();
  } else if (tabName === 'crash') {
    document.getElementById('crashView').classList.remove('hidden');
    initCrashView();
  } else if (tabName === 'inspect') {
    document.getElementById('inspectView').classList.remove('hidden');
    requestAnimationFrame(() => renderInspectView());
  } else if (tabName === 'profile') {
    document.getElementById('profileView').classList.remove('hidden');
    renderProfileAndInventoryView();
  } else if (tabName === 'wallet') {
    document.getElementById('walletView').classList.remove('hidden');
    renderWalletView();
  }
}

document.querySelectorAll('.nav-tab[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
document.querySelectorAll('[data-game-tab]').forEach(card => {
  card.addEventListener('click', () => switchTab(card.dataset.gameTab));
});
document.getElementById('headerRankPill').addEventListener('click', () => switchTab('profile'));
document.getElementById('addFundsBtn').addEventListener('click', () => switchTab('wallet'));
document.getElementById('pointsHowtoWalletBtn').addEventListener('click', () => switchTab('wallet'));

// === 9. КАТАЛОГ ТА ВІДКРИТТЯ КЕЙСІВ ===
function renderCasesCatalog() {
  const grid = document.getElementById('casesGrid');
  grid.innerHTML = '';
  const filtered = state.activeCategory === 'all' ? CASES_DATA : CASES_DATA.filter(c => c.cat === state.activeCategory);
  const itemCount = ALL_SKINS_POOL.length;
  const countMod100 = filtered.length % 100;
  const countMod10 = filtered.length % 10;
  const countLabel = countMod100 >= 11 && countMod100 <= 14 ? 'кейсів' : countMod10 === 1 ? 'кейс' : countMod10 >= 2 && countMod10 <= 4 ? 'кейси' : 'кейсів';
  document.getElementById('caseCatalogCollectionCount').textContent = CASES_DATA.length.toLocaleString('uk-UA');
  document.getElementById('caseCatalogItemCount').textContent = itemCount.toLocaleString('uk-UA');
  document.getElementById('caseCatalogResultCount').textContent = `${filtered.length} ${countLabel}`;

  filtered.forEach(c => {
    const xpReward = getCaseXPReward(c.price);
    const card = document.createElement('div');
    card.className = 'case-card';
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    card.setAttribute('aria-label', `Відкрити ${c.name}, ціна ${formatMoney(c.price)}`);
    card.style.setProperty('--case-accent', c.bc2);
    card.style.setProperty('--case-glow', c.bc2 + '33');
    card.innerHTML = `
      <span class="case-card__tag">${c.tag}</span>
      <div class="case-card__art">${renderCaseBoxSVG(c.bc1, c.bc2, c.emblem, c.boxStyle || 'case')}</div>
      <div class="case-card__title">${c.name}</div>
      <div class="case-card__sub"><span>${c.items.length} предметів у колекції</span><span>+${xpReward} XP</span></div>
      <div class="case-card__loot">
        <div class="case-card__loot-heading">ПРИКЛАДИ ПРЕДМЕТІВ</div>
        <div class="case-card__loot-list"></div>
      </div>
      <div class="case-card__footer">
        <span class="case-card__price">${formatMoney(c.price)}</span>
        <span class="case-card__action">Відкрити <b aria-hidden="true">↗</b></span>
      </div>
    `;
    const sortedItems = sortCaseItemsByRarityAndPrice(c.items);
    const previewItems = [...new Set([0, Math.floor(sortedItems.length / 2), sortedItems.length - 1])]
      .map(index => sortedItems[index])
      .filter(Boolean);
    const lootList = card.querySelector('.case-card__loot-list');
    previewItems.forEach(item => {
      const row = document.createElement('span');
      row.className = 'case-card__loot-item';
      row.style.setProperty('--loot-accent', item.c2 || '#94a3b8');
      const marker = document.createElement('i');
      marker.setAttribute('aria-hidden', 'true');
      const name = document.createElement('span');
      name.textContent = `${item.weapon} | ${item.skin}`;
      row.append(marker, name);
      lootList.appendChild(row);
    });
    const openCase = () => openCasePage(c);
    card.addEventListener('click', openCase);
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCase();
      }
    });
    grid.appendChild(card);
  });
}

document.getElementById('categoryFilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.activeCategory = btn.dataset.cat;
  renderCasesCatalog();
});

function openCasePage(caseObj) {
  state.activeCase = caseObj;
  switchTab('none');
  document.getElementById('caseOpenView').classList.remove('hidden');
  document.getElementById('activeCaseTitle').textContent = caseObj.name;
  document.getElementById('activeCasePrice').textContent = formatMoney(caseObj.price);
  document.getElementById('caseOddsNote').textContent = caseObj.cat === 'capsules'
    ? 'Капсули: шанси розраховуються за їхніми вагами.'
    : 'Кейси: шанси за рідкістю CS2, рівномірно розподілені між предметами одного рівня.';
  updateSpinButtonUI();

  const adjustedItems = sortCaseItemsByRarityAndPrice(
    getCaseItemWeights(caseObj).map(({ item, effWeight }) => ({ ...item, effWeight }))
  );
  const totalWeight = adjustedItems.reduce((s, i) => s + i.effWeight, 0);
  const chanceLabels = getCaseChanceLabels(adjustedItems, totalWeight);

  const contentsGrid = document.getElementById('caseContentsGrid');
  contentsGrid.innerHTML = '';

  adjustedItems.forEach((item, index) => {
    const chance = chanceLabels[index];
    const div = document.createElement('div');
    div.className = `skin-card rarity-${item.rarity}`;
    div.innerHTML = `
      <div class="skin-card__top">
        <span class="skin-badge-wear">${item.rarityName}</span>
        <span class="skin-badge-st">🧊 3D</span>
      </div>
      <div class="skin-card__art-box"><div class="skin-art">${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}</div></div>
      <div>
        <div class="skin-card__weapon">${item.weapon}</div>
        <div class="skin-card__name">${item.skin}</div>
        <div class="skin-card__footer">
          <span class="skin-card__price">${formatMoney(item.price)}</span>
          <span class="skin-card__chance">${chance}%</span>
        </div>
      </div>
    `;
    div.addEventListener('click', () => {
      state.inspectSkin = item;
      state.inspectTargetUid = null;
      state.craftedStickers = [null, null, null];
      state.craftedCharm = null;
      switchTab('inspect');
    });
    contentsGrid.appendChild(div);
  });

  buildRouletteTracks(caseObj, state.openCount);
}

function updateSpinButtonUI() {
  if (!state.activeCase) return;
  document.getElementById('spinCountLabel').textContent = state.openCount;
  document.getElementById('spinBtnPrice').textContent = formatMoney(state.activeCase.price * state.openCount);
}

function buildRouletteTracks(caseObj, count, wonItems = []) {
  const container = document.getElementById('roulettesContainer');
  container.innerHTML = '';
  container.classList.toggle('roulettes-container--compact', count >= 3);

  for (let r = 0; r < count; r++) {
    const wrapper = document.createElement('div');
    wrapper.className = 'roulette-wrapper';
    const pointer = document.createElement('div');
    pointer.className = 'roulette-pointer';
    const viewport = document.createElement('div');
    viewport.className = 'roulette-viewport';
    const track = document.createElement('div');
    track.className = 'roulette-track';

    for (let i = 0; i < 46; i++) {
      const item = (i === 36 && wonItems[r]) ? wonItems[r] : getCaseWeightedItem(caseObj);
      const card = document.createElement('div');
      card.className = `roulette-item rarity-${item.rarity}`;
      card.innerHTML = `
        <div class="roulette-item__top">
          <span>${item.rarity === 'gold' ? '★ RARE' : item.type.toUpperCase()}</span>
          <span class="roulette-item__price">${formatMoney(item.price)}</span>
        </div>
        <div class="skin-art">${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}</div>
        <div>
          <div class="roulette-item__weapon">${item.weapon}</div>
          <div class="roulette-item__name">${item.skin}</div>
        </div>
      `;
      track.appendChild(card);
    }
    viewport.appendChild(track);
    wrapper.append(pointer, viewport);
    container.appendChild(wrapper);
  }
}

function spinCases() {
  if (state.isSpinning || !state.activeCase) return;
  const count = state.openCount;
  const totalCost = state.activeCase.price * count;

  if (state.balance < totalCost) {
    showToast('❌ Недостатньо коштів на балансі!');
    return;
  }

  state.balance -= totalCost;
  state.isSpinning = true;
  document.getElementById('spinBtn').disabled = true;

  const xpEarned = count * getCaseXPReward(state.activeCase.price);
  addXP(xpEarned);
  state.stats.casesOpened += count;
  state.bonusCasesCounter += count;
  recordQuestProgress('openCases', count);
  updateUI();

  const wonItems = [];
  for (let i = 0; i < count; i++) {
    wonItems.push(getCaseWeightedItem(state.activeCase));
  }

  buildRouletteTracks(state.activeCase, count, wonItems);

  const container = document.getElementById('roulettesContainer');
  const tracks = container.querySelectorAll('.roulette-track');
  const viewportCenter = container.querySelector('.roulette-viewport').offsetWidth / 2;
  const isFast = document.getElementById('fastOpenCheckbox').checked;
  const duration = isFast ? 800 : 4500;

  let lastIndex = 0;
  const startTime = performance.now();
  function tick(now) {
    if (!state.isSpinning) return;
    const matrix = new DOMMatrix(window.getComputedStyle(tracks[0]).transform);
    const idx = Math.floor((Math.abs(matrix.m41) + viewportCenter) / 170);
    if (idx !== lastIndex) { lastIndex = idx; playTickSound(); }
    if (now - startTime < duration) requestAnimationFrame(tick);
  }

  requestAnimationFrame(() => {
    tracks.forEach(track => {
      const offset = Math.floor(Math.random() * 70) - 35;
      const target = -(36 * 170 + 80 - viewportCenter + offset);
      track.style.transition = `transform ${duration}ms cubic-bezier(0.12, 0.85, 0.22, 1)`;
      track.style.transform = `translateX(${target}px)`;
    });
    requestAnimationFrame(tick);
  });

  setTimeout(() => {
    state.isSpinning = false;
    document.getElementById('spinBtn').disabled = false;
    playWinSound();

    const drops = wonItems.map(item => {
      const drop = createDropInstance(item);
      registerDropStats(drop);
      addLiveDrop(drop, 'Ви');
      return drop;
    });

    state.pendingWins = drops;
    saveGame();
    updateUI();
    openWinModal(drops);
  }, duration + 180);
}

// === 10. CASE BATTLES ===
function renderBattlesSetup() {
  const picker = document.getElementById('battleCasePicker');
  picker.innerHTML = '';
  CASES_DATA.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'picker-case-btn';
    btn.innerHTML = `
      ${renderCaseBoxSVG(c.bc1, c.bc2, c.emblem, c.boxStyle || 'case')}
      <div class="picker-case-btn__name">${c.name}</div>
      <div class="picker-case-btn__price">${formatMoney(c.price)}</div>
    `;
    btn.addEventListener('click', () => {
      if (state.isBattleRunning) return;
      if (state.battleCases.length >= 5) {
        showToast('⚠️ Максимум 5 кейсів на одну битву!');
        return;
      }
      state.battleCases.push(c);
      updateBattleQueueUI();
    });
    picker.appendChild(btn);
  });
  updateBattleQueueUI();
}

function updateBattleQueueUI() {
  const queueEl = document.getElementById('battleQueueList');
  const costEl = document.getElementById('battleEntryCost');
  const startBtn = document.getElementById('startBattleBtn');

  const totalCost = state.battleCases.reduce((s, c) => s + c.price, 0);
  costEl.textContent = formatMoney(totalCost);
  startBtn.disabled = state.battleCases.length === 0 || state.isBattleRunning;

  if (state.battleCases.length === 0) {
    queueEl.innerHTML = '<span class="muted-small">Натисніть на кейси нижче, щоб додати їх у битву</span>';
    return;
  }

  queueEl.innerHTML = '';
  state.battleCases.forEach((c, idx) => {
    const chip = document.createElement('div');
    chip.className = 'queue-chip';
    chip.innerHTML = `${c.name} (${formatMoney(c.price)}) ✕`;
    chip.addEventListener('click', () => {
      if (state.isBattleRunning) return;
      state.battleCases.splice(idx, 1);
      updateBattleQueueUI();
    });
    queueEl.appendChild(chip);
  });
}

document.getElementById('battleModesGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.mode-btn');
  if (!btn || state.isBattleRunning) return;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.battleMode = btn.dataset.mode;
});

function runCaseBattle() {
  if (state.isBattleRunning || state.battleCases.length === 0) return;
  const entryCost = state.battleCases.reduce((s, c) => s + c.price, 0);
  if (state.balance < entryCost) {
    showToast('❌ Недостатньо балансу для входу в битву!');
    return;
  }

  state.balance -= entryCost;
  state.isBattleRunning = true;
  document.getElementById('startBattleBtn').disabled = true;
  addXP(getCaseXPReward(entryCost));
  updateUI();

  const isUnderdog = state.battleMode === '1v1_underdog';
  const playerCount = state.battleMode === '2v2' ? 4 : (state.battleMode === '1v1v1' ? 3 : 2);
  const players = [];
  for (let p = 0; p < playerCount; p++) {
    let label = p === 0 ? 'Ви' : BOT_NAMES[p % BOT_NAMES.length];
    if (state.battleMode === '2v2') {
      label = p < 2 ? `[Команда A] ${p === 0 ? 'Ви' : 'Напарник_Бот'}` : `[Команда B] Бот_${p}`;
    }
    players.push({ name: label, isUser: p === 0, team: p < 2 ? 'A' : 'B', drops: [], total: 0 });
  }

  const arena = document.getElementById('battleArena');
  const colsContainer = document.getElementById('battleColumns');
  arena.classList.remove('hidden');

  colsContainer.innerHTML = players.map((pl, idx) => `
    <div class="battle-col" id="battleCol_${idx}">
      <div class="battle-col__player">
        <span>${pl.name}</span>
        <span class="battle-col__sum" id="battleSum_${idx}">0 pts</span>
      </div>
      <div class="battle-spin-window" id="battleSpin_${idx}">Готовий...</div>
      <div class="battle-drops-list" id="battleDrops_${idx}"></div>
    </div>
  `).join('');

  let round = 0;
  function playNextRound() {
    if (round >= state.battleCases.length) {
      finishBattle(players);
      return;
    }

    const currentCase = state.battleCases[round];
    document.getElementById('battleRoundTitle').textContent = `Раунд ${round + 1} / ${state.battleCases.length} (${currentCase.name})`;
    document.getElementById('battleStatusText').textContent = isUnderdog ? 'Режим Underdog (перемагає менший дроп)...' : 'Відкриття кейсів...';

    let flicks = 0;
    const flickTimer = setInterval(() => {
      flicks++;
      playTickSound();
      players.forEach((_, idx) => {
        const rndItem = currentCase.items[Math.floor(Math.random() * currentCase.items.length)];
        document.getElementById(`battleSpin_${idx}`).innerHTML = `
          ${renderSkinSVG(rndItem.type, rndItem.c1, rndItem.c2, rndItem.pattern, rndItem.weapon, rndItem.skin)}
          <div style="font-size:11px; margin-top:4px;">${getFullName(rndItem)}</div>
        `;
      });

      if (flicks >= 14) {
        clearInterval(flickTimer);
        players.forEach((pl, idx) => {
          const luck = isUnderdog
            ? (pl.isUser ? 0.78 : 1.2)
            : (pl.isUser || (state.battleMode === '2v2' && pl.team === 'A') ? 1.25 : 0.92);
          const won = createDropInstance(getEconomicWeightedItem(currentCase.items, currentCase.price, luck));
          pl.drops.push(won);
          pl.total += won.price;

          document.getElementById(`battleSpin_${idx}`).innerHTML = `
            ${renderSkinSVG(won.type, won.c1, won.c2, won.pattern, won.weapon, won.skin)}
            <strong style="font-size:12px; color:var(--green);">${formatMoney(won.price)}</strong>
          `;
          document.getElementById(`battleSum_${idx}`).textContent = formatMoney(pl.total);

          const dropRow = document.createElement('div');
          dropRow.className = `battle-mini-drop rarity-${won.rarity}`;
          dropRow.innerHTML = `<span>${getFullName(won)}</span><strong>${formatMoney(won.price)}</strong>`;
          document.getElementById(`battleDrops_${idx}`).appendChild(dropRow);
        });

        round++;
        setTimeout(playNextRound, 900);
      }
    }, 95);
  }

  playNextRound();
}

function finishBattle(players) {
  state.isBattleRunning = false;
  document.getElementById('startBattleBtn').disabled = false;

  const isUnderdog = state.battleMode === '1v1_underdog';
  const allDrops = players.flatMap(p => p.drops);
  let userWon = false;

  if (state.battleMode === '2v2') {
    const sumA = players[0].total + players[1].total;
    const sumB = players[2].total + players[3].total;
    userWon = sumA >= sumB;
    players.forEach((p, idx) => {
      const wonCol = (userWon && p.team === 'A') || (!userWon && p.team === 'B');
      document.getElementById(`battleCol_${idx}`).classList.add(wonCol ? 'winner' : 'loser');
    });
  } else if (isUnderdog) {
    userWon = players[0].total <= players[1].total;
    document.getElementById('battleCol_0').classList.add(userWon ? 'winner' : 'loser');
    document.getElementById('battleCol_1').classList.add(!userWon ? 'winner' : 'loser');
  } else {
    let bestIdx = 0;
    players.forEach((p, idx) => { if (p.total > players[bestIdx].total) bestIdx = idx; });
    userWon = bestIdx === 0;
    players.forEach((_, idx) => {
      document.getElementById(`battleCol_${idx}`).classList.add(idx === bestIdx ? 'winner' : 'loser');
    });
  }

  if (userWon) {
    playWinSound();
    state.stats.battlesWon += 1;
    recordQuestProgress('winBattle');
    addXP(15);
    const loot = state.battleMode === '2v2' ? players[0].drops.concat(players[2].drops) : allDrops;
    loot.forEach(item => {
      registerDropStats(item);
      state.inventory.unshift(item);
      addLiveDrop(item, 'Ви (Битва)');
    });
    document.getElementById('battleStatusText').textContent = '🏆 ПЕРЕМОГА! Ви забрали всі трофеї!';
    showToast(`⚔️ ПЕРЕМОГА В БИТВІ! Отримано ${loot.length} предметів!`);
  } else {
    playLoseSound();
    document.getElementById('battleStatusText').textContent = '💀 Поразка! Суперник виявився сильнішим.';
    showToast('💀 Ви програли битву кейсів.');
  }

  saveGame();
  updateUI();
}

document.getElementById('startBattleBtn').addEventListener('click', runCaseBattle);

// === 11. КОНТРАКТИ ОБМІНУ ===
const NEXT_RARITY = {
  blue: { key: 'purple', name: 'Заборонене (Фіолетове)' },
  purple: { key: 'pink', name: 'Засекречене (Рожеве)' },
  pink: { key: 'red', name: 'Таємне (Червоне)' }
};

function renderContractsView() {
  const slotsEl = document.getElementById('contractSlotsGrid');
  const invEl = document.getElementById('contractInventoryGrid');

  state.contractSlots = state.contractSlots.map(uid =>
    uid && state.inventory.some(i => i.uid === uid) ? uid : null
  );

  const selectedItems = state.contractSlots
    .map(uid => state.inventory.find(i => i.uid === uid))
    .filter(Boolean);

  const activeRarity = selectedItems.length > 0 ? selectedItems[0].rarity : null;

  slotsEl.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const uid = state.contractSlots[i];
    const item = uid ? state.inventory.find(x => x.uid === uid) : null;
    const slot = document.createElement('div');
    slot.className = `contract-slot ${item ? 'filled rarity-' + item.rarity : ''}`;
    if (item) {
      slot.innerHTML = `
        ${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}
        <div style="font-weight:700; margin-top:3px;">${item.skin}</div>
        <div style="color:var(--green);">${formatMoney(item.price)}</div>
      `;
      slot.addEventListener('click', () => {
        state.contractSlots[i] = null;
        renderContractsView();
      });
    } else {
      slot.innerHTML = `<span>Слот #${i + 1}</span>`;
    }
    slotsEl.appendChild(slot);
  }

  const inputSum = selectedItems.reduce((s, x) => s + x.price, 0);
  document.getElementById('contractCountVal').textContent = `${selectedItems.length} / 10`;
  document.getElementById('contractInputVal').textContent = formatMoney(inputSum);
  document.getElementById('contractOutputRarity').textContent = activeRarity ? NEXT_RARITY[activeRarity].name : '—';
  document.getElementById('signContractBtn').disabled = selectedItems.length < 10;

  const eligible = state.inventory.filter(item =>
    NEXT_RARITY[item.rarity] &&
    item.type !== 'sticker' &&
    item.type !== 'charm' &&
    (!activeRarity || item.rarity === activeRarity) &&
    !state.contractSlots.includes(item.uid)
  );

  invEl.innerHTML = '';
  if (eligible.length === 0) {
    invEl.innerHTML = '<p class="empty-msg">Немає підходящих предметів (потрібні Армійські, Заборонені або Засекречені скіни).</p>';
    return;
  }

  eligible.forEach(item => {
    const card = document.createElement('div');
    card.className = `up-item-card rarity-${item.rarity}`;
    card.innerHTML = `
      ${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}
      <div class="up-item-card__name">${getFullName(item)}</div>
      <div class="up-item-card__price">${formatMoney(item.price)}</div>
    `;
    card.addEventListener('click', () => {
      const freeSlot = state.contractSlots.findIndex(s => s === null);
      if (freeSlot === -1) {
        showToast('⚠️ Всі 10 слотів контракту вже заповнені!');
        return;
      }
      state.contractSlots[freeSlot] = item.uid;
      renderContractsView();
    });
    invEl.appendChild(card);
  });
}

document.getElementById('autoFillContractBtn').addEventListener('click', () => {
  const rarities = ['blue', 'purple', 'pink'];
  for (const r of rarities) {
    const matching = state.inventory.filter(i => i.rarity === r && i.type !== 'sticker' && i.type !== 'charm');
    if (matching.length >= 10) {
      state.contractSlots = matching.slice(0, 10).map(i => i.uid);
      renderContractsView();
      return;
    }
  }
  showToast('⚠️ У вас поки немає 10 скінів однієї рідкості в інвентарі.');
});

document.getElementById('clearContractBtn').addEventListener('click', () => {
  state.contractSlots = new Array(10).fill(null);
  renderContractsView();
});

document.getElementById('signContractBtn').addEventListener('click', () => {
  const uids = state.contractSlots.filter(Boolean);
  if (uids.length < 10) return;

  const firstItem = state.inventory.find(i => i.uid === uids[0]);
  if (!firstItem || !NEXT_RARITY[firstItem.rarity]) return;

  const nextRarityKey = NEXT_RARITY[firstItem.rarity].key;
  const pool = ALL_SKINS_POOL.filter(s => s.rarity === nextRarityKey && s.type !== 'sticker' && s.type !== 'charm');
  if (pool.length === 0) return;

  state.inventory = state.inventory.filter(i => !uids.includes(i.uid));
  state.contractSlots = new Array(10).fill(null);

  const rewardBase = pool[Math.floor(Math.random() * pool.length)];
  const rewardDrop = createDropInstance(rewardBase);
  state.inventory.unshift(rewardDrop);
  registerDropStats(rewardDrop);
  addXP(18);
  playWinSound();
  addLiveDrop(rewardDrop, 'Ви (Контракт)');

  saveGame();
  updateUI();
  openWinModal([rewardDrop]);
});

// === 12. БОНУСНЕ КОЛЕСО ФОРТУНИ ===
let isBonusSpinning = false;
const BONUS_PRIZES = [
  { label: '+1 500 pts', type: 'money', val: 15 },
  { label: '+25 XP', type: 'xp', val: 25 },
  { label: '+60 💎', type: 'crystals', val: 60 },
  { label: '+50 XP', type: 'xp', val: 50 },
  { label: '+12 000 pts', type: 'money', val: 120 },
  { label: '+100 💎', type: 'crystals', val: 100 },
  { label: '+90 XP', type: 'xp', val: 90 },
  { label: 'JACKPOT 30 000 pts', type: 'money', val: 300 }
];

const QUEST_DEFINITIONS = [
  { id: 'openCases', event: 'openCases', title: 'Відкрий 3 кейси', target: 3, reward: 35 },
  { id: 'winBattle', event: 'winBattle', title: 'Виграй битву кейсів', target: 1, reward: 50 },
  { id: 'upgradeWin', event: 'upgradeWin', title: 'Успішно покращ один скін', target: 1, reward: 40 },
  { id: 'plinko', event: 'plinko', title: 'Зіграй 3 раунди Плінко', target: 3, reward: 30 },
  { id: 'crash', event: 'crash', title: 'Запусти 2 раунди Краш', target: 2, reward: 30 },
  { id: 'roulette', event: 'roulette', title: 'Прокрути колесо фортуни', target: 1, reward: 25 }
];

function refreshQuestsIfNeeded() {
  if (state.quests.length === QUESTS_PER_CYCLE && state.questsRefreshAt > Date.now()) return false;

  const shuffled = [...QUEST_DEFINITIONS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const swapIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[i]];
  }
  state.quests = shuffled.slice(0, QUESTS_PER_CYCLE).map(quest => ({
    id: quest.id,
    progress: 0,
    claimed: false
  }));
  state.questsRefreshAt = Date.now() + QUEST_REFRESH_INTERVAL;
  saveGame();
  return true;
}

function renderQuestBoard() {
  refreshQuestsIfNeeded();
  const remaining = Math.max(0, state.questsRefreshAt - Date.now());
  const hours = String(Math.floor(remaining / 3600000)).padStart(2, '0');
  const minutes = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, '0');
  const seconds = String(Math.floor((remaining % 60000) / 1000)).padStart(2, '0');
  document.getElementById('questRefreshTimer').textContent = `${hours}:${minutes}:${seconds}`;

  const list = document.getElementById('questList');
  list.innerHTML = '';
  state.quests.forEach(quest => {
    const definition = QUEST_DEFINITIONS.find(item => item.id === quest.id);
    if (!definition) return;

    const progress = Math.min(definition.target, quest.progress);
    const complete = progress >= definition.target;
    const card = document.createElement('article');
    card.className = 'quest-card';

    const top = document.createElement('div');
    top.className = 'quest-card__top';
    const title = document.createElement('strong');
    title.className = 'quest-card__title';
    title.textContent = definition.title;
    const reward = document.createElement('span');
    reward.className = 'quest-card__reward';
    reward.textContent = `+${definition.reward} 💎`;
    top.append(title, reward);

    const progressLabel = document.createElement('div');
    progressLabel.className = 'quest-card__progress';
    progressLabel.innerHTML = `<span>Прогрес</span><span>${progress} / ${definition.target}</span>`;
    const progressBar = document.createElement('div');
    progressBar.className = 'quest-card__bar';
    const progressFill = document.createElement('div');
    progressFill.className = 'quest-card__fill';
    progressFill.style.width = `${(progress / definition.target) * 100}%`;
    progressBar.appendChild(progressFill);

    const claimButton = document.createElement('button');
    claimButton.className = `btn btn--sm quest-card__claim ${quest.claimed ? 'btn--secondary' : 'btn--green'}`;
    claimButton.disabled = quest.claimed || !complete;
    claimButton.textContent = quest.claimed ? '✅ Забрано' : complete ? `Забрати +${definition.reward} 💎` : 'У процесі';
    if (complete && !quest.claimed) claimButton.addEventListener('click', () => claimQuestReward(quest.id));

    card.append(top, progressLabel, progressBar, claimButton);
    list.appendChild(card);
  });
}

function recordQuestProgress(eventName, amount = 1) {
  refreshQuestsIfNeeded();
  let changed = false;
  state.quests.forEach(quest => {
    const definition = QUEST_DEFINITIONS.find(item => item.id === quest.id);
    if (!definition || definition.event !== eventName || quest.claimed) return;
    const nextProgress = Math.min(definition.target, quest.progress + amount);
    if (nextProgress !== quest.progress) {
      quest.progress = nextProgress;
      changed = true;
    }
  });

  if (changed) {
    saveGame();
    if (!document.getElementById('bonusView').classList.contains('hidden')) renderQuestBoard();
  }
}

function claimQuestReward(questId) {
  refreshQuestsIfNeeded();
  const quest = state.quests.find(item => item.id === questId);
  const definition = QUEST_DEFINITIONS.find(item => item.id === questId);
  if (!quest || !definition || quest.claimed || quest.progress < definition.target) return;

  quest.claimed = true;
  state.crystals += definition.reward;
  saveGame();
  updateUI();
  renderQuestBoard();
  showToast(`💎 Квест виконано: +${definition.reward} кристалів.`);
}

function isBonusAvailable() {
  return state.bonusCasesCounter >= 10 || Date.now() >= state.bonusNextFreeTime;
}

function renderBonusView() {
  refreshQuestsIfNeeded();
  renderQuestBoard();
  const casesProg = Math.min(10, state.bonusCasesCounter);
  document.getElementById('bonusCasesProgress').textContent = `${casesProg} / 10 кейсів`;
  document.getElementById('bonusProgressFill').style.width = `${(casesProg / 10) * 100}%`;

  const leftMs = Math.max(0, state.bonusNextFreeTime - Date.now());
  const mins = String(Math.floor(leftMs / 60000)).padStart(2, '0');
  const secs = String(Math.floor((leftMs % 60000) / 1000)).padStart(2, '0');
  document.getElementById('bonusTimerText').textContent = leftMs === 0
    ? '✅ Безкоштовний спін за таймером доступний!'
    : `Або безкоштовний спін через: ${mins}:${secs}`;

  document.getElementById('spinBonusBtn').disabled = !isBonusAvailable() || isBonusSpinning;
}

setInterval(() => {
  const questsRefreshed = refreshQuestsIfNeeded();
  if (!document.getElementById('bonusView').classList.contains('hidden')) renderBonusView();
  else if (questsRefreshed) renderQuestBoard();
}, 1000);

document.getElementById('spinBonusBtn').addEventListener('click', () => {
  if (!isBonusAvailable() || isBonusSpinning) return;
  isBonusSpinning = true;
  document.getElementById('spinBonusBtn').disabled = true;

  if (state.bonusCasesCounter >= 10) {
    state.bonusCasesCounter -= 10;
  } else {
    state.bonusNextFreeTime = Date.now() + 180000;
  }

  const prizeIdx = Math.floor(Math.random() * BONUS_PRIZES.length);
  const prize = BONUS_PRIZES[prizeIdx];
  const segmentAngle = prizeIdx * 45 + 22.5;
  const targetRot = 360 * 6 + (360 - segmentAngle);

  const wheel = document.getElementById('bonusWheel');
  wheel.style.transition = 'none';
  wheel.style.transform = 'rotate(0deg)';

  requestAnimationFrame(() => {
    wheel.style.transition = 'transform 3800ms cubic-bezier(0.12, 0.85, 0.22, 1)';
    wheel.style.transform = `rotate(${targetRot}deg)`;
  });

  setTimeout(() => {
    isBonusSpinning = false;
    playWinSound();
    if (prize.type === 'money') {
      state.balance += prize.val;
      showToast(`🎡 Виграш у колесі: +${formatMoney(prize.val)} на баланс!`);
    } else if (prize.type === 'crystals') {
      state.crystals += prize.val;
      showToast(`🎡 Виграш у колесі: +${prize.val} кристалів!`);
    } else {
      addXP(prize.val);
      showToast(`🎡 Виграш у колесі: +${prize.val} XP!`);
    }
    recordQuestProgress('roulette');
    saveGame();
    updateUI();
    renderBonusView();
  }, 3950);
});

// === 13. 3D-ОГЛЯД ТА НАКЛЕЮВАННЯ СТІКЕРІВ / БРЕЛОКІВ НА ЗБРОЮ ===
function renderInspectView() {
  const skin = state.inspectSkin;
  if (!skin) return;

  const invItem = state.inspectTargetUid ? state.inventory.find(i => i.uid === state.inspectTargetUid) : null;
  if (state.inspectTargetUid && !invItem) {
    state.inspectTargetUid = null;
  }

  const activeStickers = invItem
    ? [
        state.craftedStickers[0] || (invItem.attachedStickers && invItem.attachedStickers[0]) || null,
        state.craftedStickers[1] || (invItem.attachedStickers && invItem.attachedStickers[1]) || null,
        state.craftedStickers[2] || (invItem.attachedStickers && invItem.attachedStickers[2]) || null
      ]
    : state.craftedStickers;

  const activeCharm = invItem
    ? (state.craftedCharm || invItem.attachedCharm || null)
    : state.craftedCharm;

  let bonusPrice = 0;
  state.craftedStickers.forEach(s => { if (s) bonusPrice += s.price * 0.45; });
  if (state.craftedCharm) bonusPrice += state.craftedCharm.price * 0.7;

  document.getElementById('inspectRarityBadge').textContent = skin.rarityName;
  document.getElementById('inspectSkinTitle').textContent = (invItem && invItem.isStatTrak ? 'StatTrak™ ' : '') + getFullName(skin);
  document.getElementById('inspectOwnerLabel').textContent = invItem
    ? '🎒 Ваш предмет з інвентарю — наклейте стікери або брелок і натисніть «Зберегти крафт»!'
    : '🌐 Попередній перегляд (натискайте на наклейки/брелоки нижче для примірки на 3D-модель)';
  document.getElementById('inspectSkinPrice').textContent = formatMoney((invItem ? invItem.price : skin.price) + bonusPrice);

  build3DModelForSkin(skin, activeStickers, activeCharm);

  const isAcc = skin.type === 'sticker' || skin.type === 'charm';
  document.getElementById('inspectWeaponType').textContent = skin.weapon;
  document.getElementById('inspectWearVal').textContent = invItem ? invItem.wearFull : (isAcc ? 'Оригінал' : 'Прямо з заводу (FN)');
  document.getElementById('inspectFloatVal').textContent = invItem ? invItem.float : '0.0042';
  const skinTheme = getSkinTheme(skin.skin);
  document.getElementById('inspectPatternVal').textContent = (skinTheme ? skinTheme.key : skin.pattern).replace(/-/g, ' ').toUpperCase();

  const craftPanel = document.getElementById('craftPanel');
  const saveCraftBtn = document.getElementById('saveCraftBtn');
  if (isAcc || skin.type === 'gloves') {
    craftPanel.classList.add('hidden');
  } else {
    craftPanel.classList.remove('hidden');
    for (let i = 0; i < 3; i++) {
      const slotEl = document.getElementById(`stickerSlot${i}`);
      const st = activeStickers[i];
      const isSaved = invItem && invItem.attachedStickers && invItem.attachedStickers[i] && !state.craftedStickers[i];
      slotEl.textContent = st ? `🏷️ ${st.skin}${isSaved ? ' (ОК)' : ' ✕'}` : `+ Стікер ${i + 1}`;
      slotEl.classList.toggle('filled', !!st);
    }
    const charmEl = document.getElementById('charmSlot');
    const isSavedCharm = invItem && invItem.attachedCharm && !state.craftedCharm;
    charmEl.textContent = activeCharm ? `🧿 ${activeCharm.skin}${isSavedCharm ? ' (ОК)' : ' ✕'}` : '🧿 Без брелока';
    charmEl.classList.toggle('filled', !!activeCharm);

    const hasPendingDraft = state.craftedStickers.some(Boolean) || !!state.craftedCharm;
    saveCraftBtn.classList.toggle('hidden', !(invItem && hasPendingDraft));

    const bar = document.getElementById('craftInventoryBar');
    const userAcc = state.inventory.filter(i => i.type === 'sticker' || i.type === 'charm');
    const shopAcc = ALL_SKINS_POOL.filter(i => i.type === 'sticker' || i.type === 'charm').slice(0, 12);

    bar.innerHTML = '';

    userAcc.forEach(acc => {
      const chip = document.createElement('div');
      chip.className = 'craft-chip';
      chip.style.borderColor = 'var(--green)';
      chip.innerHTML = `${renderSkinSVG(acc.type, acc.c1, acc.c2, acc.pattern, acc.weapon, acc.skin)}<span>🎒 ${acc.skin}</span>`;
      chip.addEventListener('click', () => applyAccessoryToDraft(acc));
      bar.appendChild(chip);
    });

    shopAcc.forEach(acc => {
      const chip = document.createElement('div');
      chip.className = 'craft-chip';
      chip.innerHTML = `${renderSkinSVG(acc.type, acc.c1, acc.c2, acc.pattern, acc.weapon, acc.skin)}<span>${invItem ? '💳 ' + formatMoney(acc.price) : '+'} ${acc.skin}</span>`;
      chip.addEventListener('click', () => {
        if (invItem) {
          if (state.balance < acc.price) {
            showToast('❌ Недостатньо балансу для покупки цієї наклейки/брелока!');
            return;
          }
          state.balance -= acc.price;
          const boughtInstance = createDropInstance(acc);
          saveGame();
          updateUI();
          applyAccessoryToDraft(boughtInstance);
          showToast(`💳 Куплено ${acc.skin} за ${formatMoney(acc.price)} та додано в слот!`);
        } else {
          applyAccessoryToDraft(acc);
        }
      });
      bar.appendChild(chip);
    });
  }

  document.getElementById('inspectInvCount').textContent = state.inventory.length;
  const listEl = document.getElementById('inspectSkinsList');
  const query = state.inspectSearch.toLowerCase().trim();
  const sourceArray = state.inspectSourceTab === 'inv' ? state.inventory : ALL_SKINS_POOL;

  const filtered = sourceArray.filter(s => {
    const matchType = state.inspectFilterType === 'all' || s.type === state.inspectFilterType;
    const matchQuery = !query || getFullName(s).toLowerCase().includes(query);
    return matchType && matchQuery;
  });

  document.getElementById('inspectTotalCount').textContent = ALL_SKINS_POOL.length;
  listEl.innerHTML = '';
  filtered.forEach(item => {
    const card = document.createElement('div');
    const isActive = (item.uid && item.uid === state.inspectTargetUid) || (!item.uid && !state.inspectTargetUid && getFullName(item) === getFullName(skin));
    card.className = `inspect-item-card rarity-${item.rarity} ${isActive ? 'active' : ''}`;
    card.innerHTML = `
      ${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}
      <div class="inspect-item-card__name">${getFullName(item)}</div>
      <div class="inspect-item-card__price">${formatMoney(item.price)}</div>
    `;
    card.addEventListener('click', () => {
      state.inspectSkin = item;
      state.inspectTargetUid = item.uid || null;
      state.craftedStickers = [null, null, null];
      state.craftedCharm = null;
      renderInspectView();
    });
    listEl.appendChild(card);
  });
}

function applyAccessoryToDraft(acc) {
  const invItem = state.inspectTargetUid ? state.inventory.find(i => i.uid === state.inspectTargetUid) : null;
  if (acc.type === 'sticker') {
    let free = -1;
    for (let i = 0; i < 3; i++) {
      const alreadySaved = invItem && invItem.attachedStickers && invItem.attachedStickers[i];
      if (!alreadySaved && !state.craftedStickers[i]) {
        free = i;
        break;
      }
    }
    if (free === -1) {
      showToast('⚠️ Усі 3 слоти наклейок зайняті!');
      return;
    }
    state.craftedStickers[free] = acc;
  } else {
    state.craftedCharm = acc;
  }
  renderInspectView();
}

document.getElementById('saveCraftBtn').addEventListener('click', () => {
  const invItem = state.inventory.find(i => i.uid === state.inspectTargetUid);
  if (!invItem) return;

  let addedValue = 0;
  const usedUids = new Set();
  invItem.attachedStickers = invItem.attachedStickers || [];

  state.craftedStickers.forEach(st => {
    if (st) {
      if (st.uid) usedUids.add(st.uid);
      invItem.attachedStickers.push(st);
      addedValue += st.price * 0.55;
    }
  });

  if (state.craftedCharm) {
    if (state.craftedCharm.uid) usedUids.add(state.craftedCharm.uid);
    invItem.attachedCharm = state.craftedCharm;
    addedValue += state.craftedCharm.price * 0.75;
  }

  state.inventory = state.inventory.filter(i => !usedUids.has(i.uid));
  invItem.price = +(invItem.price + addedValue).toFixed(2);
  state.craftedStickers = [null, null, null];
  state.craftedCharm = null;

  addXP(12);
  playWinSound();
  showToast(`🎨 Крафт збережено на зброю! Нова вартість: ${formatMoney(invItem.price)}`);
  saveGame();
  updateUI();
});

[0, 1, 2].forEach(idx => {
  document.getElementById(`stickerSlot${idx}`).addEventListener('click', () => {
    if (state.craftedStickers[idx]) {
      state.craftedStickers[idx] = null;
      renderInspectView();
    }
  });
});
document.getElementById('charmSlot').addEventListener('click', () => {
  if (state.craftedCharm) {
    state.craftedCharm = null;
    renderInspectView();
  }
});

document.getElementById('inspectAutoBtn').addEventListener('click', () => {
  state.inspectAutoSpin = !state.inspectAutoSpin;
});
document.getElementById('inspectWireBtn').addEventListener('click', () => {
  state.inspectWireframe = !state.inspectWireframe;
  renderInspectView();
});
document.getElementById('inspectResetBtn').addEventListener('click', () => {
  if (weaponGroup3D) weaponGroup3D.rotation.set(0, 0, 0);
  if (threeCamera) {
    threeCamera.position.set(1.85, 0.75, 5.1);
    threeCamera.lookAt(0, 0, 0);
  }
});

document.querySelectorAll('.source-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.source-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    state.inspectSourceTab = tab.dataset.src;
    renderInspectView();
  });
});

document.getElementById('inspectSearchInput').addEventListener('input', (e) => {
  state.inspectSearch = e.target.value;
  renderInspectView();
});

document.getElementById('inspectTypeFilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.type-pill');
  if (!btn) return;
  document.querySelectorAll('.type-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.inspectFilterType = btn.dataset.wtype;
  renderInspectView();
});

// === 14. АПГРЕЙДЕР ===
const UPGRADE_PAYOUT_PERCENT = 100;

function normalizeUpgradeChance(chance) {
  return Math.round(Math.max(0.01, Math.min(80, chance)) * 100) / 100;
}

function getUpgradeSuccessAngle(chance) {
  return Number((chance * 3.6).toFixed(3));
}

function getUpgradeSuccessStartAngle(chance) {
  return (180 - getUpgradeSuccessAngle(chance) / 2 + 360) % 360;
}

function getUpgradeChanceFromTargetPrice(sourceItem, targetItem) {
  if (!sourceItem || !targetItem) return 0;
  return normalizeUpgradeChance((sourceItem.price / targetItem.price) * UPGRADE_PAYOUT_PERCENT);
}

function getUpgradeChance(sourceItem, targetItem) {
  if (!sourceItem || !targetItem) return 0;
  const chance = state.upgradeMode === 'chance'
    ? Number(state.upgradeChancePercent)
    : UPGRADE_PAYOUT_PERCENT / Number(state.upgradeMultiplier);
  return normalizeUpgradeChance(chance);
}

function getUpgradeTargetCandidates(sourceItem) {
  if (!sourceItem) return [];
  const minimumPrice = sourceItem.price * UPGRADE_PAYOUT_PERCENT / 80;
  return ALL_SKINS_POOL.filter(skin => skin.price >= minimumPrice);
}

function getClosestUpgradeTarget(sourceItem, desiredPrice) {
  return getUpgradeTargetCandidates(sourceItem)
    .reduce((closest, skin) => (
      !closest || Math.abs(skin.price - desiredPrice) < Math.abs(closest.price - desiredPrice)
        ? skin
        : closest
    ), null);
}

function getUpgradeTarget(sourceItem, multiplier) {
  if (!sourceItem) return null;
  return getClosestUpgradeTarget(sourceItem, sourceItem.price * multiplier);
}

function getUpgradeTargetByChance(sourceItem, chancePercent) {
  if (!sourceItem) return null;
  const desiredChance = normalizeUpgradeChance(Number(chancePercent) || 1);
  const desiredPrice = (sourceItem.price * UPGRADE_PAYOUT_PERCENT) / desiredChance;
  return getClosestUpgradeTarget(sourceItem, desiredPrice);
}

function getSelectedUpgradeItems() {
  const selectedUids = new Set(state.upgradeSourceUids);
  return state.inventory.filter(item => selectedUids.has(item.uid));
}

function getUpgradeSourceItem(items = getSelectedUpgradeItems()) {
  if (items.length === 0) return null;
  return { price: items.reduce((total, item) => total + item.price, 0) };
}

function getUpgradeTargetForMode(sourceItem) {
  return state.upgradeMode === 'chance'
    ? getUpgradeTargetByChance(sourceItem, state.upgradeChancePercent)
    : getUpgradeTarget(sourceItem, state.upgradeMultiplier);
}

function renderUpgradeView() {
  const invGrid = document.getElementById('upgradeUserInventoryGrid');
  const targetsGrid = document.getElementById('upgradeTargetsGrid');

  const inventoryUids = new Set(state.inventory.map(item => item.uid));
  const selectedUids = state.upgradeSourceUids.filter(uid => inventoryUids.has(uid));
  if (selectedUids.length !== state.upgradeSourceUids.length) {
    state.upgradeSourceUids = selectedUids;
    state.upgradeTarget = null;
  }

  const sourceItems = getSelectedUpgradeItems();
  const sourceItem = getUpgradeSourceItem(sourceItems);
  const targetItem = state.upgradeTarget;

  document.getElementById('upgradeSourceContent').innerHTML = sourceItem
    ? `<div class="upgrade-source-items">${sourceItems.map(item => `<div class="upgrade-source-item">${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}<span>${getFullName(item)}</span><strong>${formatMoney(item.price)}</strong></div>`).join('')}</div><div class="upgrade-source-summary"><span>Вибрано скінів: ${sourceItems.length} · ${sourceItems.length === 1 ? 'вартість предмета' : 'сумарна вартість'}</span><strong>${formatMoney(sourceItem.price)}</strong></div>${sourceItems.length > 1 ? '<span class="upgrade-source-warning">У разі спроби витрачаються всі вибрані предмети.</span>' : ''}`
    : '<span class="upgrade-slot__placeholder">Додайте один або кілька скінів зі свого інвентарю нижче</span>';

  document.getElementById('upgradeTargetContent').innerHTML = targetItem
    ? `<div class="upgrade-selected-card">${renderSkinSVG(targetItem.type, targetItem.c1, targetItem.c2, targetItem.pattern, targetItem.weapon, targetItem.skin)}<div class="upgrade-selected-card__name">${getFullName(targetItem)}</div><div class="upgrade-selected-card__price">${formatMoney(targetItem.price)}</div></div>`
    : '<span class="upgrade-slot__placeholder">Оберіть ціль праворуч нижче</span>';

  const chance = getUpgradeChance(sourceItem, targetItem);
  const successAngle = getUpgradeSuccessAngle(chance);
  const successStartAngle = getUpgradeSuccessStartAngle(chance);
  document.getElementById('upgradeChanceDisplay').textContent = chance.toFixed(2) + '%';
  document.getElementById('upgradeSector').style.background = `conic-gradient(from ${successStartAngle}deg, var(--green) 0deg ${successAngle}deg, #1a2234 ${successAngle}deg 360deg)`;
  document.getElementById('startUpgradeBtn').disabled = !(sourceItem && targetItem) || state.isUpgrading;
  document.querySelectorAll('#upgradeMultBtns .up-mult-btn').forEach(button => {
    button.classList.toggle('active', state.upgradeMode === 'multiplier' && Number(button.dataset.mult) === state.upgradeMultiplier);
  });
  document.querySelectorAll('#upgradeChanceBtns [data-chance]').forEach(button => {
    button.classList.toggle('active', state.upgradeMode === 'chance' && button.dataset.chance === state.upgradeChancePreset);
  });
  document.getElementById('upgradeCustomChanceBtn').classList.toggle('active', state.upgradeMode === 'chance' && state.upgradeChancePreset === 'custom');
  document.getElementById('upgradeChanceInput').value = String(state.upgradeChancePercent);

  invGrid.innerHTML = '';
  state.inventory.forEach(item => {
    const card = document.createElement('div');
    card.className = `up-item-card rarity-${item.rarity} ${state.upgradeSourceUids.includes(item.uid) ? 'selected' : ''}`;
    card.innerHTML = `${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}<div class="up-item-card__name">${getFullName(item)}</div><div class="up-item-card__price">${formatMoney(item.price)}</div>`;
    card.addEventListener('click', () => {
      if (state.isUpgrading) return;
      const selected = new Set(state.upgradeSourceUids);
      if (selected.has(item.uid)) selected.delete(item.uid);
      else selected.add(item.uid);
      state.upgradeSourceUids = [...selected];
      state.upgradeTarget = getUpgradeTargetForMode(getUpgradeSourceItem());
      renderUpgradeView();
    });
    invGrid.appendChild(card);
  });

  const targetHint = document.getElementById('upgradeTargetHint');
  targetHint.textContent = sourceItem
    ? `Найближчі до ${state.upgradeMode === 'chance' ? `${state.upgradeChancePercent}%` : `${state.upgradeMultiplier}x`} цілі показані першими.`
    : 'Оберіть ставку, щоб першими побачити найближчі цілі.';

  const targetCandidates = sourceItem
    ? getUpgradeTargetCandidates(sourceItem)
    : ALL_SKINS_POOL.filter(skin => skin.price >= 1);
  const desiredTargetPrice = sourceItem
    ? state.upgradeMode === 'chance'
      ? (sourceItem.price * UPGRADE_PAYOUT_PERCENT) / state.upgradeChancePercent
      : sourceItem.price * state.upgradeMultiplier
    : null;
  const sortedTargets = sourceItem
    ? targetCandidates.slice().sort((a, b) => (
      Math.abs(a.price - desiredTargetPrice) - Math.abs(b.price - desiredTargetPrice)
    ))
    : targetCandidates;

  targetsGrid.innerHTML = '';
  if (sortedTargets.length === 0) {
    targetsGrid.innerHTML = '<p class="upgrade-target-empty">Для цієї ставки немає доступних цілей. Спробуйте змінити ставку або множник.</p>';
  }
  sortedTargets.forEach((skin, index) => {
    const card = document.createElement('div');
    const isClosest = sourceItem && index === 0;
    card.className = `up-item-card rarity-${skin.rarity} ${targetItem && getFullName(targetItem) === getFullName(skin) ? 'selected' : ''} ${isClosest ? 'recommended' : ''}`;
    card.innerHTML = `${isClosest ? '<span class="upgrade-target-recommendation">Найближча ціль</span>' : ''}${renderSkinSVG(skin.type, skin.c1, skin.c2, skin.pattern, skin.weapon, skin.skin)}<div class="up-item-card__name">${getFullName(skin)}</div><div class="up-item-card__price">${formatMoney(skin.price)}</div>`;
    card.addEventListener('click', () => {
      if (!sourceItem || state.isUpgrading) return;
      state.upgradeTarget = skin;
      state.upgradeMode = 'chance';
      state.upgradeChancePercent = getUpgradeChanceFromTargetPrice(sourceItem, skin);
      state.upgradeChancePreset = 'custom';
      renderUpgradeView();
    });
    targetsGrid.appendChild(card);
  });
}

document.getElementById('startUpgradeBtn').addEventListener('click', () => {
  if (state.isUpgrading) return;
  const sourceItems = getSelectedUpgradeItems();
  const sourceItem = getUpgradeSourceItem(sourceItems);
  if (!sourceItem || !state.upgradeTarget) return;

  const sourceUids = new Set(sourceItems.map(item => item.uid));
  const target = state.upgradeTarget;
  const chance = getUpgradeChance(sourceItem, target);

  state.isUpgrading = true;
  document.getElementById('startUpgradeBtn').disabled = true;

  const limit = getUpgradeSuccessAngle(chance);
  const successStartAngle = getUpgradeSuccessStartAngle(chance);
  const stopAngle = Math.random() * 360;
  const successOffset = (stopAngle - successStartAngle + 360) % 360;
  const isWin = successOffset < limit;

  const needle = document.getElementById('upgradeNeedle');
  needle.style.transition = 'none';
  needle.style.transform = 'rotate(0deg)';
  requestAnimationFrame(() => {
    needle.style.transition = 'transform 3200ms cubic-bezier(0.12, 0.85, 0.22, 1)';
    needle.style.transform = `rotate(${360 * 5 + stopAngle}deg)`;
  });

  setTimeout(() => {
    state.isUpgrading = false;
    for (let index = state.inventory.length - 1; index >= 0; index--) {
      if (sourceUids.has(state.inventory[index].uid)) state.inventory.splice(index, 1);
    }
    state.upgradeSourceUids = [];

    if (isWin) {
      playWinSound();
      const drop = createDropInstance(target);
      registerDropStats(drop);
      state.stats.upgradesWon += 1;
      recordQuestProgress('upgradeWin');
      addXP(12);
      state.inventory.unshift(drop);
      addLiveDrop(drop, 'Ви (Апгрейд)');
      showToast(`🎉 УСПІШНИЙ АПГРЕЙД! Отримано ${getFullName(drop)}!`);
    } else {
      playLoseSound();
      const lossMessage = sourceItems.length === 1
        ? `${getFullName(sourceItems[0])} згорів.`
        : `${sourceItems.length} вибраних скінів на суму ${formatMoney(sourceItem.price)} згоріли.`;
      showToast(`💥 Невдача! ${lossMessage}`);
    }

    state.upgradeTarget = null;
    saveGame();
    updateUI();
  }, 3350);
});

document.getElementById('upgradeMultBtns').addEventListener('click', (e) => {
  const btn = e.target.closest('.up-mult-btn');
  if (!btn || state.isUpgrading) return;
  document.querySelectorAll('#upgradeMultBtns .up-mult-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.upgradeMode = 'multiplier';
  state.upgradeMultiplier = Number(btn.dataset.mult);
  const sourceItem = getUpgradeSourceItem();
  state.upgradeTarget = getUpgradeTargetForMode(sourceItem);
  renderUpgradeView();
});

document.getElementById('upgradeChanceBtns').addEventListener('click', (e) => {
  const button = e.target.closest('.up-mult-btn');
  if (!button || !button.dataset.chance || state.isUpgrading) return;
  state.upgradeMode = 'chance';
  state.upgradeChancePreset = button.dataset.chance;
  state.upgradeChancePercent = Number(state.upgradeChancePreset);
  state.upgradeTarget = getUpgradeTargetByChance(getUpgradeSourceItem(), state.upgradeChancePercent);
  renderUpgradeView();
});

function applyUpgradeChanceInput(value) {
  if (state.isUpgrading) return;
  if (String(value).trim() === '') {
    showToast('Введіть власний шанс від 1 до 80%.');
    document.getElementById('upgradeChanceInput').focus();
    return;
  }
  const parsedValue = Number(value);
  if (!Number.isFinite(parsedValue)) {
    showToast('Введіть коректний відсоток.');
    return;
  }
  state.upgradeMode = 'chance';
  state.upgradeChancePreset = 'custom';
  state.upgradeChancePercent = normalizeUpgradeChance(parsedValue);
  document.getElementById('upgradeChanceInput').value = String(state.upgradeChancePercent);
  const sourceItem = getUpgradeSourceItem();
  state.upgradeTarget = getUpgradeTargetByChance(sourceItem, state.upgradeChancePercent);
  renderUpgradeView();
}

const customChanceButton = document.getElementById('upgradeCustomChanceBtn');
const customChanceInput = document.getElementById('upgradeChanceInput');
customChanceButton.addEventListener('click', (e) => {
  if (e.target === customChanceInput) return;
  applyUpgradeChanceInput(customChanceInput.value);
});
customChanceButton.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  if (e.target === customChanceInput && e.key !== 'Enter') return;
  e.preventDefault();
  applyUpgradeChanceInput(customChanceInput.value);
});

// === 15. ВКЛАДКА «ІНВЕНТАР ТА ПРОФІЛЬ» + 35 РАНГІВ ===
function renderProfileAndInventoryView() {
  const { current, next } = getCurrentRankInfo(state.xp);

  const avatar = document.getElementById('profileAvatar');
  avatar.style.setProperty('--rank-color', current.color);
  avatar.style.borderColor = current.color;
  avatar.style.color = current.color;
  avatar.textContent = `LVL ${current.level}`;

  const badge = document.getElementById('profileRankBadge');
  badge.style.background = current.color + '26';
  badge.style.color = current.color;
  badge.style.border = `1px solid ${current.color}`;
  badge.textContent = `РАНГ ${current.level} / 35 • ${current.league} • ${current.name}`;
  document.getElementById('profileTotalXp').textContent = `${state.xp.toLocaleString()} XP загалом`;

  const xpProgress = document.querySelector('.profile-xp-progress');

  if (next) {
    const progress = ((state.xp - current.xpRequired) / (next.xpRequired - current.xpRequired)) * 100;
    document.getElementById('profileXpText').textContent = `${state.xp.toLocaleString()} / ${next.xpRequired.toLocaleString()} XP`;
    document.getElementById('profileNextRankText').textContent = `Наступний: ${next.name} • ще ${(next.xpRequired - state.xp).toLocaleString()} XP`;
    document.getElementById('profileXpFill').style.width = `${Math.max(0, Math.min(100, progress))}%`;
    document.getElementById('profileXpFill').style.background = current.color;
    document.getElementById('profileXpFill').style.color = current.color;
    xpProgress.setAttribute('aria-valuenow', `${Math.round(progress)}`);
  } else {
    document.getElementById('profileXpText').textContent = `${state.xp.toLocaleString()} XP (MAX)`;
    document.getElementById('profileNextRankText').textContent = 'Досягнуто найвищого 35 рангу!';
    document.getElementById('profileXpFill').style.width = '100%';
    document.getElementById('profileXpFill').style.background = current.color;
    document.getElementById('profileXpFill').style.color = current.color;
    xpProgress.setAttribute('aria-valuenow', '100');
  }

  document.getElementById('statCasesOpened').textContent = state.stats.casesOpened;
  document.getElementById('statBattlesWon').textContent = state.stats.battlesWon;
  document.getElementById('statUpgradesWon').textContent = state.stats.upgradesWon;
  document.getElementById('statBestDrop').textContent = formatMoney(state.stats.bestDrop);

  document.getElementById('rankJourneyText').textContent = `Ранг ${current.level} із 35`;
  const rankGroups = [];
  RANKS_35.forEach(rank => {
    let group = rankGroups.find(entry => entry.name === rank.league);
    if (!group) {
      group = { name: rank.league, color: rank.color, ranks: [] };
      rankGroups.push(group);
    }
    group.ranks.push(rank);
  });

  const leagueTrack = document.getElementById('rankLeagueTrack');
  leagueTrack.innerHTML = '';
  rankGroups.forEach(group => {
    const earned = group.ranks.filter(rank => rank.level <= current.level).length;
    const status = current.level > group.ranks[group.ranks.length - 1].level
      ? 'completed'
      : current.level >= group.ranks[0].level ? 'current' : 'locked';
    const card = document.createElement('div');
    card.className = `rank-league-card rank-league-card--${status}`;
    card.style.setProperty('--league-color', group.color);
    card.setAttribute('aria-label', `${group.name}: ${earned} з ${group.ranks.length} рангів`);

    const top = document.createElement('div');
    top.className = 'rank-league-card__top';
    const range = document.createElement('span');
    range.textContent = `${String(group.ranks[0].level).padStart(2, '0')}–${String(group.ranks[group.ranks.length - 1].level).padStart(2, '0')}`;
    const statusLabel = document.createElement('span');
    statusLabel.textContent = status === 'completed' ? '✓' : status === 'current' ? 'ЗАРАЗ' : '···';
    top.append(range, statusLabel);

    const name = document.createElement('strong');
    name.className = 'rank-league-card__name';
    name.textContent = group.name;

    const progressTrack = document.createElement('span');
    progressTrack.className = 'rank-league-card__bar';
    const progressFill = document.createElement('span');
    progressFill.style.width = `${(earned / group.ranks.length) * 100}%`;
    progressTrack.appendChild(progressFill);

    const count = document.createElement('span');
    count.className = 'rank-league-card__count';
    count.textContent = `${earned} / ${group.ranks.length} рангів`;

    card.append(top, name, progressTrack, count);
    leagueTrack.appendChild(card);
  });

  const ranksGrid = document.getElementById('allRanksGrid');
  ranksGrid.innerHTML = '';
  RANKS_35.forEach(r => {
    const isCur = r.level === current.level;
    const rankStatus = isCur ? 'current' : r.level < current.level ? 'completed' : 'locked';
    const card = document.createElement('div');
    card.className = `rank-tier-card rank-tier-card--${rankStatus}`;
    card.style.setProperty('--rank-color', r.color);
    if (isCur) card.setAttribute('aria-current', 'step');
    card.innerHTML = `
      <div class="rank-tier-card__top">
        <span>Ранг ${r.level}</span>
        <span>${r.league}</span>
      </div>
      <div class="rank-tier-card__name">${r.name}</div>
      <div class="rank-tier-card__status">${rankStatus === 'current' ? 'ПОТОЧНИЙ РАНГ' : rankStatus === 'completed' ? '✓ ДОСЯГНУТО' : `ЩЕ ${(r.xpRequired - state.xp).toLocaleString()} XP`}</div>
      <div class="rank-tier-card__xp">${r.xpRequired.toLocaleString()} XP</div>
    `;
    ranksGrid.appendChild(card);
  });

  const sortMode = document.getElementById('invSortSelect').value;
  const searchTerm = document.getElementById('invSearchInput').value.trim().toLocaleLowerCase('uk-UA');
  const rarityFilter = document.getElementById('invRarityFilter').value;
  const sorted = state.inventory.filter(item => {
    const matchesRarity = rarityFilter === 'all' || item.rarity === rarityFilter;
    const searchableText = [item.weapon, item.skin, item.rarityName, item.wear, item.wearShort, item.isStatTrak ? 'StatTrak' : '']
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase('uk-UA');
    return matchesRarity && (!searchTerm || searchableText.includes(searchTerm));
  });
  if (sortMode === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (sortMode === 'price-asc') sorted.sort((a, b) => a.price - b.price);

  const totalSum = state.inventory.reduce((s, i) => s + i.price, 0);
  document.getElementById('invFullCount').textContent = state.inventory.length;
  document.getElementById('invOverviewCount').textContent = state.inventory.length.toLocaleString();
  document.getElementById('invRareCount').textContent = state.inventory.filter(item => ['pink', 'red', 'gold'].includes(item.rarity)).length.toLocaleString();
  document.getElementById('inventoryTotalValue').textContent = formatMoney(totalSum);
  document.getElementById('invResultsCount').textContent = `Показано ${sorted.length} з ${state.inventory.length}`;

  const list = document.getElementById('inventoryList');
  if (sorted.length === 0) {
    if (state.inventory.length === 0) {
      list.innerHTML = '<div class="inventory-empty-state"><span>📦</span><strong>Колекція поки порожня</strong><p>Відкрий кейс або виграй битву, щоб отримати перший предмет.</p></div>';
    } else {
      list.innerHTML = '<div class="inventory-empty-state"><span>🔎</span><strong>Нічого не знайдено</strong><p>Зміни запит або фільтр рідкості.</p><button id="clearInventoryFiltersBtn" class="btn btn--secondary btn--sm">Очистити фільтри</button></div>';
      document.getElementById('clearInventoryFiltersBtn').addEventListener('click', () => {
        document.getElementById('invSearchInput').value = '';
        document.getElementById('invRarityFilter').value = 'all';
        renderProfileAndInventoryView();
      });
    }
    return;
  }

  list.innerHTML = '';
  sorted.forEach(item => {
    const stCount = (item.attachedStickers || []).length;
    const card = document.createElement('div');
    card.className = `inv-full-card rarity-${item.rarity}`;
    card.innerHTML = `
      <div class="skin-card__top">
        <span class="skin-badge-wear">${item.wearShort}</span>
        <span class="skin-badge-st">${item.isStatTrak ? 'StatTrak™' : item.rarityName}</span>
      </div>
      <div class="inv-full-card__art">
        ${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}
      </div>
      <div>
        <div class="skin-card__weapon">${item.weapon}</div>
        <div class="skin-card__name">${item.skin}</div>
        <div class="inv-full-card__badges">
          ${stCount > 0 ? `<span class="mini-tag">🏷️ Стікерів: ${stCount}</span>` : ''}
          ${item.attachedCharm ? `<span class="mini-tag">🧿 ${item.attachedCharm.skin}</span>` : ''}
        </div>
        <div class="skin-card__footer" style="margin-top:8px;">
          <span class="skin-card__price">${formatMoney(item.price)}</span>
          <span class="muted-small">${item.float !== '—' ? 'Float ' + item.float : ''}</span>
        </div>
        <div class="inv-full-card__btns">
          <button class="btn btn--sm btn--green" data-sell="${item.uid}">Продати</button>
          <button class="btn btn--sm btn--secondary" data-inspect="${item.uid}">🧊 3D / Крафт</button>
          <button class="btn btn--sm btn--ghost" data-steam="${item.uid}" title="Вивести в Steam">↗</button>
        </div>
      </div>
    `;
    list.appendChild(card);
  });

  list.querySelectorAll('[data-sell]').forEach(btn => {
    btn.addEventListener('click', () => {
      const uid = Number(btn.dataset.sell);
      const idx = state.inventory.findIndex(i => i.uid === uid);
      if (idx !== -1) {
        const [sold] = state.inventory.splice(idx, 1);
        state.balance += sold.price;
        saveGame();
        updateUI();
        showToast(`💰 Продано ${getFullName(sold)} за ${formatMoney(sold.price)}`);
      }
    });
  });

  list.querySelectorAll('[data-inspect]').forEach(btn => {
    btn.addEventListener('click', () => {
      const uid = Number(btn.dataset.inspect);
      const item = state.inventory.find(i => i.uid === uid);
      if (item) {
        state.inspectSkin = item;
        state.inspectTargetUid = item.uid;
        state.inspectSourceTab = 'inv';
        state.craftedStickers = [null, null, null];
        state.craftedCharm = null;
        switchTab('inspect');
      }
    });
  });

  list.querySelectorAll('[data-steam]').forEach(btn => {
    btn.addEventListener('click', () => {
      const uid = Number(btn.dataset.steam);
      const idx = state.inventory.findIndex(i => i.uid === uid);
      if (idx !== -1) {
        const [sent] = state.inventory.splice(idx, 1);
        saveGame();
        updateUI();
        showToast(`🚀 Трейд-офер на ${getFullName(sent)} відправлено в Steam!`);
      }
    });
  });
}

document.getElementById('invSortSelect').addEventListener('change', renderProfileAndInventoryView);
document.getElementById('invSearchInput').addEventListener('input', renderProfileAndInventoryView);
document.getElementById('invRarityFilter').addEventListener('change', renderProfileAndInventoryView);
document.getElementById('toggleRanksModalBtn').addEventListener('click', () => {
  const showcase = document.getElementById('ranksShowcase');
  showcase.classList.toggle('hidden');
  document.getElementById('toggleRanksModalBtn').setAttribute('aria-expanded', `${!showcase.classList.contains('hidden')}`);
});

document.getElementById('resetSaveBtn').addEventListener('click', () => {
  localStorage.removeItem(SAVE_KEY);
  location.reload();
});

// === 16. ЗАГАЛЬНЕ ОНОВЛЕННЯ UI ТА МОДАЛЬНІ ВІКНА ===
function updateUI() {
  document.getElementById('balanceDisplay').textContent = formatMoney(state.balance);
  document.getElementById('crystalBalance').textContent = state.crystals.toLocaleString();
  document.getElementById('inventoryCount').textContent = state.inventory.length;

  const { current } = getCurrentRankInfo(state.xp);
  const rankNameEl = document.getElementById('headerRankName');
  const rankDotEl = document.getElementById('headerRankDot');
  rankNameEl.textContent = `Ранг ${current.level} • ${current.name}`;
  rankNameEl.style.color = current.color;
  rankDotEl.style.background = current.color;

  if (!document.getElementById('profileView').classList.contains('hidden')) renderProfileAndInventoryView();
  if (!document.getElementById('upgradeView').classList.contains('hidden')) renderUpgradeView();
  if (!document.getElementById('contractsView').classList.contains('hidden')) renderContractsView();
  if (!document.getElementById('inspectView').classList.contains('hidden')) renderInspectView();
  if (!document.getElementById('battlePassView').classList.contains('hidden')) renderBattlePassView();
  if (!document.getElementById('walletView').classList.contains('hidden')) renderWalletView();
  else renderWalletGameControls();
  syncPlinkoPanel();
  if (!document.getElementById('crashView').classList.contains('hidden')) syncCrashPanel();
}

function addLiveDrop(item, username = null) {
  const track = document.getElementById('liveDropsTrack');
  const user = username || BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)];
  const el = document.createElement('div');
  el.className = `live-item rarity-${item.rarity}`;
  el.innerHTML = `
    <div class="live-item__svg">${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}</div>
    <div class="live-item__info">
      <div class="live-item__skin">${getFullName(item)}</div>
      <div class="live-item__user">${user}</div>
    </div>
  `;
  track.prepend(el);
  if (track.children.length > 15) track.lastElementChild.remove();
}

function startLiveFeedSimulation() {
  for (let i = 0; i < 8; i++) {
    const rc = CASES_DATA[Math.floor(Math.random() * CASES_DATA.length)];
    addLiveDrop(getCaseWeightedItem(rc));
  }
  setInterval(() => {
    const rc = CASES_DATA[Math.floor(Math.random() * CASES_DATA.length)];
    addLiveDrop(getCaseWeightedItem(rc));
  }, 4000);
}

function openWinModal(drops) {
  const modal = document.getElementById('winModal');
  const grid = document.getElementById('winItemsGrid');
  document.getElementById('winModalTitle').textContent = drops.length > 1 ? `Ви отримали ${drops.length} предметів!` : 'Ваш виграш!';

  grid.innerHTML = '';
  let sum = 0;
  drops.forEach(item => {
    sum += item.price;
    const card = document.createElement('div');
    card.className = `win-drop-card rarity-${item.rarity}`;
    card.innerHTML = `
      <div class="skin-art">${renderSkinSVG(item.type, item.c1, item.c2, item.pattern, item.weapon, item.skin)}</div>
      <div class="win-drop-card__name">${item.isStatTrak ? 'StatTrak™ ' : ''}${getFullName(item)}</div>
      <div class="win-drop-card__meta">${item.wearShort}</div>
      <div class="win-drop-card__price">${formatMoney(item.price)}</div>
    `;
    grid.appendChild(card);
  });

  document.getElementById('winTotalPrice').textContent = formatMoney(sum);
  document.getElementById('sellWinTotalBtn').textContent = formatMoney(sum);
  modal.classList.remove('hidden');
}

function closeWinModal() {
  document.getElementById('winModal').classList.add('hidden');
  state.pendingWins = [];
}

document.getElementById('multiplierGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.mult-btn');
  if (!btn || state.isSpinning) return;
  document.querySelectorAll('.mult-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.openCount = Number(btn.dataset.count);
  updateSpinButtonUI();
  if (state.activeCase) buildRouletteTracks(state.activeCase, state.openCount);
});

document.getElementById('soundToggle').addEventListener('click', (e) => {
  state.soundEnabled = !state.soundEnabled;
  e.target.textContent = state.soundEnabled ? '🔊' : '🔇';
});

document.getElementById('backToCatalogBtn').addEventListener('click', () => switchTab('cases'));
document.getElementById('logoBtn').addEventListener('click', () => switchTab('cases'));
document.getElementById('spinBtn').addEventListener('click', spinCases);

document.getElementById('keepAllWinBtn').addEventListener('click', () => {
  if (state.pendingWins.length === 0) return;
  state.inventory.unshift(...state.pendingWins);
  saveGame();
  updateUI();
  showToast(`🎒 Додано в інвентар: ${state.pendingWins.length} шт.`);
  closeWinModal();
});

document.getElementById('sellAllWinBtn').addEventListener('click', () => {
  if (state.pendingWins.length === 0) return;
  const sum = state.pendingWins.reduce((acc, item) => acc + item.price, 0);
  state.balance += sum;
  saveGame();
  updateUI();
  showToast(`💰 Продано все за ${formatMoney(sum)}`);
  closeWinModal();
});

document.getElementById('sellAllBtn').addEventListener('click', () => {
  if (state.inventory.length === 0) return;
  const total = state.inventory.reduce((sum, item) => sum + item.price, 0);
  state.balance += total;
  state.inventory = [];
  saveGame();
  updateUI();
  showToast(`💰 Весь інвентар продано за ${formatMoney(total)}`);
});

// === ЗАПУСК ПРОГРАМИ (див. кінець файлу) ===
// === 17. БАТЛ-ПАС «OPERATION DROP» ===
const PASS_TIERS_COUNT = 30;
const PASS_XP_PER_TIER = 200;
const PASS_PREMIUM_PRICE = 899;

const RARITY_LABELS = {
  blue: 'Армійський',
  purple: 'Заборонений',
  pink: 'Засекречений',
  red: 'Таємний',
  gold: 'Легендарний'
};

const PASS_REWARDS = [
  { free: { kind: 'money', amount: 25 }, premium: { kind: 'money', amount: 75 } },
  { free: { kind: 'xp', amount: 100 }, premium: { kind: 'case', caseId: 'starter-eco' } },
  { free: { kind: 'crystals', amount: 60 }, premium: { kind: 'skin', rarity: 'blue' } },
  { free: { kind: 'sticker' }, premium: { kind: 'money', amount: 150 } },
  { free: { kind: 'case', caseId: 'pistol-rush' }, premium: { kind: 'case', caseId: 'fracture' } },
  { free: { kind: 'money', amount: 80 }, premium: { kind: 'xp', amount: 400 } },
  { free: { kind: 'skin', rarity: 'blue' }, premium: { kind: 'money', amount: 250 } },
  { free: { kind: 'crystals', amount: 80 }, premium: { kind: 'case', caseId: 'kilowatt' } },
  { free: { kind: 'money', amount: 120 }, premium: { kind: 'skin', rarity: 'purple' } },
  { free: { kind: 'case', caseId: 'smg-rusher' }, premium: { kind: 'money', amount: 500 } },
  { free: { kind: 'money', amount: 150 }, premium: { kind: 'case', caseId: 'recoil-case' } },
  { free: { kind: 'xp', amount: 300 }, premium: { kind: 'skin', rarity: 'purple' } },
  { free: { kind: 'crystals', amount: 100 }, premium: { kind: 'money', amount: 600 } },
  { free: { kind: 'skin', rarity: 'purple' }, premium: { kind: 'case', caseId: 'dreams-nightmares' } },
  { free: { kind: 'money', amount: 250 }, premium: { kind: 'skin', rarity: 'pink' } },
  { free: { kind: 'case', caseId: 'dreams-nightmares' }, premium: { kind: 'money', amount: 900 } },
  { free: { kind: 'money', amount: 300 }, premium: { kind: 'xp', amount: 1200 } },
  { free: { kind: 'crystals', amount: 120 }, premium: { kind: 'case', caseId: 'revolution' } },
  { free: { kind: 'money', amount: 350 }, premium: { kind: 'skin', rarity: 'pink' } },
  { free: { kind: 'case', caseId: 'fracture' }, premium: { kind: 'case', caseId: 'printstream-box' } },
  { free: { kind: 'money', amount: 400 }, premium: { kind: 'money', amount: 1400 } },
  { free: { kind: 'skin', rarity: 'pink' }, premium: { kind: 'skin', rarity: 'red' } },
  { free: { kind: 'crystals', amount: 150 }, premium: { kind: 'case', caseId: 'neon-cyber-box' } },
  { free: { kind: 'money', amount: 500 }, premium: { kind: 'skin', rarity: 'red' } },
  { free: { kind: 'case', caseId: 'chroma-3' }, premium: { kind: 'money', amount: 2000 } },
  { free: { kind: 'money', amount: 600 }, premium: { kind: 'case', caseId: 'ak47-kings' } },
  { free: { kind: 'skin', rarity: 'pink' }, premium: { kind: 'skin', rarity: 'red' } },
  { free: { kind: 'crystals', amount: 200 }, premium: { kind: 'money', amount: 3000 } },
  { free: { kind: 'case', caseId: 'asiimov-lab' }, premium: { kind: 'case', caseId: 'awp-legends' } },
  { free: { kind: 'money', amount: 1500 }, premium: { kind: 'skin', rarity: 'gold' } }
];

function getPassTier(passXp) {
  return Math.min(PASS_TIERS_COUNT, Math.floor(Math.max(0, passXp) / PASS_XP_PER_TIER) + 1);
}

function passTierStartXp(tier) {
  return (tier - 1) * PASS_XP_PER_TIER;
}

function isPassTierUnlocked(tier) {
  return state.passXp >= passTierStartXp(tier);
}

function getPassRewardIcon(reward) {
  if (reward.kind === 'crystals') return '💎';
  if (reward.kind === 'money') return '💰';
  if (reward.kind === 'xp') return '⭐';
  if (reward.kind === 'case') return '📦';
  if (reward.kind === 'sticker') return '🏷️';
  return '🔫';
}

function describePassReward(reward) {
  if (reward.kind === 'crystals') return `+${reward.amount} кристалів`;
  if (reward.kind === 'money') return `+${formatMoney(reward.amount)}`;
  if (reward.kind === 'xp') return `+${reward.amount} XP`;
  if (reward.kind === 'sticker') return 'Випадкова наклейка';
  if (reward.kind === 'skin') return `Скін: ${RARITY_LABELS[reward.rarity] || 'рідкісний'}`;
  if (reward.kind === 'case') {
    const found = CASES_DATA.find(c => c.id === reward.caseId);
    return found ? found.name : 'Кейс';
  }
  return 'Нагорода';
}

function grantPassReward(reward) {
  if (reward.kind === 'crystals') {
    state.crystals += reward.amount;
    return describePassReward(reward);
  }
  if (reward.kind === 'money') {
    state.balance += reward.amount;
    return describePassReward(reward);
  }
  if (reward.kind === 'xp') {
    addXP(reward.amount);
    return describePassReward(reward);
  }

  let baseItem = null;
  if (reward.kind === 'case') {
    const caseObj = CASES_DATA.find(c => c.id === reward.caseId);
    if (caseObj) baseItem = getCaseWeightedItem(caseObj);
  } else if (reward.kind === 'skin') {
    const pool = ALL_SKINS_POOL.filter(s => s.rarity === reward.rarity && s.type !== 'sticker' && s.type !== 'charm');
    if (pool.length > 0) baseItem = pool[Math.floor(Math.random() * pool.length)];
  } else if (reward.kind === 'sticker') {
    const pool = ALL_SKINS_POOL.filter(s => s.type === 'sticker');
    if (pool.length > 0) baseItem = pool[Math.floor(Math.random() * pool.length)];
  }

  if (!baseItem) {
    state.balance += 100;
    return `+${formatMoney(100)} (компенсація)`;
  }

  const drop = createDropInstance(baseItem);
  state.inventory.unshift(drop);
  registerDropStats(drop);
  addLiveDrop(drop, 'Ви (Батл-пас)');
  return getFullName(drop);
}

function isPassRewardClaimed(tier, isPremium) {
  const list = isPremium ? state.passClaimedPremium : state.passClaimedFree;
  return list.includes(tier);
}

function claimPassReward(tier, isPremium) {
  if (!isPassTierUnlocked(tier)) {
    showToast('⚠️ Цей рівень батл-пасу ще заблокований.');
    return;
  }
  if (isPremium && !state.passPremium) {
    showToast('💎 Преміум-лінія не активована.');
    return;
  }
  if (isPassRewardClaimed(tier, isPremium)) return;

  const rewardSet = PASS_REWARDS[tier - 1];
  const reward = isPremium ? rewardSet.premium : rewardSet.free;
  const gainedText = grantPassReward(reward);

  if (isPremium) state.passClaimedPremium.push(tier);
  else state.passClaimedFree.push(tier);

  playWinSound();
  showToast(`🎫 Рівень ${tier}: отримано ${gainedText}`);
  saveGame();
  updateUI();
  renderBattlePassView();
}

function countReadyPassRewards() {
  let ready = 0;
  for (let tier = 1; tier <= PASS_TIERS_COUNT; tier++) {
    if (!isPassTierUnlocked(tier)) break;
    if (!isPassRewardClaimed(tier, false)) ready++;
    if (state.passPremium && !isPassRewardClaimed(tier, true)) ready++;
  }
  return ready;
}

function buildPassRewardRow(tier, reward, isPremium) {
  const row = document.createElement('div');
  row.className = `pass-reward${isPremium ? ' pass-reward--premium' : ''}`;

  const icon = document.createElement('div');
  icon.className = 'pass-reward__icon';
  icon.textContent = getPassRewardIcon(reward);

  const body = document.createElement('div');
  body.className = 'pass-reward__body';
  const label = document.createElement('div');
  label.className = 'pass-reward__label';
  label.textContent = isPremium ? 'Преміум' : 'Безкоштовно';
  const text = document.createElement('div');
  text.className = 'pass-reward__text';
  text.textContent = describePassReward(reward);
  body.append(label, text);

  const btn = document.createElement('button');
  btn.className = 'pass-claim-btn';

  const claimed = isPassRewardClaimed(tier, isPremium);
  const unlocked = isPassTierUnlocked(tier);
  const premiumBlocked = isPremium && !state.passPremium;

  if (claimed) {
    btn.classList.add('claimed');
    btn.textContent = 'Отримано';
    btn.disabled = true;
  } else if (premiumBlocked) {
    btn.classList.add('premium-locked');
    btn.textContent = 'Преміум';
    btn.addEventListener('click', () => showToast('💎 Купіть преміум-пас, щоб забрати цю нагороду.'));
  } else if (!unlocked) {
    btn.classList.add('locked');
    btn.textContent = 'Закрито';
    btn.disabled = true;
  } else {
    btn.classList.add('ready');
    btn.textContent = 'Забрати';
    btn.addEventListener('click', () => claimPassReward(tier, isPremium));
  }

  row.append(icon, body, btn);
  return row;
}

function buildPassTierCard(tier) {
  const card = document.createElement('div');
  const unlocked = isPassTierUnlocked(tier);
  const currentTier = getPassTier(state.passXp);
  const isCurrent = currentTier === tier;
  card.dataset.passTier = tier;
  card.className = `pass-tier${unlocked ? ' unlocked' : ' locked'}${tier < currentTier ? ' completed' : ''}${isCurrent ? ' current' : ''}`;

  const levelBox = document.createElement('div');
  levelBox.className = 'pass-tier__level';
  const num = document.createElement('div');
  num.className = 'pass-tier__level-num';
  num.textContent = tier;
  const xpNeed = document.createElement('div');
  xpNeed.className = 'pass-tier__level-xp';
  xpNeed.textContent = `${passTierStartXp(tier)} XP`;
  const status = document.createElement('div');
  status.className = 'pass-tier__status';
  status.textContent = isCurrent
    ? 'ПОТОЧНИЙ РІВЕНЬ'
    : unlocked ? 'ВІДКРИТО' : `ЩЕ ${passTierStartXp(tier) - state.passXp} XP`;
  levelBox.append(num, xpNeed, status);

  const rewards = PASS_REWARDS[tier - 1];
  card.append(
    levelBox,
    buildPassRewardRow(tier, rewards.free, false),
    buildPassRewardRow(tier, rewards.premium, true)
  );
  return card;
}

function updatePassTrackScrollState() {
  const track = document.getElementById('passTrackList');
  const previous = document.getElementById('passScrollPrevBtn');
  const next = document.getElementById('passScrollNextBtn');
  const status = document.getElementById('passScrollStatus');
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

  previous.disabled = track.scrollLeft <= 8;
  next.disabled = track.scrollLeft >= maxScroll - 8;

  const trackBounds = track.getBoundingClientRect();
  const visibleTiers = [...track.querySelectorAll('.pass-tier')].filter(card => {
    const bounds = card.getBoundingClientRect();
    return bounds.right > trackBounds.left + 1 && bounds.left < trackBounds.right - 1;
  });
  if (visibleTiers.length) {
    status.textContent = `Рівні ${visibleTiers[0].dataset.passTier}–${visibleTiers[visibleTiers.length - 1].dataset.passTier} з ${PASS_TIERS_COUNT}`;
  } else if (track.querySelector('.pass-tier')) {
    status.textContent = `30 рівнів нагород`;
  } else {
    status.textContent = 'Немає рівнів для показу';
  }
}

function renderBattlePassView() {
  const currentTier = getPassTier(state.passXp);

  document.getElementById('passCurrentTier').textContent = `${currentTier} / ${PASS_TIERS_COUNT}`;
  document.getElementById('passXpText').textContent = `${state.passXp.toLocaleString()} XP`;

  if (currentTier >= PASS_TIERS_COUNT) {
    document.getElementById('passProgressFill').style.width = '100%';
    document.getElementById('passXpNext').textContent = 'Максимальний рівень досягнуто';
  } else {
    const intoTier = state.passXp - passTierStartXp(currentTier);
    const percent = Math.max(0, Math.min(100, (intoTier / PASS_XP_PER_TIER) * 100));
    document.getElementById('passProgressFill').style.width = `${percent}%`;
    const left = passTierStartXp(currentTier + 1) - state.passXp;
    document.getElementById('passXpNext').textContent = `До рівня ${currentTier + 1}: ${left} XP`;
  }

  const statusEl = document.getElementById('passPremiumStatus');
  const buyBtn = document.getElementById('buyPassPremiumBtn');
  if (state.passPremium) {
    statusEl.classList.add('active');
    statusEl.textContent = '✅ Преміум активний — обидві лінії відкриті';
    buyBtn.textContent = '💎 Преміум уже придбано';
    buyBtn.disabled = true;
  } else {
    statusEl.classList.remove('active');
    statusEl.textContent = 'Преміум не активовано';
    buyBtn.textContent = `💎 Купити преміум — ${PASS_PREMIUM_PRICE} кристалів`;
    buyBtn.disabled = false;
  }

  document.getElementById('passClaimedCount').textContent =
    state.passClaimedFree.length + state.passClaimedPremium.length;
  document.getElementById('passReadyCount').textContent = countReadyPassRewards();

  const trackEl = document.getElementById('passTrackList');
  const previousScrollLeft = trackEl.scrollLeft;
  trackEl.innerHTML = '';

  const filter = state.passFilter;
  let rendered = 0;

  for (let tier = 1; tier <= PASS_TIERS_COUNT; tier++) {
    const unlocked = isPassTierUnlocked(tier);

    if (filter === 'locked' && unlocked) continue;
    if (filter === 'ready') {
      const freeReady = unlocked && !isPassRewardClaimed(tier, false);
      const premiumReady = state.passPremium && unlocked && !isPassRewardClaimed(tier, true);
      if (!freeReady && !premiumReady) continue;
    }

    trackEl.appendChild(buildPassTierCard(tier));
    rendered++;
  }

  if (rendered === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-msg';
    empty.textContent = 'За цим фільтром рівнів немає.';
    trackEl.appendChild(empty);
  }

  trackEl.scrollLeft = Math.min(previousScrollLeft, Math.max(0, trackEl.scrollWidth - trackEl.clientWidth));
  updatePassTrackScrollState();
  requestAnimationFrame(updatePassTrackScrollState);
}

document.getElementById('buyPassPremiumBtn').addEventListener('click', () => {
  if (state.passPremium) return;
  if (state.crystals < PASS_PREMIUM_PRICE) {
    showToast(`❌ Потрібно ще ${PASS_PREMIUM_PRICE - state.crystals} кристалів для преміум-пасу.`);
    return;
  }
  state.crystals -= PASS_PREMIUM_PRICE;
  state.passPremium = true;
  playWinSound();
  triggerRareDropFX();
  showToast('💎 Преміум-пас активовано! Друга лінія нагород відкрита.');
  saveGame();
  updateUI();
  renderBattlePassView();
});

document.getElementById('passTrackFilters').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-passfilter]');
  if (!btn) return;
  document.querySelectorAll('#passTrackFilters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.passFilter = btn.dataset.passfilter;
  renderBattlePassView();
});

document.getElementById('passScrollPrevBtn').addEventListener('click', () => {
  const track = document.getElementById('passTrackList');
  track.scrollBy({ left: -Math.max(260, track.clientWidth * 0.8), behavior: 'smooth' });
});
document.getElementById('passScrollNextBtn').addEventListener('click', () => {
  const track = document.getElementById('passTrackList');
  track.scrollBy({ left: Math.max(260, track.clientWidth * 0.8), behavior: 'smooth' });
});
document.getElementById('passTrackList').addEventListener('scroll', updatePassTrackScrollState, { passive: true });
window.addEventListener('resize', updatePassTrackScrollState);
// === 18. ГРА «ПЛІНКО» ===
const PLINKO_MULTS = {
  8: {
    low: [5.6, 2.1, 1.1, 1.0, 0.5, 1.0, 1.1, 2.1, 5.6],
    medium: [13, 3, 1.3, 0.7, 0.4, 0.7, 1.3, 3, 13],
    high: [29, 4, 1.5, 0.3, 0.2, 0.3, 1.5, 4, 29]
  },
  12: {
    low: [10, 3, 1.6, 1.4, 1.1, 1.0, 0.5, 1.0, 1.1, 1.4, 1.6, 3, 10],
    medium: [33, 11, 4, 2, 1.1, 0.6, 0.3, 0.6, 1.1, 2, 4, 11, 33],
    high: [170, 24, 8.1, 2, 0.7, 0.2, 0.2, 0.2, 0.7, 2, 8.1, 24, 170]
  },
  16: {
    low: [16, 9, 2, 1.4, 1.4, 1.2, 1.1, 1.0, 0.5, 1.0, 1.1, 1.2, 1.4, 1.4, 2, 9, 16],
    medium: [110, 41, 10, 5, 3, 1.5, 1, 0.5, 0.3, 0.5, 1, 1.5, 3, 5, 10, 41, 110],
    high: [1000, 130, 26, 9, 4, 2, 0.2, 0.2, 0.2, 0.2, 0.2, 2, 4, 9, 26, 130, 1000]
  }
};

const PLINKO_MAX_BALLS = 30;
const PLINKO_HISTORY_LIMIT = 18;

let plinkoCtx = null;
let plinkoRafId = null;
let plinkoBalls = [];
const plinkoBinFlash = {};
const plinkoViewport = { width: 720, height: 520 };

function formatMult(value) {
  return String(Number(value.toFixed(2)));
}

function plinkoMultiplierColor(mult) {
  if (mult >= 10) return '#facc15';
  if (mult >= 3) return '#f97316';
  if (mult >= 1.5) return '#38bdf8';
  if (mult >= 1) return '#10b981';
  return '#94a3b8';
}

function plinkoMultiplierChipClass(mult) {
  if (mult >= 10) return 'jackpot';
  if (mult >= 3) return 'high';
  if (mult >= 1) return 'mid';
  return 'low';
}

function plinkoGeometry() {
  const rows = state.plinkoRows;
  const width = plinkoViewport.width;
  const height = plinkoViewport.height;
  const spacing = width / (rows + 1);
  const topPad = 52;
  const binHeight = 44;
  const binTop = height - binHeight - 12;
  const rowGap = rows > 1 ? (binTop - topPad - 24) / (rows - 1) : 0;
  return {
    rows,
    width,
    height,
    spacing,
    topPad,
    binTop,
    binHeight,
    rowGap,
    centerX: width / 2,
    startY: 20
  };
}

function roundRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function plinkoResize() {
  const canvas = document.getElementById('plinkoCanvas');
  if (!canvas) return;
  const wrap = canvas.parentElement;
  const rows = state.plinkoRows;
  const cssWidth = Math.max(320, Math.floor(wrap.clientWidth));
  const cssHeight = 240 + rows * 26;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(cssWidth * dpr);
  canvas.height = Math.floor(cssHeight * dpr);
  canvas.style.height = `${cssHeight}px`;

  plinkoViewport.width = cssWidth;
  plinkoViewport.height = cssHeight;

  plinkoCtx = canvas.getContext('2d');
  plinkoCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createPlinkoBall(bet) {
  const geo = plinkoGeometry();
  const rows = geo.rows;
  let rights = 0;

  const points = [{ x: geo.centerX, y: geo.startY }];
  for (let step = 1; step <= rows; step++) {
    if (Math.random() < 0.5) rights++;
    points.push({
      x: geo.centerX + (rights - step / 2) * geo.spacing,
      y: geo.topPad + (step - 1) * geo.rowGap
    });
  }

  const binCenterX = geo.centerX + (rights - rows / 2) * geo.spacing;
  points.push({ x: binCenterX, y: geo.binTop + geo.binHeight * 0.45 });

  const segments = [];
  let time = 0;
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1];
    const to = points[i];
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const dur = Math.max(70, distance * 1.15);
    segments.push({ from, to, start: time, dur });
    time += dur;
  }

  const multipliers = PLINKO_MULTS[rows][state.plinkoRisk];
  return {
    segments,
    total: time,
    elapsed: 0,
    x: points[0].x,
    y: points[0].y,
    bin: rights,
    multiplier: multipliers[rights],
    bet,
    rows
  };
}

function updatePlinkoBalls(deltaMs) {
  for (let i = plinkoBalls.length - 1; i >= 0; i--) {
    const ball = plinkoBalls[i];
    ball.elapsed += deltaMs;

    if (ball.elapsed >= ball.total) {
      const lastPoint = ball.segments[ball.segments.length - 1].to;
      ball.x = lastPoint.x;
      ball.y = lastPoint.y;
      plinkoBalls.splice(i, 1);
      resolvePlinkoBall(ball);
      continue;
    }

    let segment = ball.segments[0];
    for (const candidate of ball.segments) {
      if (ball.elapsed >= candidate.start && ball.elapsed < candidate.start + candidate.dur) {
        segment = candidate;
        break;
      }
    }

    const progress = Math.min(1, Math.max(0, (ball.elapsed - segment.start) / segment.dur));
    const easedY = progress * progress;
    ball.x = segment.from.x + (segment.to.x - segment.from.x) * progress;
    ball.y = segment.from.y + (segment.to.y - segment.from.y) * easedY;
  }
}

function resolvePlinkoBall(ball) {
  const payout = +(ball.bet * ball.multiplier).toFixed(2);
  state.balance = +(state.balance + payout).toFixed(2);
  state.plinkoLastMult = ball.multiplier;
  plinkoBinFlash[ball.bin] = performance.now();

  state.plinkoHistory.unshift({ mult: ball.multiplier, bet: ball.bet });
  if (state.plinkoHistory.length > PLINKO_HISTORY_LIMIT) state.plinkoHistory.length = PLINKO_HISTORY_LIMIT;

  if (ball.multiplier >= 1) playWinSound();
  else playLoseSound();

  renderPlinkoHistory();
  saveGame();
  updateUI();

  if (payout >= ball.bet) {
    showToast(`🎯 Плінко: x${formatMult(ball.multiplier)} → +${formatMoney(payout)}`);
  } else {
    showToast(`🎯 Плінко: x${formatMult(ball.multiplier)} → -${formatMoney(ball.bet - payout)}`);
  }
}

function drawPlinko() {
  if (!plinkoCtx) return;
  const ctx = plinkoCtx;
  const geo = plinkoGeometry();
  const rows = geo.rows;
  const multipliers = PLINKO_MULTS[rows][state.plinkoRisk];
  const now = performance.now();

  ctx.clearRect(0, 0, geo.width, geo.height);

  const pegRadius = Math.max(2, Math.min(5, geo.spacing * 0.085));

  for (let r = 0; r < rows; r++) {
    const y = geo.topPad + r * geo.rowGap;
    const pegCount = r + 3;
    for (let j = 0; j < pegCount; j++) {
      const x = geo.centerX + (j - (r + 1) / 2) * geo.spacing;
      ctx.beginPath();
      ctx.arc(x, y, pegRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#42566f';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y - 0.6, pegRadius * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
      ctx.fill();
    }
  }

  const binWidth = geo.spacing * 0.88;
  const fontSize = Math.max(9, Math.min(14, geo.spacing * 0.3));

  for (let b = 0; b <= rows; b++) {
    const centerX = geo.centerX + (b - rows / 2) * geo.spacing;
    const mult = multipliers[b];
    const color = plinkoMultiplierColor(mult);
    const flashStart = plinkoBinFlash[b];
    const flash = flashStart ? Math.max(0, 1 - (now - flashStart) / 700) : 0;

    roundRectPath(ctx, centerX - binWidth / 2, geo.binTop, binWidth, geo.binHeight, 7);
    ctx.fillStyle = flash > 0 ? 'rgba(37, 52, 74, 0.98)' : 'rgba(14, 20, 31, 0.96)';
    ctx.fill();
    ctx.lineWidth = 1 + flash * 2.2;
    ctx.strokeStyle = flash > 0 ? `rgba(255, 255, 255, ${0.25 + flash * 0.55})` : 'rgba(45, 60, 84, 0.95)';
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.font = `700 ${fontSize}px 'Segoe UI', Roboto, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`x${formatMult(mult)}`, centerX, geo.binTop + geo.binHeight / 2);
  }

  for (const ball of plinkoBalls) {
    const gradient = ctx.createRadialGradient(ball.x - 2, ball.y - 3, 1, ball.x, ball.y, 9);
    gradient.addColorStop(0, '#fde68a');
    gradient.addColorStop(0.55, '#f59e0b');
    gradient.addColorStop(1, '#b45309');
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255, 237, 190, 0.8)';
    ctx.stroke();
  }
}

function startPlinkoLoop() {
  if (plinkoRafId !== null) return;
  let lastTime = performance.now();

  const frame = (now) => {
    const delta = Math.min(64, now - lastTime);
    lastTime = now;
    updatePlinkoBalls(delta);
    drawPlinko();
    const view = document.getElementById('plinkoView');
    if (view && !view.classList.contains('hidden')) {
      plinkoRafId = requestAnimationFrame(frame);
    } else {
      plinkoRafId = null;
    }
  };

  plinkoRafId = requestAnimationFrame(frame);
}

function renderPlinkoHistory() {
  const bar = document.getElementById('plinkoHistory');
  if (!bar) return;
  bar.innerHTML = '';

  if (state.plinkoHistory.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'plinko-history__empty';
    empty.textContent = 'Історія дропів порожня — киньте першу кульку';
    bar.appendChild(empty);
    return;
  }

  for (const entry of state.plinkoHistory) {
    const chip = document.createElement('span');
    chip.className = `plinko-history__chip ${plinkoMultiplierChipClass(entry.mult)}`;
    chip.textContent = `x${formatMult(entry.mult)}`;
    chip.title = `Ставка ${formatMoney(entry.bet)}`;
    bar.appendChild(chip);
  }
}

function syncPlinkoPanel() {
  const input = document.getElementById('plinkoBetInput');
  if (input && document.activeElement !== input) input.value = String(Math.round(state.plinkoBet * 100));

  document.querySelectorAll('#plinkoRiskGroup .mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.risk === state.plinkoRisk);
  });
  document.querySelectorAll('#plinkoRowsGroup .mode-btn').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.rows) === state.plinkoRows);
  });

  const multipliers = PLINKO_MULTS[state.plinkoRows][state.plinkoRisk];
  document.getElementById('plinkoMaxMult').textContent = `x${formatMult(Math.max(...multipliers))}`;
  document.getElementById('plinkoLastMult').textContent =
    state.plinkoLastMult === null ? '—' : `x${formatMult(state.plinkoLastMult)}`;
  document.getElementById('plinkoActiveBalls').textContent = String(plinkoBalls.length);
}

function initPlinkoView() {
  plinkoResize();
  syncPlinkoPanel();
  renderPlinkoHistory();
  drawPlinko();
  startPlinkoLoop();
}

function setPlinkoBet(value) {
  const rounded = Math.max(0.5, Math.round(value * 100) / 100);
  state.plinkoBet = rounded;
  syncPlinkoPanel();
}

function dropPlinkoBall() {
  const bet = Number(state.plinkoBet);
  if (!Number.isFinite(bet) || bet <= 0) {
    showToast('⚠️ Вкажіть коректну ставку.');
    return;
  }
  if (state.balance < bet) {
    showToast('❌ Недостатньо балансу для цієї ставки.');
    return;
  }
  if (plinkoBalls.length >= PLINKO_MAX_BALLS) {
    showToast('⚠️ Забагато кульок у польоті — зачекайте трохи.');
    return;
  }

  state.balance = +(state.balance - bet).toFixed(2);
  plinkoBalls.push(createPlinkoBall(bet));
  recordQuestProgress('plinko');
  playTickSound();
  addXP(Math.max(1, Math.round(bet / 5)));
  saveGame();
  updateUI();
  startPlinkoLoop();
}

document.getElementById('plinkoDropBtn').addEventListener('click', dropPlinkoBall);

document.getElementById('plinkoBetInput').addEventListener('input', (e) => {
  const parsed = Number(e.target.value);
  if (Number.isFinite(parsed) && parsed >= 50) {
    state.plinkoBet = Math.round(parsed) / 100;
  }
});

document.getElementById('plinkoBetInput').addEventListener('blur', () => {
  setPlinkoBet(Number(state.plinkoBet) || 0.5);
});

document.getElementById('plinkoHalfBtn').addEventListener('click', () => {
  setPlinkoBet(Math.max(0.5, state.plinkoBet / 2));
});

document.getElementById('plinkoDoubleBtn').addEventListener('click', () => {
  setPlinkoBet(state.plinkoBet * 2);
});

document.getElementById('plinkoQuickBets').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-bet]');
  if (!btn) return;
  setPlinkoBet(Number(btn.dataset.bet));
});

document.getElementById('plinkoRiskGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-risk]');
  if (!btn) return;
  state.plinkoRisk = btn.dataset.risk;
  syncPlinkoPanel();
  drawPlinko();
  saveGame();
});

document.getElementById('plinkoRowsGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-rows]');
  if (!btn) return;
  state.plinkoRows = Number(btn.dataset.rows);
  plinkoResize();
  syncPlinkoPanel();
  drawPlinko();
  saveGame();
});

window.addEventListener('resize', () => {
  if (!document.getElementById('plinkoView').classList.contains('hidden')) {
    plinkoResize();
    drawPlinko();
  }
});

// === 19. ГРА «КРАШ» ===
const CRASH_HOUSE_EDGE = 0.03;
const CRASH_HISTORY_LIMIT = 12;
const CRASH_GROWTH_RATE = Math.LN2 / 7600;
const crashCanvasSize = { width: 720, height: 340, scale: 1 };
let crashCanvasContext = null;
let crashTimerId = null;

function getCrashPoint() {
  const sample = Math.random();
  const rawPoint = (1 - CRASH_HOUSE_EDGE) / Math.max(0.000001, 1 - sample);
  return Math.min(100, Math.max(1, Math.floor(rawPoint * 100) / 100));
}

function getCrashMultiplier(round, now = Date.now()) {
  return Math.exp(Math.max(0, now - round.startedAt) * CRASH_GROWTH_RATE);
}

function formatCrashMultiplier(multiplier) {
  return `x${(Math.floor(multiplier * 100) / 100).toFixed(2)}`;
}

function resizeCrashCanvas() {
  const canvas = document.getElementById('crashCanvas');
  if (!canvas) return;

  const bounds = canvas.getBoundingClientRect();
  const width = Math.max(320, Math.floor(bounds.width));
  const height = Math.max(280, Math.floor(bounds.height));
  const scale = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(width * scale);
  canvas.height = Math.floor(height * scale);
  crashCanvasSize.width = width;
  crashCanvasSize.height = height;
  crashCanvasSize.scale = scale;
  crashCanvasContext = canvas.getContext('2d');
  crashCanvasContext.setTransform(scale, 0, 0, scale, 0, 0);
  drawCrashChart();
}

function drawCrashChart() {
  if (!crashCanvasContext) return;

  const ctx = crashCanvasContext;
  const width = crashCanvasSize.width;
  const height = crashCanvasSize.height;
  const round = state.crashRound;
  const isFinished = round && round.status === 'crashed';
  const elapsed = round ? Math.max(0, (isFinished ? round.endedAt : Date.now()) - round.startedAt) / 1000 : 0;
  const duration = round ? Math.max(0.12, elapsed) : 8;
  const maxTime = Math.max(8, duration * 1.15);
  const currentMultiplier = round
    ? (isFinished ? round.crashAt : getCrashMultiplier(round))
    : Math.exp(duration * CRASH_GROWTH_RATE * 1000);
  const maxMultiplier = Math.max(2.5, currentMultiplier * 1.15);
  const pad = { left: 52, right: 24, top: 24, bottom: 32 };
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const baseline = pad.top + plotHeight;

  ctx.clearRect(0, 0, width, height);
  ctx.font = '11px Segoe UI, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let i = 0; i <= 4; i++) {
    const y = pad.top + plotHeight * i / 4;
    const value = maxMultiplier - (maxMultiplier - 1) * i / 4;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillStyle = '#718096';
    ctx.fillText(`x${value.toFixed(1)}`, pad.left - 10, y);
  }

  for (let i = 0; i <= 4; i++) {
    const x = pad.left + plotWidth * i / 4;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, baseline);
    ctx.stroke();
  }

  const endTime = round ? elapsed : duration;
  const steps = 80;
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const time = endTime * i / steps;
    let multiplier = Math.exp(time * CRASH_GROWTH_RATE * 1000);
    if (isFinished) multiplier = Math.min(multiplier, round.crashAt);
    const x = pad.left + plotWidth * Math.min(1, time / maxTime);
    const y = baseline - plotHeight * Math.min(1, Math.max(0, (multiplier - 1) / (maxMultiplier - 1)));
    points.push({ x, y });
  }

  const isLoss = isFinished && !Number.isFinite(round.cashoutMultiplier);
  const lineColor = isLoss ? '#ef4444' : '#10b981';
  ctx.beginPath();
  ctx.moveTo(points[0].x, baseline);
  points.forEach(point => ctx.lineTo(point.x, point.y));
  ctx.lineTo(points[points.length - 1].x, baseline);
  ctx.closePath();
  const fill = ctx.createLinearGradient(0, pad.top, 0, baseline);
  fill.addColorStop(0, isLoss ? 'rgba(239, 68, 68, 0.28)' : 'rgba(16, 185, 129, 0.28)');
  fill.addColorStop(1, 'rgba(16, 185, 129, 0.01)');
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.shadowColor = lineColor;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  const lastPoint = points[points.length - 1];
  ctx.beginPath();
  ctx.arc(lastPoint.x, lastPoint.y, 5, 0, Math.PI * 2);
  ctx.fillStyle = lineColor;
  ctx.fill();
}

function renderCrashHistory() {
  const history = document.getElementById('crashHistory');
  history.innerHTML = '';
  if (state.crashHistory.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'crash-history__empty';
    empty.textContent = 'Тут з’являться результати раундів';
    history.appendChild(empty);
    return;
  }

  state.crashHistory.forEach(multiplier => {
    const chip = document.createElement('span');
    chip.className = `crash-history__chip ${multiplier < 2 ? 'low' : multiplier < 10 ? 'mid' : 'high'}`;
    chip.textContent = formatCrashMultiplier(multiplier);
    history.appendChild(chip);
  });
}

function syncCrashPanel() {
  const round = state.crashRound;
  const active = round && round.status !== 'crashed';
  const input = document.getElementById('crashBetInput');
  const action = document.getElementById('crashActionBtn');
  const multiplierDisplay = document.getElementById('crashMultiplierDisplay');
  const status = document.getElementById('crashRoundStatus');
  const potentialPayout = document.getElementById('crashPotentialPayout');
  const multiplier = round
    ? (round.status === 'crashed' ? round.crashAt : getCrashMultiplier(round))
    : 1;

  input.disabled = Boolean(active);
  document.querySelectorAll('[data-crash-bet]').forEach(button => {
    button.disabled = Boolean(active);
  });
  document.getElementById('crashBalanceLabel').textContent = formatMoney(state.balance);
  multiplierDisplay.textContent = formatCrashMultiplier(multiplier);
  multiplierDisplay.classList.toggle('crashed', Boolean(round && round.status === 'crashed' && !Number.isFinite(round.cashoutMultiplier)));
  multiplierDisplay.classList.toggle('cashed', Boolean(round && Number.isFinite(round.cashoutMultiplier)));

  if (!round || round.status === 'crashed') {
    action.disabled = false;
    action.textContent = round ? '🚀 Новий раунд' : '🚀 Почати раунд';
    if (!round) {
      status.textContent = 'Готові до старту';
      potentialPayout.textContent = '0 pts';
    } else if (Number.isFinite(round.cashoutMultiplier)) {
      status.textContent = `Виплата зафіксована • обвал на ${formatCrashMultiplier(round.crashAt)}`;
      potentialPayout.textContent = formatMoney(round.payout);
    } else {
      status.textContent = `Обвал на ${formatCrashMultiplier(round.crashAt)} • ставку втрачено`;
      potentialPayout.textContent = '0 pts';
    }
    return;
  }

  if (round.status === 'cashedOut') {
    action.disabled = true;
    action.textContent = `✅ Забрано ${formatMoney(round.payout)}`;
    status.textContent = `Виплату зафіксовано на ${formatCrashMultiplier(round.cashoutMultiplier)} • раунд триває`;
    potentialPayout.textContent = formatMoney(round.payout);
    return;
  }

  const displayedMultiplier = Math.floor(multiplier * 100) / 100;
  const currentPayout = +(round.bet * displayedMultiplier).toFixed(2);
  action.disabled = false;
  action.textContent = `💸 Забрати ${formatMoney(currentPayout)}`;
  status.textContent = `Забери до обвалу • ставка ${formatMoney(round.bet)}`;
  potentialPayout.textContent = formatMoney(currentPayout);
}

function renderCrashView() {
  const round = state.crashRound;
  if (!round || round.status === 'crashed') {
    document.getElementById('crashBetInput').value = String(Math.round(state.crashBet * 100));
  }
  syncCrashPanel();
  renderCrashHistory();
  resizeCrashCanvas();
}

function finishCrashRound() {
  const round = state.crashRound;
  if (!round || round.status === 'crashed') return;

  round.status = 'crashed';
  round.endedAt = Date.now();
  state.crashHistory.unshift(round.crashAt);
  state.crashHistory = state.crashHistory.slice(0, CRASH_HISTORY_LIMIT);
  if (crashTimerId !== null) {
    clearInterval(crashTimerId);
    crashTimerId = null;
  }

  saveGame();
  updateUI();
  renderCrashView();
  if (Number.isFinite(round.cashoutMultiplier)) {
    showToast(`🚀 Раунд завершився на ${formatCrashMultiplier(round.crashAt)}. Виплату збережено.`);
  } else {
    showToast(`💥 Обвал на ${formatCrashMultiplier(round.crashAt)}. Ставку втрачено.`);
  }
}

function tickCrashRound() {
  const round = state.crashRound;
  if (!round || (round.status !== 'running' && round.status !== 'cashedOut')) return;

  if (getCrashMultiplier(round) >= round.crashAt) {
    finishCrashRound();
    return;
  }

  syncCrashPanel();
  drawCrashChart();
}

function startCrashLoop() {
  if (crashTimerId !== null) return;
  tickCrashRound();
  if (state.crashRound && (state.crashRound.status === 'running' || state.crashRound.status === 'cashedOut')) {
    crashTimerId = window.setInterval(tickCrashRound, 50);
  }
}

function startCrashRound() {
  const betPoints = Number(document.getElementById('crashBetInput').value);
  if (!Number.isFinite(betPoints) || betPoints < 50) {
    showToast('⚠️ Мінімальна ставка — 50 pts.');
    return;
  }
  const bet = Math.round(betPoints) / 100;
  if (bet > state.balance) {
    showToast('❌ Недостатньо балансу для цієї ставки.');
    return;
  }

  state.crashBet = +bet.toFixed(2);
  state.balance = +(state.balance - state.crashBet).toFixed(2);
  state.crashRound = {
    bet: state.crashBet,
    startedAt: Date.now(),
    crashAt: getCrashPoint(),
    status: 'running',
    cashoutMultiplier: null,
    payout: 0
  };
  recordQuestProgress('crash');
  saveGame();
  updateUI();
  renderCrashView();
  playTickSound();
  startCrashLoop();
}

function cashOutCrashRound() {
  const round = state.crashRound;
  if (!round || round.status !== 'running') return;

  const rawMultiplier = getCrashMultiplier(round);
  if (rawMultiplier >= round.crashAt) {
    finishCrashRound();
    return;
  }

  const multiplier = Math.max(1, Math.floor(rawMultiplier * 100) / 100);
  round.status = 'cashedOut';
  round.cashoutMultiplier = multiplier;
  round.payout = +(round.bet * multiplier).toFixed(2);
  state.balance = +(state.balance + round.payout).toFixed(2);
  saveGame();
  updateUI();
  renderCrashView();
  playWinSound();
}

function setCrashBet(value) {
  const rounded = Math.round(Number(value) * 100) / 100;
  if (!Number.isFinite(rounded) || rounded < 0.5) {
    showToast('⚠️ Мінімальна ставка — 50 pts.');
    return;
  }
  state.crashBet = rounded;
  document.getElementById('crashBetInput').value = String(Math.round(rounded * 100));
  saveGame();
  syncCrashPanel();
}

function initCrashView() {
  renderCrashView();
  if (state.crashRound && state.crashRound.status !== 'crashed') startCrashLoop();
}

document.getElementById('crashActionBtn').addEventListener('click', () => {
  if (state.crashRound && state.crashRound.status === 'running') {
    cashOutCrashRound();
  } else if (!state.crashRound || state.crashRound.status === 'crashed') {
    startCrashRound();
  }
});

document.getElementById('crashBetInput').addEventListener('input', event => {
  const betPoints = Number(event.target.value);
  if (Number.isFinite(betPoints) && betPoints >= 50) {
    state.crashBet = Math.round(betPoints) / 100;
  }
});

document.getElementById('crashBetInput').addEventListener('blur', () => {
  setCrashBet(state.crashBet);
});

document.querySelector('.crash-bet-row').addEventListener('click', event => {
  const button = event.target.closest('[data-crash-bet]');
  if (!button) return;
  setCrashBet(button.dataset.crashBet === '½' ? state.crashBet / 2 : state.crashBet * 2);
});

document.getElementById('crashQuickBets').addEventListener('click', event => {
  const button = event.target.closest('[data-crash-bet]');
  if (button) setCrashBet(Number(button.dataset.crashBet));
});

window.addEventListener('resize', () => {
  if (!document.getElementById('crashView').classList.contains('hidden')) resizeCrashCanvas();
});

// === 19. ЗАПУСК ПРОГРАМИ ===
loadGame();
refreshQuestsIfNeeded();
renderCasesCatalog();
startLiveFeedSimulation();
renderPlinkoHistory();
syncPlinkoPanel();
renderCrashHistory();
updateUI();
if (state.crashRound && state.crashRound.status !== 'crashed') startCrashLoop();
