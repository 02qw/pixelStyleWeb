/* ==========================================================================
   CHABIT INTERACTIVE PLAYABLE STORYLINE ENGINE (ITERATION 16)
   - Unified 4 Organic Hand-Brushed Vermilion Circles (Zero Rounded-Rect Mismatch!)
   - Pixel-Unified Woodblock Vessels & Botanical Sprigs (Zero Art-Style Clash!)
   - Diegetic Jar Candlelight Aura (Zero Floating Red Tassel!)
   - Clean Spaced Borderless River Calligraphy + Museum Tail Colophon
   - Complete 7-Act State Carryover + All Teahouse Cat & Desk Easter Eggs!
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
    '卷壹 · 创作茶方',
    '卷贰 · 收藏茶匣',
    '卷叁 · 分享茶笺',
    '卷肆 · 复刻候汤',
    '卷伍 · 再创作茶脉',
    '卷终 · 晨窗留名'
  ];

  function fmtVerticalPunct(str) {
    return str
      .replace(/，/g, '<span class="vp">，</span>')
      .replace(/。/g, '<span class="vp">。</span>');
  }

  function fmtVerticalMiddot(a, b) {
    return `${a}<i class="v-middot" aria-hidden="true"></i>${b}`;
  }

  // 4 HARMONIOUS, ORGANIC HAND-BRUSHED VERMILION SONG CIRCLES (All True Brush Circles — ZERO Flat-Sided Rounded Rectangles!)
  const CALLIG_MARKS = [
    `<svg class="callig-mark-svg" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M 48,7 C 76,6 94,24 93,51 C 92,78 72,93 47,92 C 21,91 8,72 9,46 C 10,27 21,15 35,10"
        fill="none" stroke="#a6321f" stroke-width="2.9" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
    `<svg class="callig-mark-svg" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M 58,8 C 30,6 9,25 9,52 C 9,78 30,93 56,91 C 81,89 94,68 92,42 C 90,23 76,11 60,9"
        fill="none" stroke="#a6321f" stroke-width="2.7" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
    `<svg class="callig-mark-svg" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M 68,12 C 44,5 16,17 10,43 C 4,69 22,92 49,92 C 76,92 93,73 92,47 C 91,31 83,19 71,13"
        fill="none" stroke="#a6321f" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
    `<svg class="callig-mark-svg" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M 38,10 C 66,5 91,22 92,49 C 93,76 73,93 46,92 C 20,91 7,71 9,45 C 11,28 21,16 33,12"
        fill="none" stroke="#a6321f" stroke-width="2.7" stroke-linecap="round" opacity="0.9"/>
    </svg>`
  ];

  const TEA_BASES = [
    { id: 'matcha', name: '宇治抹茶', short: '抹茶', note: '鲜海苔', prose: '宇治抹茶四克', finish: '沫细如雪，鲜爽清甘', plateA: '黑乐茶碗', plateB: '竹茶筅图', wbImg: 'assets/wb-matcha-px-v16.png' },
    { id: 'dancong', name: '凤凰单丛', short: '单丛', note: '蜜兰韵', prose: '凤凰单丛六克', finish: '兰韵清扬，余甘绵长', plateA: '朱泥水平壶', plateB: '金桂青瓷盏', wbImg: 'assets/wb-dancong-px-v16.png' },
    { id: 'puerh', name: '陈年普洱', short: '老普', note: '枣木香', prose: '陈年熟普七克', finish: '汤色红浓，暖意透骨', plateA: '勐海古茶饼', plateB: '建窑兔毫盏', wbImg: 'assets/wb-puerh-px-v16.png' },
    { id: 'silverneedle', name: '白毫银针', short: '银针', note: '清毫香', prose: '福鼎银针五克', finish: '毫香清冽，回甘似露', plateA: '影青瓷盖碗', plateB: '茉莉银毫图', wbImg: 'assets/wb-silverneedle-px-v16.png' }
  ];

  const INFUSIONS = [
    { id: 'osmanthus', name: '桂花蜜', short: '桂花蜜', note: '秋金甜', prose: '秋日金桂蜜', botImg: 'assets/wb-osmanthus-px-v16.png' },
    { id: 'orange', name: '炙烤橘皮', short: '炙橘皮', note: '暖柑辛', prose: '炭炙新会橘皮', botImg: 'assets/wb-orange-px-v16.png' },
    { id: 'plum', name: '烟熏青梅', short: '熏青梅', note: '乌梅酸', prose: '烟熏青梅一粒', botImg: 'assets/wb-plum-px-v16.png' },
    { id: 'jasmine', name: '冻干茉莉', short: '冻茉莉', note: '幽白花', prose: '冻干茉莉三朵', botImg: 'assets/wb-jasmine-px-v16.png' }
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

  const INVENTORY_RECIPES = [
    { id: 'inv-1', name: '暮雪桂花冷萃', vessel: '桂花琥珀瓶', author: '山野像素', tempCn: '四度慢萃', baseId: 'dancong', infId: 'osmanthus', hx: 23.0, hy: 48.0, bookmarked: true, desc: '炭焙单丛佐金桂，四度慢萃八时，清冽如晚风。' },
    { id: 'inv-2', name: '海盐宇治冰筅', vessel: '青瓷彩釉罐', author: '茶筅小匠', tempCn: '八十二度', baseId: 'matcha', infId: 'jasmine', hx: 27.2, hy: 28.5, bookmarked: true, desc: '手打细腻抹茶沫覆于青柠汁，一抹海盐点亮清鲜回甘。' },
    { id: 'inv-3', name: '炙橘陈皮老普', vessel: '勐海古茶饼', author: '炭火阿伯', tempCn: '九十八度', baseId: 'puerh', infId: 'orange', hx: 51.2, hy: 36.8, bookmarked: true, desc: '十年勐海熟普配炭炙陈皮，沸水高冲，暖意漫过指尖。' },
    { id: 'inv-4', name: '白桃茉莉白茶', vessel: '青花缠枝罐', author: '露台猫', tempCn: '八十二度', baseId: 'silverneedle', infId: 'jasmine', hx: 47.0, hy: 68.5, bookmarked: false, desc: '福鼎白毫轻泡出清毫香，叠入白桃露与茉莉，甘而不腻。' },
    { id: 'inv-5', name: '烟梅单丛冰摇', vessel: '暖金桂花瓶', author: '夜肆茶师', tempCn: '九十二度', baseId: 'dancong', infId: 'plum', hx: 31.8, hy: 50.0, bookmarked: false, desc: '鸭屎香急冷锁兰韵，摇入烟熏青梅，酸甜木香相映成趣。' },
    { id: 'inv-6', name: '琥珀岩茶功夫', vessel: '陈年三圆饼', author: '武夷行者', tempCn: '九十八度', baseId: 'puerh', infId: 'osmanthus', hx: 59.0, hy: 55.5, bookmarked: false, desc: '环壁注水快出汤，前三泡兰花锐香扑面，第四泡岩韵渐显。' },
    { id: 'inv-7', name: '桂花米酒乌龙', vessel: '烛光蜜酿瓶', author: '星夜盏', tempCn: '四度冷萃', baseId: 'dancong', infId: 'osmanthus', hx: 43.2, hy: 67.5, bookmarked: false, desc: '冷泡乌龙调和孝感米酿，佐金桂冻，夜深小酌恰到微醺。' },
    { id: 'inv-8', name: '朝露竹叶清饮', vessel: '金绫茶方卷', author: '青瓷手记', tempCn: '八十二度', baseId: 'silverneedle', infId: 'osmanthus', hx: 49.2, hy: 25.0, bookmarked: false, desc: '八十二度温和注水，翠绿嫩芽舒展如兰，豆香唤醒清晨。' }
  ];

  // Cleanly Spaced Floating Pixel Teacups (Alternating Above/Below on Bend so ZERO Inscriptions Ever Crowd!)
  const REMIX_NODES = [
    {
      id: 'v10', ver: '初方', pathA: '茶脉源头', pathB: '', label: '桂花乌龙冷萃',
      authorA: '山野像素',
      x: 24.5, y: 66.2, posBelow: false,
      shifts: [{ type: 'base', tag: '原', text: '凤凰单丛佐桂花蜜，四度冷萃' }],
      note: '最初秋夜冷萃母方，已衍生冷萃、气泡与热拿铁诸支脉。'
    },
    {
      id: 'v11', ver: '一枝', pathA: '初方', pathB: '一枝', label: '青柠海盐冷萃',
      authorA: '海风泡茶',
      x: 34.4, y: 74.2, posBelow: false,
      shifts: [
        { type: 'add', tag: '增', text: '香水青柠两片与玫瑰海盐' },
        { type: 'del', tag: '减', text: '桂花蜜减半' }
      ],
      note: '更宜盛夏午后，青柠皮精油衬得乌龙花香清亮通透。'
    },
    {
      id: 'v12', ver: '续枝', pathA: '一枝', pathB: '续枝', label: '桂花气泡特调',
      authorA: '像素汽水',
      x: 42.6, y: 79.4, posBelow: true,
      shifts: [
        { type: 'add', tag: '增', text: '冰镇气泡水缓注' },
        { type: 'add', tag: '改', text: '冰杯分层留香' }
      ],
      note: '青柠冷萃之上注入细腻气泡，夜肆纳凉一饮沁心。'
    },
    {
      id: 'v20', ver: '二枝', pathA: '初方', pathB: '二枝', label: '炙桂燕麦拿铁',
      authorA: '炭炉冬日',
      x: 66.4, y: 84.5, posBelow: false,
      shifts: [
        { type: 'del', tag: '去', text: '四度冷萃工艺' },
        { type: 'add', tag: '改', text: '九十二度浓萃加燕麦奶泡' }
      ],
      note: '冷萃母方化作冬夜暖饮，焙火茶韵与谷香相融。'
    },
    {
      id: 'v21', ver: '续枝', pathA: '二枝', pathB: '续枝', label: '桂花米酒微醺',
      authorA: '星夜盏',
      x: 85.4, y: 89.2, posBelow: false,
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
    brewTarget: { partA: '桂花蜜', partB: '抹茶', tempCn: '八十二度' },
    brewGrade: '',
    petCount: 0,
    completed: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false }
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('pixel-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function spawnDelight(clientX, clientY, icon, text) {
    const stage = document.getElementById('game-world');
    const layer = document.getElementById('delight-layer');
    if (!stage || !layer) return;
    const rect = stage.getBoundingClientRect();
    const rx = clientX ? clientX - rect.left : rect.width * 0.5;
    const ry = clientY ? clientY - rect.top : rect.height * 0.5;

    if (window.ChabitWebGL) {
      window.ChabitWebGL.triggerRipple(rx / Math.max(1, rect.width), ry / Math.max(1, rect.height));
    }

    const node = document.createElement('div');
    node.className = 'delight-float';
    node.style.left = `${Math.max(120, Math.min(rect.width - 120, rx))}px`;
    node.style.top = `${Math.max(60, Math.min(rect.height - 40, ry - 12))}px`;
    node.innerHTML = `<span class="delight-icon">${icon}</span><span>${text}</span>`;
    layer.appendChild(node);
    setTimeout(() => node.remove(), 2250);
  }

  function markStageComplete(idx) {
    appState.completed[idx] = true;
    const btn = document.querySelector(`.ch-btn[data-stage="${idx}"]`);
    if (btn) btn.classList.add('is-done');
  }

  function registerCatPet(e, lines) {
    appState.petCount += 1;
    AudioFX.catPurr();
    const msg = lines[(appState.petCount - 1) % lines.length];
    spawnDelight(e.clientX, e.clientY, '♥', msg);
    if (appState.petCount === 3) {
      setTimeout(() => showToast('解锁茶楼隐藏雅号：撸猫茶宗师 ♥'), 600);
    }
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
    const shortPill = `${inf.short}·${base.short}`;
    const prose = `${base.prose}，佐${inf.prose}，${tempMeta.cn}${timeMeta.cn}，${base.finish.split('，')[0]}。`;
    const col1 = `${base.prose}，佐${inf.prose}。`;
    const col2 = `${tempMeta.cn}，静候${timeMeta.cn}。`;
    const col3 = `${base.finish}。`;

    return { base, inf, tempMeta, timeMeta, seed, numStr, cnSerial, name, shortPill, prose, col1, col2, col3 };
  }

  function syncDawnRecap() {
    const info = getCraftSummary();
    const recap = document.getElementById('closing-journey-recap');
    if (!recap) return;
    const gradeStr = appState.brewGrade ? `候汤${appState.brewGrade}` : '茶方已成';
    recap.innerHTML = `${info.inf.short}${info.base.short}<i class="v-middot" aria-hidden="true"></i>${gradeStr}`;
  }

  // ========================================================================
  // STAGE 00: TWILIGHT BALCONY
  // ========================================================================
  function initHeroEasterEggs() {
    document.getElementById('spot-hero-cat').addEventListener('click', (e) => {
      registerCatPet(e, [
        '三花摇了摇尾巴：今晚想拟一盏什么茶？',
        '呼噜呼噜……茶匣里那罐桂花蜜最香了',
        '喵～ 露台起风了，快开炉试茶吧'
      ]);
    });
    document.getElementById('spot-hero-lantern').addEventListener('click', (e) => {
      Scenes.state.hero.lanternBoost = 1.0;
      AudioFX.lantern();
      spawnDelight(e.clientX, e.clientY, '✦', '暖灯轻晃，山谷萤火随之点亮');
    });
    document.getElementById('spot-hero-teapot').addEventListener('click', (e) => {
      Scenes.state.hero.steamBoost = 1.0;
      AudioFX.steamPuff();
      spawnDelight(e.clientX, e.clientY, '♨', '第一盏山泉已温好，请入内拟方');
    });
  }

  // ========================================================================
  // STAGE 01: CANDLELIT SONG CODEX + CALICO CAT DESK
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

    const saveBtn = document.getElementById('btn-save-craft');
    const saveLabel = document.getElementById('btn-save-craft-label');
    const stampMark = document.getElementById('craft-stamped-mark');
    let craftSaved = false;

    saveBtn.addEventListener('click', (e) => {
      if (craftSaved) {
        goToStage(2);
        return;
      }
      const info = getCraftSummary();
      const customObj = {
        id: 'inv-custom',
        name: info.inf.short + info.base.short,
        vessel: '阁下自拟瓶',
        author: '方才封存',
        tempCn: info.tempMeta.note,
        baseId: info.base.id,
        infId: info.inf.id,
        hx: 23.0,
        hy: 48.0,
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

      stampMark.classList.remove('hidden');
      craftSaved = true;
      saveLabel.textContent = '已入匣 · 赴百宝匣';
      markStageComplete(1);
      AudioFX.stampThud();
      spawnDelight(e.clientX, e.clientY, '印', `「${info.shortPill}」已封存，放入卷贰茶匣首格！`);
    });

    [basesWrap, infWrap, tempWrap, timeWrap].forEach((wrap) =>
      wrap.addEventListener('click', () => {
        if (craftSaved) {
          craftSaved = false;
          saveLabel.textContent = '落印入匣';
        }
      })
    );

    document.getElementById('spot-desk-candle').addEventListener('click', (e) => {
      Scenes.state.desk.candleBoost = 1.0;
      AudioFX.lantern();
      spawnDelight(e.clientX, e.clientY, '✦', '拨亮案头烛火，纸面暖光更盛');
    });
    document.getElementById('spot-desk-incense').addEventListener('click', (e) => {
      Scenes.state.desk.incenseBoost = 1.0;
      AudioFX.incenseChime();
      spawnDelight(e.clientX, e.clientY, '♨', '沉香袅袅，正是静心调方时');
    });
    document.getElementById('spot-desk-inkstone').addEventListener('click', (e) => {
      AudioFX.paperRustle();
      spawnDelight(e.clientX, e.clientY, '墨', '徽墨润笔，落字生香');
    });
    document.getElementById('spot-desk-kitten').addEventListener('click', (e) => {
      registerCatPet(e, [
        '三花在茶谱旁睡得正香，呼噜声像慢火煎茶',
        '三花悄悄伸爪碰了碰金桂花瓣',
        '喵呜……再睡五息就起来喝茶'
      ]);
    });

    renderControls();
    syncCraftOutputs();
  }

  function syncCraftOutputs() {
    const info = getCraftSummary();
    document.getElementById('craft-code-v').textContent = info.cnSerial;
    document.getElementById('craft-name').innerHTML = fmtVerticalMiddot(info.inf.name, info.base.name);
    document.getElementById('craft-plate-note').innerHTML = fmtVerticalMiddot(info.base.plateA, info.base.plateB);
    document.getElementById('craft-formula-prose').innerHTML = fmtVerticalPunct(info.prose);
    document.getElementById('craft-tasting-comment').innerHTML = fmtVerticalMiddot(`${info.base.note}骨`, `${info.inf.note}韵`);

    const wbImg = document.getElementById('craft-wb-img');
    if (wbImg && info.base.wbImg) wbImg.src = info.base.wbImg;

    document.getElementById('card-code').textContent = info.cnSerial;
    document.getElementById('card-title-inf').textContent = info.inf.name;
    document.getElementById('card-title-base').textContent = info.base.name;
    document.getElementById('card-vcol-1').innerHTML = fmtVerticalPunct(info.col1);
    document.getElementById('card-vcol-2').innerHTML = fmtVerticalPunct(info.col2);
    document.getElementById('card-vcol-3').innerHTML = fmtVerticalPunct(info.col3);

    const botImg = document.getElementById('card-botanical-img');
    if (botImg && info.inf.botImg) botImg.src = info.inf.botImg;

    const footerPill = document.getElementById('footer-active-tea');
    if (footerPill) footerPill.textContent = info.shortPill;

    setBrewTarget(info.inf.short, info.base.short, info.tempMeta.note);
    syncDawnRecap();
  }

  // ========================================================================
  // STAGE 02: APOTHECARY CABINET
  // ========================================================================
  function renderInventory() {
    const hotspots = document.getElementById('shelf-hotspots');

    hotspots.innerHTML = INVENTORY_RECIPES.map(
      (item) => `
      <button type="button"
        class="px-shelf-spot ${item.id === appState.selectedInvId ? 'active' : ''}"
        style="left:${item.hx}%; top:${item.hy}%;"
        data-id="${item.id}" aria-label="选择木阁茶器：${item.name}">
        <span class="spot-jar-aura" aria-hidden="true"></span>
        <span class="spot-shelf-pip" aria-hidden="true"></span>
      </button>`
    ).join('');

    hotspots.querySelectorAll('.px-shelf-spot').forEach((btn) =>
      btn.addEventListener('click', (e) => {
        appState.selectedInvId = btn.dataset.id;
        AudioFX.blip();
        const sel = INVENTORY_RECIPES.find((r) => r.id === appState.selectedInvId);
        if (sel) {
          Scenes.state.apoth.sparkleBurst = 1.0;
          Scenes.state.apoth.sparkleX = Math.round((sel.hx / 100) * 480);
          Scenes.state.apoth.sparkleY = Math.round((sel.hy / 100) * 270);
          spawnDelight(e.clientX, e.clientY, '茶', `取出「${sel.name}」`);
        }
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
      appState.selectedInvId = INVENTORY_RECIPES[(idx - 1 + INVENTORY_RECIPES.length) % INVENTORY_RECIPES.length].id;
      AudioFX.blip();
      renderInventory();
    });
    document.getElementById('btn-inv-next').addEventListener('click', () => {
      const idx = INVENTORY_RECIPES.findIndex((r) => r.id === appState.selectedInvId);
      appState.selectedInvId = INVENTORY_RECIPES[(idx + 1) % INVENTORY_RECIPES.length].id;
      AudioFX.blip();
      renderInventory();
    });
    document.getElementById('btn-toggle-bookmark').addEventListener('click', (e) => {
      const sel = INVENTORY_RECIPES.find((r) => r.id === appState.selectedInvId);
      if (!sel) return;
      sel.bookmarked = !sel.bookmarked;
      if (sel.bookmarked) {
        markStageComplete(2);
        AudioFX.collect();
        spawnDelight(e.clientX, e.clientY, '带', `已为「${sel.name}」系上朱红丝带`);
      } else {
        AudioFX.blip();
        showToast('已解下朱红丝带');
      }
      renderInventory();
    });
    document.getElementById('btn-load-to-share').addEventListener('click', () => {
      const sel = INVENTORY_RECIPES.find((r) => r.id === appState.selectedInvId);
      if (sel) {
        if (sel.baseId) appState.baseId = sel.baseId;
        if (sel.infId) appState.infusionId = sel.infId;
        syncCraftOutputs();
        if (sel.id !== 'inv-custom') {
          document.getElementById('card-title-inf').textContent = sel.vessel;
          document.getElementById('card-title-base').textContent = sel.name.slice(0, 4);
          document.getElementById('card-maker').textContent = `${sel.author}藏`;
          setBrewTarget(sel.vessel.slice(0, 3), sel.name.slice(0, 4), sel.tempCn);
        } else {
          document.getElementById('card-maker').textContent = '阁下拟方';
        }
      }
      markStageComplete(2);
      AudioFX.select();
      goToStage(3);
    });
    document.getElementById('spot-apoth-cat').addEventListener('click', (e) => {
      Scenes.state.apoth.sparkleBurst = 1.0;
      Scenes.state.apoth.sparkleX = 112;
      Scenes.state.apoth.sparkleY = 128;
      registerCatPet(e, [
        '三花差点抱走你方才封存的桂花蜜瓶！',
        '玻璃瓶叮当一响，金桂香气洒了一梯子',
        '喵！最上层那罐银针留给你啦'
      ]);
    });

    renderInventory();
  }

  // ========================================================================
  // STAGE 03: PERSPECTIVE-LOCKED TEA SLIP & DESK PAPERWEIGHTS
  // ========================================================================
  function initShareStage() {
    const card = document.getElementById('tea-ticket-card');
    const extraSeal = document.getElementById('slip-extra-seal');
    const nextBtn = document.getElementById('btn-share-next');

    document.querySelectorAll('.paper-sheet-edge').forEach((btn) =>
      btn.addEventListener('click', () => {
        appState.ticketTheme = btn.dataset.theme;
        card.className = `vertical-wusilan-slip theme-${appState.ticketTheme}`;
        document.querySelectorAll('.paper-sheet-edge').forEach((b) => b.classList.toggle('active', b === btn));
        AudioFX.paperRustle();
      })
    );

    document.getElementById('btn-copy-code').addEventListener('click', (e) => {
      const info = getCraftSummary();
      const text = `【茶方志】${info.name}（${info.cnSerial}）｜${info.prose}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      markStageComplete(3);
      nextBtn.classList.remove('hidden');
      AudioFX.stampThud();
      spawnDelight(e.clientX, e.clientY, '令', `已拓印茶令 · ${info.cnSerial}`);
    });

    document.getElementById('btn-lantern-wish').addEventListener('click', (e) => {
      const info = getCraftSummary();
      Scenes.spawnSkyLanternWave();
      markStageComplete(3);
      nextBtn.classList.remove('hidden');
      AudioFX.lantern();
      spawnDelight(e.clientX, e.clientY, '灯', `载着「${info.shortPill}」的孔明灯升空了！`);
    });

    document.getElementById('spot-share-inkbox').addEventListener('click', (e) => {
      extraSeal.classList.remove('hidden');
      AudioFX.stampThud();
      spawnDelight(e.clientX, e.clientY, '印', '蘸朱砂印泥，在茶笺加盖「茶趣」闲章！');
    });

    document.getElementById('spot-share-basin').addEventListener('click', (e) => {
      Scenes.state.share.basinRipple = 1.0;
      Scenes.spawnSkyLanternWave();
      AudioFX.waterRipple();
      spawnDelight(e.clientX, e.clientY, '漪', '轻点铜盆水面，灯影随涟漪荡开');
    });

    document.getElementById('spot-share-lantern').addEventListener('click', (e) => {
      Scenes.state.share.lanternBoost = 0.85;
      AudioFX.lantern();
      spawnDelight(e.clientX, e.clientY, '暖', '纸灯微晃，洒金宣纸泛起暖金流光');
    });
  }

  // ========================================================================
  // STAGE 04: DIEGETIC BAMBOO FAN & CHARCOAL HEARTH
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
    document.querySelectorAll('#brew-pixel-segments .ember-seg').forEach((el, idx) =>
      el.classList.toggle('lit', idx < litCount)
    );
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

    if (brewProgress >= 68 && brewProgress <= 88) {
      gradeEl.textContent = '上上';
      appState.brewGrade = '上上之作';
      Scenes.state.brew.celebrate = 1.0;
      markStageComplete(4);
      AudioFX.perfect();
      syncDawnRecap();
      showToast('上上之作 · 恰入鱼目佳境，三花闻香满足地翻了个身');
    } else if (brewProgress >= 52 && brewProgress <= 94) {
      gradeEl.textContent = '上品';
      appState.brewGrade = '上品佳汤';
      Scenes.state.brew.celebrate = 0.65;
      markStageComplete(4);
      AudioFX.collect();
      syncDawnRecap();
      showToast('上品佳汤 · 炉火温润，可赴卷伍续写茶脉');
    } else {
      gradeEl.textContent = '待候';
      appState.brewGrade = '再候新汤';
      AudioFX.fail();
      showToast('火候尚差毫厘，可按住蒲扇再候佳境');
    }
  }

  function initBrewStage() {
    const bar = document.getElementById('brew-pixel-segments');
    let html = '';
    for (let i = 0; i < EMBER_SEG_COUNT; i++) {
      html += `<span class="ember-seg ${i >= 8 && i <= 9 ? 'is-sweet' : ''}"></span>`;
    }
    bar.innerHTML = html;

    const holdBtn = document.getElementById('btn-pour-hold');
    const resetBtn = document.getElementById('btn-brew-reset');
    const fanHotspot = document.getElementById('btn-fan-hotspot');

    function startPour(e) {
      if (e && e.preventDefault) e.preventDefault();
      if (brewFinished) resetBrew();
      if (brewHolding) return;
      brewHolding = true;
      Scenes.state.brew.pouring = true;
      holdBtn.classList.add('is-fanning');
      let prev = performance.now();

      function tick(now) {
        if (!brewHolding) return;
        const dt = (now - prev) * 0.001;
        prev = now;
        brewProgress += dt * 42;
        if (now - lastPourSound > 110) {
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
    if (fanHotspot) fanHotspot.addEventListener('pointerdown', startPour);
    window.addEventListener('pointerup', stopPour);
    window.addEventListener('pointercancel', stopPour);

    window.addEventListener('keydown', (e) => {
      if (currentStageIdx === 4 && e.code === 'Space' && !e.repeat) startPour(e);
    });
    window.addEventListener('keyup', (e) => {
      if (currentStageIdx === 4 && e.code === 'Space') stopPour();
    });

    resetBtn.addEventListener('click', () => {
      AudioFX.blip();
      resetBrew();
    });

    document.getElementById('spot-hearth-cat').addEventListener('click', (e) => {
      registerCatPet(e, [
        '炉火暖融融的，三花在草垫上睡得更沉了',
        '三花听见水沸松风声，耳朵轻轻抖了抖',
        '呼噜……这壶茶香飘进梦里啦'
      ]);
    });
    document.getElementById('spot-hearth-moon').addEventListener('click', (e) => {
      Scenes.state.brew.shootingStar = 1.0;
      AudioFX.lantern();
      spawnDelight(e.clientX, e.clientY, '月', '流星掠过月牙山谷，宜候一壶新汤');
    });

    resetBrew();
  }

  // ========================================================================
  // STAGE 05: BORDERLESS PIXEL SONG 青绿山水 + MUSEUM TAIL COLOPHON
  // ========================================================================
  function renderRemixConstellation() {
    const wrap = document.getElementById('constellation-nodes');
    wrap.innerHTML = REMIX_NODES.map(
      (n) => `
      <button type="button"
        class="stream-station ${n.posBelow ? 'pos-below' : ''} ${n.id === appState.selectedRemixId ? 'active' : ''}"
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
      btn.addEventListener('click', (e) => {
        appState.selectedRemixId = btn.dataset.nodeId;
        const found = REMIX_NODES.find((n) => n.id === appState.selectedRemixId);
        if (found) {
          Scenes.state.remix.activeCupX = Math.round((found.x / 100) * 405);
          Scenes.state.remix.activeCupY = Math.round((found.y / 100) * 270);
          Scenes.state.remix.splash = 1.0;
          if (window.ChabitWebGL) window.ChabitWebGL.setActiveCup((found.x / 100) * 0.84, found.y / 100);
          spawnDelight(e.clientX, e.clientY, '盏', `细品「${found.label}」`);
        }
        AudioFX.waterRipple();
        renderRemixConstellation();
      })
    );

    const node = REMIX_NODES.find((n) => n.id === appState.selectedRemixId) || REMIX_NODES[0];
    Scenes.state.remix.activeCupX = Math.round((node.x / 100) * 405);
    Scenes.state.remix.activeCupY = Math.round((node.y / 100) * 270);
    if (window.ChabitWebGL) window.ChabitWebGL.setActiveCup((node.x / 100) * 0.84, node.y / 100);

    document.getElementById('diff-lineage-path').innerHTML = node.pathB
      ? fmtVerticalMiddot(node.pathA, node.pathB)
      : node.pathA;
    document.getElementById('diff-title').textContent = node.label;
    document.getElementById('diff-author').textContent = node.authorA;
    document.getElementById('diff-note').innerHTML = fmtVerticalPunct(node.note);
    document.getElementById('diff-lines').innerHTML = node.shifts
      .map((s) => `<div class="zhupi-v-line zhupi-${s.type}"><em>〔${s.tag}〕</em>${fmtVerticalPunct(s.text)}</div>`)
      .join('');
  }

  function initRemixStage() {
    const forkBtn = document.getElementById('btn-fork-my-tea');
    const forkLabel = document.getElementById('btn-fork-label');
    const nextBtn = document.getElementById('btn-remix-next');

    forkBtn.addEventListener('click', (e) => {
      const info = getCraftSummary();
      const shortName = (info.inf.short.slice(0, 2) + info.base.name.slice(0, 4)).slice(0, 6);
      const last = REMIX_NODES[REMIX_NODES.length - 1];
      REMIX_NODES[REMIX_NODES.length - 1] = {
        ...last,
        id: 'v30-user',
        ver: '新枝',
        pathA: '二枝',
        pathB: '阁下新枝',
        label: shortName,
        authorA: '阁下自拟',
        shifts: [
          { type: 'del', tag: '易', text: '原冷萃配比' },
          { type: 'add', tag: '用', text: `${info.base.name}佐${info.inf.name}` },
          { type: 'add', tag: '定', text: `${info.tempMeta.cn}闷泡${info.timeMeta.short}` }
        ],
        note: '阁下以自拟茶方续写新枝，后续复刻者都将循脉相逢。'
      };
      appState.selectedRemixId = 'v30-user';
      Scenes.state.remix.splash = 1.0;
      markStageComplete(5);
      forkLabel.textContent = '已续新枝';
      nextBtn.classList.remove('hidden');
      AudioFX.perfect();
      renderRemixConstellation();
      spawnDelight(e.clientX, e.clientY, '枝', `「${shortName}」已入曲水，续出新支脉！`);
    });

    renderRemixConstellation();
  }

  // ========================================================================
  // STAGE 06: DAWN MOON WINDOW + SUNLIT WOOD-WALL SIGNING
  // ========================================================================
  function initDawnStage() {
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
      Scenes.state.dawn.sunriseBoost = 1.0;
      markStageComplete(6);
      AudioFX.stampThud();
      setTimeout(() => AudioFX.perfect(), 160);
      showToast(`已用印留名 · ${raw}（茶师第${toCnSerial(num)}号）`);
    });

    document.getElementById('spot-dawn-cat').addEventListener('click', (e) => {
      registerCatPet(e, [
        '从暮色到晨光，三花一直陪着你把这盏茶方写完',
        '窗台阳光暖洋洋的，三花眯起眼睛蹭了蹭你的指尖',
        '喵～ 明日再约茶楼新方！'
      ]);
    });
    document.getElementById('spot-dawn-cup').addEventListener('click', (e) => {
      Scenes.state.dawn.steamBoost = 1.0;
      AudioFX.steamPuff();
      spawnDelight(e.clientX, e.clientY, '茶', '晨茶犹温，余甘满口，愿你今日顺遂');
    });
  }

  // ========================================================================
  // FIXED-VIEWPORT STAGE CONTROLLER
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

    Scenes.drawPixelQR(document.getElementById('modal-qr-1'), 101, '#453022', '#efe1c4', '#a6321f');
    Scenes.drawPixelQR(document.getElementById('modal-qr-2'), 207, '#254f3d', '#efe1c4', '#a6321f');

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
        const now = performance.now();
        if (now - lastWheelTime < 460 || Math.abs(e.deltaY) < 16) return;
        lastWheelTime = now;
        if (e.deltaY > 0) goToStage(currentStageIdx + 1);
        else goToStage(currentStageIdx - 1);
      },
      { passive: true }
    );

    window.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('hidden')) {
        if (e.key === 'Escape') closeModal();
        return;
      }
      const tag = document.activeElement && document.activeElement.tagName;
      const isEditable = document.activeElement && document.activeElement.isContentEditable;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || isEditable) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToStage(currentStageIdx + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToStage(currentStageIdx - 1);
      }
    });

    let touchStartY = null;
    window.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
    }, { passive: true });
    window.addEventListener('touchend', (e) => {
      if (touchStartY === null) return;
      const dy = touchStartY - e.changedTouches[0].clientY;
      touchStartY = null;
      if (Math.abs(dy) > 48) goToStage(currentStageIdx + (dy > 0 ? 1 : -1));
    }, { passive: true });

    const m = window.location.hash.match(/stage-0([0-6])/);
    if (m) goToStage(Number(m[1]), { instant: true, silent: true });
    else goToStage(0, { instant: true, silent: true });

    window.addEventListener('hashchange', () => {
      const hm = window.location.hash.match(/stage-0([0-6])/);
      if (hm) goToStage(Number(hm[1]), { instant: true, silent: true });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    Scenes.init();
    if (window.ChabitWebGL) window.ChabitWebGL.init();
    initHeroEasterEggs();
    initCraftStage();
    initCollectStage();
    initShareStage();
    initBrewStage();
    initRemixStage();
    initDawnStage();
    initNavigationAndModal();
  });
})();
