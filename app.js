/* ==========================================================================
   CHABIT INTERACTIVE STAGE CONTROLLER (ITERATION 11 — UNIFIED STUDIO MASTERWORK)
   - Dedicated Archival Lacquer Bezel & Live Folio Footer
   - 4 Genuinely Distinct Hand-Brushed Vermilion Song Marks on Frame 01
   - Chunky Native-Pixel Shelf Brackets & Candlelit Vertical Apothecary Tag
   - Tactile Paper-Stock Tabs & Optical Vertical Punctuation on Frame 03
   - Diegetic Firelit Pixel Bamboo Fan & Hearth-Base Ember Pips on Frame 04
   - Seamless Song 青绿山水 Branching Stream (ZERO Crossing Lines!) + Vertical Colophon
   - Pure Vertical Painting Signature (落款 + 钤印) on Frame 06
========================================================================== */
(function () {
  const AudioFX = window.ChabitAudio;
  const Scenes = window.ChabitScenes;

  const CN_DIGITS = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  function toCnCount(n) {
    return CN_DIGITS[n] || String(n);
  }
  function toCnSerial(str) {
    return str.split('').map((c) => CN_DIGITS[Number(c)] || c).join('');
  }

  const CHAPTER_TITLES = [
    '序 · 暮色茶亭',
    '卷壹 · 择茶调方',
    '卷贰 · 百宝茶匣',
    '卷叁 · 传香茶笺',
    '卷肆 · 围炉候汤',
    '卷伍 · 流觞茶脉长卷',
    '卷终 · 晨窗留名'
  ];

  // Helper: format vertical CJK punctuation with optical Song top-right offset
  function fmtVerticalPunct(str) {
    return str
      .replace(/，/g, '<span class="vp">，</span>')
      .replace(/。/g, '<span class="vp">。</span>');
  }

  function fmtVerticalMiddot(a, b) {
    return `${a}<i class="v-middot" aria-hidden="true"></i>${b}`;
  }

  // 4 VISIBLY UNMISTAKABLE, COMPLETELY DISTINCT HAND-BRUSHED SONG VERMILION MARKS (ZERO CLONED CIRCLES!)
  const CALLIG_MARKS = [
    // Col 0 (茶底): Bold thick-to-thin open Song brush circle (wide gap at 11 o'clock, heavy expressive lower-right sweep)
    `<svg class="callig-mark-svg" viewBox="0 0 106 100" aria-hidden="true">
      <path d="M 48,7 C 79,5 97,24 96,53 C 95,81 73,93 46,92 C 20,91 9,72 11,45 C 12,32 18,22 26,16"
        fill="none" stroke="#ae3925" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
      <path d="M 88,36 C 97,52 93,74 74,86"
        fill="none" stroke="#ae3925" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
    </svg>`,
    // Col 1 (风物): Energetic -10deg diagonally tilted elliptical double-sweep ink loop overlapping at 1 o'clock
    `<svg class="callig-mark-svg" viewBox="0 0 106 100" aria-hidden="true">
      <path d="M 74,10 C 44,5 12,26 11,55 C 10,80 34,94 64,89 C 89,84 99,58 93,31 C 89,16 76,8 56,9"
        fill="none" stroke="#ae3925" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>
      <path d="M 60,7 C 76,10 89,18 94,30"
        fill="none" stroke="#ae3925" stroke-width="1.5" stroke-linecap="round" opacity="0.58"/>
    </svg>`,
    // Col 2 (水温): Brisk asymmetric crescent-arc brush stroke (open wide on 3 o'clock side + hand-dotted 朱点!)
    `<svg class="callig-mark-svg" viewBox="0 0 106 100" aria-hidden="true">
      <path d="M 85,22 C 70,6 34,5 17,24 C 5,40 7,69 25,84 C 44,96 73,93 87,77"
        fill="none" stroke="#ae3925" stroke-width="2.8" stroke-linecap="round" opacity="0.92"/>
      <path d="M 15,36 C 8,51 11,70 24,82"
        fill="none" stroke="#ae3925" stroke-width="1.8" stroke-linecap="round" opacity="0.62"/>
      <ellipse cx="94" cy="50" rx="3.2" ry="4.4" transform="rotate(-14 94 50)" fill="#ae3925" opacity="0.88"/>
    </svg>`,
    // Col 3 (闷泡): Soft hand-brushed Song scholar's rounded-square seal loop (方圆朱圈)
    `<svg class="callig-mark-svg" viewBox="0 0 106 100" aria-hidden="true">
      <path d="M 22,12 C 44,9 76,9 89,15 C 97,28 96,68 90,84 C 76,92 34,93 17,86 C 9,72 10,32 16,17 C 20,12 29,11 40,10"
        fill="none" stroke="#ae3925" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
    </svg>`
  ];

  // Hand-brushed vermilion Song corner-brackets for Frame 05 active node (ZERO stretched CSS oval!)
  const STREAM_CALLIG_BRACKETS = `
    <svg class="st-bracket-svg" viewBox="0 0 42 128" preserveAspectRatio="none" aria-hidden="true">
      <path d="M 18,4 C 28,3 35,4 37,7 C 38,16 38,26 37,34"
        fill="none" stroke="#ae3925" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 24,124 C 14,125 7,124 5,121 C 4,112 4,102 5,94"
        fill="none" stroke="#ae3925" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `;

  const ALT_WOODBLOCK_SVGS = {
    dancong: `<svg viewBox="0 0 380 240" aria-hidden="true">
      <g fill="none" stroke="#241811" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 36,68 C 98,42 184,36 276,46 C 308,49 332,42 350,36" stroke-width="2.4"/>
        <path d="M 74,56 Q 60,40 46,44 Q 58,60 74,56 Z M 136,28 Q 152,14 168,20 Q 152,36 136,28 Z M 248,26 Q 266,12 282,19 Q 266,35 248,26 Z" fill="#6f8d6a" fill-opacity="0.48" stroke-width="1.5"/>
        <circle cx="114" cy="46" r="3.2" fill="#d49b42" stroke="none"/><circle cx="198" cy="43" r="3.2" fill="#d49b42" stroke="none"/><circle cx="286" cy="44" r="3" fill="#d49b42" stroke="none"/>
        <path d="M 92,162 C 74,154 62,138 56,122 L 66,118 C 72,130 82,140 96,144" fill="#b8653c" fill-opacity="0.52" stroke-width="2.2"/>
        <path d="M 196,132 C 224,126 232,164 204,174 C 198,176 192,175 188,172" stroke-width="3.2"/>
        <ellipse cx="146" cy="158" rx="56" ry="42" fill="#b8653c" fill-opacity="0.55" stroke-width="2.6"/>
        <ellipse cx="146" cy="118" rx="30" ry="9" fill="#c97549" fill-opacity="0.62" stroke-width="2.2"/>
        <circle cx="146" cy="107" r="6" fill="#b8653c" fill-opacity="0.7" stroke-width="2"/>
        <path d="M 246,162 C 246,192 262,202 280,202 C 298,202 314,192 314,162 Z" fill="#6f9c82" fill-opacity="0.55" stroke-width="2.4"/>
        <ellipse cx="280" cy="162" rx="34" ry="9" fill="#d6a049" fill-opacity="0.58" stroke-width="2"/>
        <rect x="330" y="182" width="18" height="18" fill="#ae3925" stroke="none" opacity="0.88"/>
      </g>
    </svg>`,
    puerh: `<svg viewBox="0 0 380 240" aria-hidden="true">
      <g fill="none" stroke="#241811" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="138" cy="126" r="74" fill="#d6c29a" fill-opacity="0.55" stroke-width="2.8"/>
        <circle cx="138" cy="126" r="34" stroke="#ae3925" stroke-width="2"/>
        <rect x="124" y="112" width="28" height="28" fill="#ae3925" stroke="none" opacity="0.85"/>
        <path d="M 218,146 L 314,146 L 296,198 L 236,198 Z" fill="#3a2b24" fill-opacity="0.72" stroke-width="2.6"/>
        <ellipse cx="266" cy="146" rx="48" ry="11" fill="#9e3d24" fill-opacity="0.65" stroke-width="2.2"/>
        <rect x="330" y="182" width="18" height="18" fill="#ae3925" stroke="none" opacity="0.88"/>
      </g>
    </svg>`,
    silverneedle: `<svg viewBox="0 0 380 240" aria-hidden="true">
      <g fill="none" stroke="#241811" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 152,70 L 228,70 L 214,174 L 166,174 Z" fill="#7da892" fill-opacity="0.45" stroke-width="2.6"/>
        <path d="M 176,174 L 204,174 L 210,198 L 170,198 Z" fill="#7da892" fill-opacity="0.6" stroke-width="2.2"/>
        <ellipse cx="190" cy="70" rx="38" ry="10" fill="#dfc476" fill-opacity="0.52" stroke-width="2.2"/>
        <path d="M 176,88 L 178,124 M 188,94 L 189,136 M 200,86 L 198,128" stroke="#5c7d58" stroke-width="2.2"/>
        <rect x="330" y="182" width="18" height="18" fill="#ae3925" stroke="none" opacity="0.88"/>
      </g>
    </svg>`
  };

  const TEA_BASES = [
    { id: 'matcha', name: '宇治抹茶', short: '抹茶', note: '鲜海苔', prose: '宇治抹茶四克', finish: '沫细如雪，鲜爽清甘', plateA: '黑乐茶碗', plateB: '竹茶筅图', wbImg: 'assets/wb-matcha-px-v11.png' },
    { id: 'dancong', name: '凤凰单丛', short: '单丛', note: '蜜兰韵', prose: '凤凰单丛六克', finish: '兰韵清扬，余甘绵长', plateA: '朱泥水平壶', plateB: '金桂青瓷盏', wbImg: 'assets/wb-dancong-v14.png' },
    { id: 'puerh', name: '陈年普洱', short: '老普', note: '枣木香', prose: '陈年熟普七克', finish: '汤色红浓，暖意透骨', plateA: '勐海古茶饼', plateB: '建窑兔毫盏', wbImg: 'assets/wb-puerh-v14.png' },
    { id: 'silverneedle', name: '白毫银针', short: '银针', note: '清毫香', prose: '福鼎银针五克', finish: '毫香清冽，回甘似露', plateA: '影青瓷盖碗', plateB: '茉莉银毫图', wbImg: 'assets/wb-silverneedle-v14.png' }
  ];

  const INFUSIONS = [
    { id: 'osmanthus', name: '桂花蜜', short: '桂花蜜', note: '秋金甜', prose: '秋日金桂蜜' },
    { id: 'orange', name: '炙烤橘皮', short: '炙橘皮', note: '暖柑辛', prose: '炭炙新会橘皮' },
    { id: 'plum', name: '烟熏青梅', short: '熏青梅', note: '乌梅酸', prose: '一粒烟熏青梅' },
    { id: 'jasmine', name: '冻干茉莉', short: '冻茉莉', note: '幽白花', prose: '三朵冻干茉莉' }
  ];

  const TEMP_TALLIES = [
    { val: 4, short: '冷萃', note: '四度', cn: '四度冷萃' },
    { val: 82, short: '清泡', note: '八十二度', cn: '八十二度清泡' },
    { val: 92, short: '闻香', note: '九十二度', cn: '九十二度闻香' },
    { val: 98, short: '滚水', note: '九十八度', cn: '九十八度高冲' }
  ];

  const TIME_TALLIES = [
    { val: 30, short: '三十息', note: '快出', cn: '三十息' },
    { val: 60, short: '六十息', note: '适中', cn: '六十息' },
    { val: 90, short: '九十息', note: '浓韵', cn: '九十息' },
    { val: 480, short: '整夜', note: '八小时', cn: '八小时慢萃' }
  ];

  // Exact bespoke vessel coordinates inside sd-apoth-v14.jpg (starts on the glowing osmanthus flask the calico cat reaches for!)
  const INVENTORY_RECIPES = [
    { id: 'inv-1', name: '暮雪桂花冷萃', vessel: '桂花琥珀瓶', author: '山野像素', tempCn: '四度慢萃', hx: 24.0, hy: 49.5, bookmarked: true, desc: '炭焙单丛佐金桂，四度慢萃八时，清冽如晚风。' },
    { id: 'inv-2', name: '海盐宇治冰筅', vessel: '青瓷彩釉罐', author: '茶筅小匠', tempCn: '手打冰筅', hx: 27.2, hy: 28.5, bookmarked: true, desc: '手打细腻抹茶沫覆于青柠汁，一抹海盐点亮清鲜回甘。' },
    { id: 'inv-3', name: '炙橘陈皮老普', vessel: '勐海古茶饼', author: '炭火阿伯', tempCn: '滚水高冲', hx: 51.2, hy: 36.8, bookmarked: true, desc: '十年勐海熟普配炭炙陈皮，沸水高冲，暖意漫过指尖。' },
    { id: 'inv-4', name: '白桃茉莉白茶', vessel: '青花缠枝罐', author: '露台猫', tempCn: '八十二度', hx: 47.0, hy: 68.5, bookmarked: false, desc: '福鼎白毫轻泡出清毫香，叠入白桃露与茉莉，甘而不腻。' },
    { id: 'inv-5', name: '烟梅单丛冰摇', vessel: '暖金桂花瓶', author: '夜肆茶师', tempCn: '急冷冰摇', hx: 32.0, hy: 51.0, bookmarked: false, desc: '鸭屎香急冷锁兰韵，摇入烟熏青梅，酸甜木香相映成趣。' },
    { id: 'inv-6', name: '琥珀岩茶功夫', vessel: '陈年三圆饼', author: '武夷行者', tempCn: '盖碗快出', hx: 59.0, hy: 55.5, bookmarked: false, desc: '环壁注水快出汤，前三泡兰花锐香扑面，第四泡岩韵渐显。' },
    { id: 'inv-7', name: '桂花米酒乌龙', vessel: '烛光蜜酿瓶', author: '星夜盏', tempCn: '冷泡米酿', hx: 43.2, hy: 67.5, bookmarked: false, desc: '冷泡乌龙调和孝感米酿，佐金桂冻，夜深小酌恰到微醺。' },
    { id: 'inv-8', name: '朝露竹叶清饮', vessel: '金绫茶方卷', author: '青瓷手记', tempCn: '八十二度', hx: 49.2, hy: 25.0, bookmarked: false, desc: '八十二度温和注水，翠绿嫩芽舒展如兰，豆香唤醒清晨。' }
  ];

  // Exact real painted floating teacup & pavilion coordinates inside Seedream 5.5 sd-shanshui-v14.jpg!
  const REMIX_NODES = [
    {
      id: 'v10', ver: '初方', pathA: '茶脉源头', pathB: '', label: '桂花乌龙冷萃',
      authorA: '山野像素', authorB: '二千八百余次延续',
      x: 9.8, y: 52.0,
      shifts: [{ type: 'base', tag: '原', text: '凤凰单丛佐桂花蜜，四度冷萃' }],
      note: '最初秋夜冷萃母方，已衍生冷萃、气泡与热拿铁诸支脉。'
    },
    {
      id: 'v11', ver: '一枝', pathA: '初方', pathB: '一枝', label: '青柠海盐冷萃',
      authorA: '海风泡茶', authorB: '六百余次延续',
      x: 36.8, y: 57.6,
      shifts: [
        { type: 'add', tag: '增', text: '香水青柠两片与玫瑰海盐' },
        { type: 'del', tag: '减', text: '桂花蜜减半' }
      ],
      note: '更宜盛夏午后，青柠皮精油衬得乌龙花香清亮通透。'
    },
    {
      id: 'v12', ver: '续枝', pathA: '一枝', pathB: '续枝', label: '桂花气泡特调',
      authorA: '像素汽水', authorB: '四百余次延续',
      x: 49.4, y: 65.2,
      shifts: [
        { type: 'add', tag: '增', text: '冰镇气泡水缓注' },
        { type: 'add', tag: '改', text: '冰杯分层留香' }
      ],
      note: '青柠冷萃之上注入细腻气泡，夜肆纳凉一饮沁心。'
    },
    {
      id: 'v20', ver: '二枝', pathA: '初方', pathB: '二枝', label: '炙桂燕麦拿铁',
      authorA: '炭炉冬日', authorB: '九百余次延续',
      x: 69.2, y: 42.5,
      shifts: [
        { type: 'del', tag: '去', text: '四度冷萃工艺' },
        { type: 'add', tag: '改', text: '九十二度浓萃加燕麦奶泡' }
      ],
      note: '冷萃母方化作冬夜暖饮，焙火茶韵与谷香相融。'
    },
    {
      id: 'v21', ver: '续枝', pathA: '二枝', pathB: '续枝', label: '桂花米酒微醺',
      authorA: '星夜盏', authorB: '五百余次延续',
      x: 81.2, y: 67.5,
      shifts: [
        { type: 'del', tag: '去', text: '温热燕麦奶' },
        { type: 'add', tag: '增', text: '孝感米酿配炙陈皮' }
      ],
      note: '保留温润茶骨，添入淡雅米酒甜香与柑橘尾韵。'
    }
  ];

  const appState = {
    baseId: 'matcha',
    infusionId: 'osmanthus',
    temp: 82,
    time: 60,
    selectedInvId: 'inv-1',
    selectedRemixId: 'v10',
    ticketTheme: 'parchment',
    brewTarget: { infName: '桂花蜜', baseName: '宇治抹茶', tempCn: '八十二度' }
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('pixel-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function getCraftSummary() {
    const base = TEA_BASES.find((b) => b.id === appState.baseId) || TEA_BASES[0];
    const inf = INFUSIONS.find((i) => i.id === appState.infusionId) || INFUSIONS[0];
    const tempMeta = TEMP_TALLIES.find((t) => t.val === appState.temp) || TEMP_TALLIES[1];
    const timeMeta = TIME_TALLIES.find((t) => t.val === appState.time) || TIME_TALLIES[1];

    const seed =
      (TEA_BASES.indexOf(base) + 1) * 119 +
      (INFUSIONS.indexOf(inf) + 1) * 57 +
      appState.temp * 3 +
      (appState.time % 100);
    const numStr = String(seed).padStart(4, '0');
    const cnSerial = `丙午年第${toCnSerial(numStr)}号`;
    const name = `${inf.name} · ${base.name}`;
    const prose = `${base.prose}，佐以${inf.prose}，${tempMeta.cn}闷泡${timeMeta.cn}，${base.finish}。`;
    const col1 = `${base.prose}入盏，佐以${inf.prose}。`;
    const col2 = `取山泉${tempMeta.cn}，静候闷泡${timeMeta.cn}。`;
    const col3 = `${base.finish}，余韵悠长。`;
    const comment = `〔茶评〕${base.note}骨 · ${inf.note}韵 · ${tempMeta.note} · ${timeMeta.short}`;

    return { base, inf, tempMeta, timeMeta, seed, numStr, cnSerial, name, prose, col1, col2, col3, comment };
  }

  function refreshTicketQR() {
    // Scannable QR codes live strictly inside the acquisition modal; Frame 03 uses archaic Song seal-script cipher!
  }

  // ========================================================================
  // STAGE 01: 100% VERTICAL 乌丝栏 MANUSCRIPT + 4 DISTINCT CALLIGRAPHIC MARKS
  // ========================================================================
  function initCraftStage() {
    const basesWrap = document.getElementById('craft-bases');
    const infWrap = document.getElementById('craft-infusions');
    const tempWrap = document.getElementById('temp-tallies');
    const timeWrap = document.getElementById('time-tallies');

    function renderControls() {
      basesWrap.innerHTML = TEA_BASES.map(
        (b) => `<button type="button" class="wcol-choice ${b.id === appState.baseId ? 'selected' : ''}" data-base="${b.id}" role="radio" aria-checked="${b.id === appState.baseId}">${CALLIG_MARKS[0]}<strong>${b.short}</strong><small>${b.note}</small></button>`
      ).join('');
      infWrap.innerHTML = INFUSIONS.map(
        (i) => `<button type="button" class="wcol-choice ${i.id === appState.infusionId ? 'selected' : ''}" data-inf="${i.id}" role="radio" aria-checked="${i.id === appState.infusionId}">${CALLIG_MARKS[1]}<strong>${i.short}</strong><small>${i.note}</small></button>`
      ).join('');
      tempWrap.innerHTML = TEMP_TALLIES.map(
        (t) => `<button type="button" class="wcol-choice ${t.val === appState.temp ? 'selected' : ''}" data-temp="${t.val}" role="radio" aria-checked="${t.val === appState.temp}">${CALLIG_MARKS[2]}<strong>${t.short}</strong><small>${t.note}</small></button>`
      ).join('');
      timeWrap.innerHTML = TIME_TALLIES.map(
        (t) => `<button type="button" class="wcol-choice ${t.val === appState.time ? 'selected' : ''}" data-time="${t.val}" role="radio" aria-checked="${t.val === appState.time}">${CALLIG_MARKS[3]}<strong>${t.short}</strong><small>${t.note}</small></button>`
      ).join('');

      basesWrap.querySelectorAll('.wcol-choice').forEach((btn) =>
        btn.addEventListener('click', () => {
          appState.baseId = btn.dataset.base;
          AudioFX.select();
          renderControls();
          syncCraftOutputs();
        })
      );
      infWrap.querySelectorAll('.wcol-choice').forEach((btn) =>
        btn.addEventListener('click', () => {
          appState.infusionId = btn.dataset.inf;
          AudioFX.select();
          renderControls();
          syncCraftOutputs();
        })
      );
      tempWrap.querySelectorAll('.wcol-choice').forEach((btn) =>
        btn.addEventListener('click', () => {
          appState.temp = Number(btn.dataset.temp);
          AudioFX.blip();
          renderControls();
          syncCraftOutputs();
        })
      );
      timeWrap.querySelectorAll('.wcol-choice').forEach((btn) =>
        btn.addEventListener('click', () => {
          appState.time = Number(btn.dataset.time);
          AudioFX.blip();
          renderControls();
          syncCraftOutputs();
        })
      );
    }

    document.getElementById('btn-save-craft').addEventListener('click', () => {
      const info = getCraftSummary();
      const customObj = {
        id: 'inv-custom',
        name: info.inf.short + info.base.short,
        vessel: '自拟方',
        author: '阁下',
        tempCn: info.tempMeta.note,
        hx: 37.8,
        hy: 62.6,
        bookmarked: true,
        desc: info.prose
      };
      const existing = INVENTORY_RECIPES.find((r) => r.id === 'inv-custom');
      if (existing) Object.assign(existing, customObj);
      else {
        INVENTORY_RECIPES.unshift(customObj);
        INVENTORY_RECIPES.pop();
      }
      appState.selectedInvId = 'inv-custom';
      renderInventory();
      AudioFX.collect();
      showToast('已落印收入百宝茶匣');
    });

    renderControls();
    syncCraftOutputs();
  }

  function syncCraftOutputs() {
    const info = getCraftSummary();
    document.getElementById('craft-code-v').textContent = info.cnSerial;
    document.getElementById('craft-name').innerHTML = fmtVerticalMiddot(info.inf.name, info.base.name);
    document.getElementById('craft-plate-note').innerHTML = fmtVerticalMiddot(info.base.plateA, info.base.plateB);
    document.getElementById('craft-formula-prose').textContent = info.prose;
    document.getElementById('craft-tasting-comment').textContent = info.comment;

    const wbImg = document.getElementById('craft-wb-img');
    if (wbImg && info.base.wbImg) {
      wbImg.src = info.base.wbImg;
    }

    // Sync Stage 03 Vertical 乌丝栏 Tea Slip with optical vertical punctuation
    document.getElementById('card-code').textContent = info.cnSerial;
    document.getElementById('card-title-inf').textContent = info.inf.name;
    document.getElementById('card-title-base').textContent = info.base.name;
    document.getElementById('card-vcol-1').innerHTML = fmtVerticalPunct(info.col1);
    document.getElementById('card-vcol-2').innerHTML = fmtVerticalPunct(info.col2);
    document.getElementById('card-vcol-3').innerHTML = fmtVerticalPunct(info.col3);
    refreshTicketQR();

    setBrewTarget(info.inf.name, info.base.name, info.tempMeta.note);
  }

  // ========================================================================
  // STAGE 02: DIEGETIC SILK TAG + COMPACT CANDLELIT HANGING APOTHECARY SCROLL
  // ========================================================================
  function renderInventory() {
    const hotspots = document.getElementById('shelf-hotspots');

    hotspots.innerHTML = INVENTORY_RECIPES.map(
      (item) => `
      <button type="button"
        class="px-shelf-spot ${item.id === appState.selectedInvId ? 'active' : ''}"
        style="left:${item.hx}%; top:${item.hy}%;"
        data-id="${item.id}" aria-label="选择木阁茶器：${item.name}">
        <img src="assets/px-silk-tag-v13.png" alt="" class="spot-silk-tag" aria-hidden="true" />
      </button>`
    ).join('');

    hotspots.querySelectorAll('.px-shelf-spot').forEach((btn) =>
      btn.addEventListener('click', () => {
        appState.selectedInvId = btn.dataset.id;
        AudioFX.blip();
        renderInventory();
      })
    );

    const idx = Math.max(0, INVENTORY_RECIPES.findIndex((r) => r.id === appState.selectedInvId));
    const sel = INVENTORY_RECIPES[idx] || INVENTORY_RECIPES[0];
    document.getElementById('insp-name').textContent = sel.name;
    document.getElementById('insp-meta').innerHTML = fmtVerticalMiddot(sel.vessel, sel.author);
    document.getElementById('insp-desc').innerHTML = fmtVerticalPunct(sel.desc);
    document.getElementById('btn-toggle-bookmark').textContent = sel.bookmarked ? '已系朱带' : '系带入匣';
    document.getElementById('inv-index-indicator').textContent = `${toCnCount(idx + 1)}之${toCnCount(INVENTORY_RECIPES.length)}`;
  }

  function initCollectStage() {
    document.getElementById('btn-inv-prev').addEventListener('click', () => {
      const idx = INVENTORY_RECIPES.findIndex((r) => r.id === appState.selectedInvId);
      const next = (idx - 1 + INVENTORY_RECIPES.length) % INVENTORY_RECIPES.length;
      appState.selectedInvId = INVENTORY_RECIPES[next].id;
      AudioFX.blip();
      renderInventory();
    });

    document.getElementById('btn-inv-next').addEventListener('click', () => {
      const idx = INVENTORY_RECIPES.findIndex((r) => r.id === appState.selectedInvId);
      const next = (idx + 1) % INVENTORY_RECIPES.length;
      appState.selectedInvId = INVENTORY_RECIPES[next].id;
      AudioFX.blip();
      renderInventory();
    });

    document.getElementById('btn-toggle-bookmark').addEventListener('click', () => {
      const sel = INVENTORY_RECIPES.find((r) => r.id === appState.selectedInvId);
      if (!sel) return;
      sel.bookmarked = !sel.bookmarked;
      if (sel.bookmarked) {
        AudioFX.collect();
        showToast(`已将「${sel.name}」系带入匣`);
      } else {
        AudioFX.blip();
        showToast('已移出茶匣');
      }
      renderInventory();
    });

    document.getElementById('btn-load-to-brew').addEventListener('click', () => {
      const sel = INVENTORY_RECIPES.find((r) => r.id === appState.selectedInvId);
      if (!sel) return;
      setBrewTarget(sel.vessel, sel.name, sel.tempCn);
      AudioFX.select();
      goToStage(4);
    });

    renderInventory();
  }

  // ========================================================================
  // STAGE 03: VERTICAL TEA SLIP + STACKED PAPER-STOCK UNDERLAY SHEETS (纸样)
  // ========================================================================
  function initShareStage() {
    const card = document.getElementById('tea-ticket-card');
    document.querySelectorAll('.paper-sheet-edge').forEach((btn) =>
      btn.addEventListener('click', () => {
        appState.ticketTheme = btn.dataset.theme;
        card.className = `vertical-wusilan-slip theme-${appState.ticketTheme}`;
        document.querySelectorAll('.paper-sheet-edge').forEach((b) => b.classList.toggle('active', b === btn));
        refreshTicketQR();
        AudioFX.select();
      })
    );

    document.getElementById('btn-copy-code').addEventListener('click', () => {
      const info = getCraftSummary();
      const text = `【茶方志】${info.name}（${info.cnSerial}）｜${info.prose}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      AudioFX.collect();
      showToast(`已拓印茶令 · ${info.cnSerial}`);
    });

    document.getElementById('btn-lantern-wish').addEventListener('click', () => {
      Scenes.state.share.lanternBoost = 1.0;
      AudioFX.lantern();
      showToast('已放飞茶灯寄远');
    });
  }

  // ========================================================================
  // STAGE 04: DIEGETIC PIXEL BAMBOO FAN ON STRAW MAT + HEARTH-BASE EMBER PIPS
  // ========================================================================
  const EMBER_SEG_COUNT = 12;
  let brewProgress = 0;
  let brewHolding = false;
  let brewFinished = false;
  let brewRaf = null;
  let lastPourSound = 0;

  function setBrewTarget(partA, partB, tempCn) {
    appState.brewTarget = { partA, partB, tempCn };
    document.getElementById('brew-target-name').innerHTML = fmtVerticalMiddot(partA, partB);
    document.getElementById('brew-target-temp').textContent = tempCn;
  }

  function updateBrewUI() {
    const pct = Math.min(100, Math.max(0, brewProgress));
    const litCount = Math.round((pct / 100) * EMBER_SEG_COUNT);
    const segs = document.querySelectorAll('#brew-pixel-segments .ember-seg');
    segs.forEach((el, idx) => {
      el.classList.toggle('lit', idx < litCount);
    });
    Scenes.state.brew.fillLevel = Math.min(1, pct / 90);
  }

  function resetBrew() {
    brewProgress = 0;
    brewHolding = false;
    brewFinished = false;
    Scenes.state.brew.pouring = false;
    Scenes.state.brew.fillLevel = 0;
    document.getElementById('btn-pour-hold').classList.remove('is-fanning');
    document.getElementById('brew-seal-stamp').classList.add('hidden');
    updateBrewUI();
  }

  function evaluateBrew() {
    if (brewFinished) return;
    brewFinished = true;
    brewHolding = false;
    Scenes.state.brew.pouring = false;
    document.getElementById('btn-pour-hold').classList.remove('is-fanning');

    const stamp = document.getElementById('brew-seal-stamp');
    const gradeEl = document.getElementById('brew-seal-grade');
    const pctEl = document.getElementById('brew-seal-pct');

    const dist = Math.abs(brewProgress - 78);
    const accuracy = Math.max(46, Math.round(100 - dist * 1.4));
    pctEl.textContent = `${accuracy}%`;
    stamp.classList.remove('hidden');

    if (brewProgress >= 70 && brewProgress <= 86) {
      gradeEl.textContent = '上上';
      Scenes.state.brew.celebrate = 1.0;
      AudioFX.perfect();
      showToast('上上之作 · 恰入鱼目佳境');
    } else if (brewProgress >= 54 && brewProgress <= 93) {
      gradeEl.textContent = '上品';
      Scenes.state.brew.celebrate = 0.6;
      AudioFX.collect();
    } else {
      gradeEl.textContent = '待候';
      AudioFX.fail();
    }
  }

  function initBrewStage() {
    const bar = document.getElementById('brew-pixel-segments');
    let html = '';
    for (let i = 0; i < EMBER_SEG_COUNT; i++) {
      // Sweet zone pips: indices 8, 9 (approx 67%..84%)
      const isSweet = i >= 8 && i <= 9;
      html += `<span class="ember-seg ${isSweet ? 'is-sweet' : ''}"></span>`;
    }
    bar.innerHTML = html;

    const holdBtn = document.getElementById('btn-pour-hold');
    const resetBtn = document.getElementById('btn-brew-reset');

    function startPour(e) {
      e.preventDefault();
      if (brewFinished) resetBrew();
      brewHolding = true;
      Scenes.state.brew.pouring = true;
      holdBtn.classList.add('is-fanning');
      let prev = performance.now();

      function tick(now) {
        if (!brewHolding) return;
        const dt = (now - prev) * 0.001;
        prev = now;
        brewProgress += dt * 44;
        if (now - lastPourSound > 115) {
          lastPourSound = now;
          AudioFX.pourTick(brewProgress / 100);
        }
        updateBrewUI();
        if (brewProgress >= 100) {
          brewProgress = 100;
          updateBrewUI();
          evaluateBrew();
          return;
        }
        brewRaf = requestAnimationFrame(tick);
      }
      cancelAnimationFrame(brewRaf);
      brewRaf = requestAnimationFrame(tick);
    }

    function stopPour() {
      if (!brewHolding) return;
      cancelAnimationFrame(brewRaf);
      evaluateBrew();
    }

    holdBtn.addEventListener('pointerdown', startPour);
    const fanHotspot = document.getElementById('btn-fan-hotspot');
    if (fanHotspot) fanHotspot.addEventListener('pointerdown', startPour);
    window.addEventListener('pointerup', stopPour);
    window.addEventListener('pointercancel', stopPour);
    resetBtn.addEventListener('click', () => {
      AudioFX.blip();
      resetBrew();
    });

    resetBrew();
  }

  // ========================================================================
  // STAGE 05: PAINTERLY SONG HANDSCROLL + CARTOGRAPHIC VERMILION SEAL-DOTS
  // ========================================================================
  function renderRemixConstellation() {
    const wrap = document.getElementById('constellation-nodes');
    wrap.innerHTML = REMIX_NODES.map(
      (n) => `
      <button type="button"
        class="stream-station ${n.id === appState.selectedRemixId ? 'active' : ''}"
        style="left:${n.x}%; top:${n.y}%;"
        data-node-id="${n.id}" role="treeitem" aria-selected="${n.id === appState.selectedRemixId}">
        <span class="st-inscription">
          <span class="st-ver">${n.ver}</span>
          <span class="st-title">${n.label}</span>
        </span>
        <span class="st-seal-pip" aria-hidden="true"></span>
      </button>`
    ).join('');

    wrap.querySelectorAll('.stream-station').forEach((btn) =>
      btn.addEventListener('click', () => {
        appState.selectedRemixId = btn.dataset.nodeId;
        AudioFX.select();
        renderRemixConstellation();
      })
    );

    const node = REMIX_NODES.find((n) => n.id === appState.selectedRemixId) || REMIX_NODES[0];
    document.getElementById('diff-lineage-path').innerHTML = node.pathB
      ? fmtVerticalMiddot(node.pathA, node.pathB)
      : node.pathA;
    document.getElementById('diff-title').textContent = node.label;
    document.getElementById('diff-author').innerHTML = fmtVerticalMiddot(node.authorA, node.authorB);
    document.getElementById('diff-note').innerHTML = fmtVerticalPunct(node.note);
    document.getElementById('diff-lines').innerHTML = node.shifts
      .map((s) => `<div class="zhupi-v-line zhupi-${s.type}"><em>〔${s.tag}〕</em>${fmtVerticalPunct(s.text)}</div>`)
      .join('');
  }

  function initRemixStage() {
    document.getElementById('btn-fork-my-tea').addEventListener('click', () => {
      const info = getCraftSummary();
      const shortName = (info.inf.short.slice(0, 2) + info.base.name.slice(0, 4)).slice(0, 6);
      REMIX_NODES[REMIX_NODES.length - 1] = {
        ...REMIX_NODES[REMIX_NODES.length - 1],
        id: 'v30-user',
        ver: '新枝',
        pathA: '二枝',
        pathB: '阁下新枝',
        label: shortName,
        authorA: '阁下自拟',
        authorB: '初生新枝',
        shifts: [
          { type: 'del', tag: '易', text: '原冷萃配比' },
          { type: 'add', tag: '用', text: `${info.base.name}佐${info.inf.name}` },
          { type: 'add', tag: '定', text: `${info.tempMeta.cn}，闷泡${info.timeMeta.short}` }
        ],
        note: '阁下以自拟茶方续写新枝，后续复刻者都将循脉相逢。'
      };
      appState.selectedRemixId = 'v30-user';
      AudioFX.perfect();
      renderRemixConstellation();
      showToast('已续写新枝入卷');
    });

    renderRemixConstellation();
  }

  // ========================================================================
  // FIXED-VIEWPORT STAGE CONTROLLER, ARCHIVAL BEZEL LEDGER & VERTICAL SIGNATURE
  // ========================================================================
  const TOTAL_STAGES = 7;
  let currentStageIdx = 0;
  let isTransitioning = false;
  let lastWheelTime = 0;

  function applyStageDOM(idx) {
    currentStageIdx = idx;
    document.querySelectorAll('.game-frame').forEach((f, i) => {
      const active = i === idx;
      f.classList.toggle('is-active', active);
      f.setAttribute('aria-hidden', String(!active));
      if (active) f.scrollTop = 0;
    });

    Scenes.setActiveStage(idx);
    if (window.ChabitWebGL) window.ChabitWebGL.setStage(idx);

    document.querySelectorAll('.ch-btn').forEach((btn) =>
      btn.classList.toggle('active', Number(btn.dataset.stage) === idx)
    );

    const footerTitle = document.getElementById('footer-chapter-title');
    if (footerTitle) footerTitle.textContent = CHAPTER_TITLES[idx] || CHAPTER_TITLES[0];

    const hash = `#stage-0${idx}`;
    if (window.location.hash !== hash && history.replaceState) {
      try {
        history.replaceState(null, '', hash);
      } catch (_) {}
    }
  }

  function goToStage(targetIdx, opts = {}) {
    const { instant = false, silent = false } = opts;
    const clamped = Math.max(0, Math.min(TOTAL_STAGES - 1, targetIdx));
    if (clamped === currentStageIdx && !instant) return;
    if (isTransitioning && !instant) return;

    if (instant) {
      applyStageDOM(clamped);
      return;
    }

    const dir = clamped > currentStageIdx ? 1 : -1;
    isTransitioning = true;
    if (!silent) AudioFX.sceneShift(dir > 0);

    Scenes.playPixelTransition(
      dir,
      () => applyStageDOM(clamped),
      () => {
        isTransitioning = false;
      }
    );
  }

  function initNavigationAndModal() {
    const sfxBtn = document.getElementById('btn-sound-toggle');
    sfxBtn.addEventListener('click', () => {
      const next = !AudioFX.isEnabled();
      AudioFX.setEnabled(next);
      sfxBtn.setAttribute('aria-pressed', String(next));
      document.getElementById('sfx-label').textContent = next ? '音' : '静';
      if (next) AudioFX.blip();
    });

    Scenes.drawPixelQR(document.getElementById('modal-qr-1'), 101, '#453022', '#efe1c4', '#ae3925');
    Scenes.drawPixelQR(document.getElementById('modal-qr-2'), 207, '#254f3d', '#efe1c4', '#ae3925');

    const modal = document.getElementById('download-modal');
    const openModal = () => {
      modal.classList.remove('hidden');
      AudioFX.select();
    };
    const closeModal = () => {
      modal.classList.add('hidden');
      AudioFX.blip();
    };

    document.getElementById('btn-open-download').addEventListener('click', openModal);
    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
    document.getElementById('btn-modal-confirm').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    // Stage 06: Pure Vertical Painting Signature (落款 + 钤印)
    const passForm = document.getElementById('pass-form');
    const passInput = document.getElementById('input-player-name');
    const passBox = document.getElementById('minted-pass');
    const passText = document.getElementById('minted-pass-text');

    passInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        passForm.requestSubmit();
      }
    });

    passForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = (passInput.textContent || '').trim().slice(0, 6) || '秋风煎茶';
      passInput.textContent = raw;
      const num = String(800 + ((raw.charCodeAt(0) * 13 + raw.length * 7) % 190)).padStart(4, '0');
      passText.textContent = `茶师第${toCnSerial(num)}号`;
      passBox.classList.remove('hidden');
      AudioFX.perfect();
      showToast(`已用印留名 · ${raw}`);
    });

    document.querySelectorAll('.js-goto-stage').forEach((el) =>
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const target = Number(el.dataset.targetStage);
        if (!Number.isNaN(target)) goToStage(target);
      })
    );

    window.addEventListener(
      'wheel',
      (e) => {
        if (!modal.classList.contains('hidden')) return;
        if (Math.abs(e.deltaY) < 16) return;
        e.preventDefault();
        const now = performance.now();
        if (isTransitioning || now - lastWheelTime < 500) return;
        lastWheelTime = now;
        if (e.deltaY > 0 && currentStageIdx < TOTAL_STAGES - 1) goToStage(currentStageIdx + 1);
        else if (e.deltaY < 0 && currentStageIdx > 0) goToStage(currentStageIdx - 1);
      },
      { passive: false }
    );

    let touchY = null;
    window.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 1) touchY = e.touches[0].clientY;
      },
      { passive: true }
    );
    window.addEventListener(
      'touchend',
      (e) => {
        if (touchY === null || !modal.classList.contains('hidden')) return;
        const dy = touchY - e.changedTouches[0].clientY;
        touchY = null;
        if (Math.abs(dy) < 52 || isTransitioning) return;
        if (dy > 0 && currentStageIdx < TOTAL_STAGES - 1) goToStage(currentStageIdx + 1);
        else if (dy < 0 && currentStageIdx > 0) goToStage(currentStageIdx - 1);
      },
      { passive: true }
    );

    window.addEventListener('keydown', (e) => {
      if (document.activeElement && (document.activeElement.isContentEditable || ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName))) return;
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
        return;
      }
      if (!modal.classList.contains('hidden')) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (currentStageIdx < TOTAL_STAGES - 1) goToStage(currentStageIdx + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (currentStageIdx > 0) goToStage(currentStageIdx - 1);
      } else if (/^[0-6]$/.test(e.key)) {
        goToStage(Number(e.key));
      }
    });

    function syncFromHash(instant) {
      const m = window.location.hash.match(/^#stage-0([0-6])$/);
      if (m) goToStage(Number(m[1]), { instant, silent: instant });
      else if (instant) applyStageDOM(0);
    }
    window.addEventListener('hashchange', () => syncFromHash(false));
    syncFromHash(true);
  }

  document.addEventListener('DOMContentLoaded', () => {
    Scenes.init();
    if (window.ChabitWebGL) window.ChabitWebGL.init();
    initCraftStage();
    initCollectStage();
    initShareStage();
    initBrewStage();
    initRemixStage();
    initNavigationAndModal();
  });
})();
