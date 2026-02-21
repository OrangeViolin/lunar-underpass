// ============================================================
// 月球暗巷 — 游戏引擎
// ============================================================

const Engine = (() => {
  // ---------- 游戏状态 ----------
  let state = null;
  const DEFAULT_STATE = {
    chapter: -1,  // -1 = intro
    scene: 'intro_1',
    slugs: 8000,
    oxygen: 100,
    rep: { underground: 30, official: 20, guild: 0 },
    trust: { dale: 55, rudy: 15, svoboda: 45, trond: 30, billy: 40, namyue: 35 },
    skills: [],
    clues: [],
    morality: 0,
    mission: '了解你的处境',
    flags: {
      trond_alive: true,
      accepted_trond_job: false,
      namyue_bribed: false,
      rudy_spotted_you: false,
      dale_trained_eva: false,
      eva_suit_checked: false,
      eva_incident_saved_dale: false,
      father_contacted: false,
      svoboda_helped: false,
      negotiated_higher: false,
      billy_info: false,
      smuggle_success: false,
      cheats_enabled: false,
    },
    history: [],
    visitedScenes: [],
  };

  // ---------- DOM 引用 ----------
  let $text, $choices, $slugs, $chapter, $hud, $overlay, $skillPanel, $skillList;
  let $missionBar, $missionCurrent;
  let typewriterTimer = null;
  let isTyping = false;
  let fullText = '';
  let currentCallback = null;

  // ---------- 初始化 ----------
  function init() {
    $text = document.getElementById('story-text');
    $choices = document.getElementById('choices');
    $slugs = document.getElementById('slugs-value');
    $chapter = document.getElementById('chapter-name');
    $hud = document.getElementById('hud');
    $overlay = document.getElementById('overlay');
    $skillPanel = document.getElementById('skill-panel');
    $skillList = document.getElementById('skill-list');
    $missionBar = document.getElementById('mission-bar');
    $missionCurrent = document.getElementById('mission-current');

    document.getElementById('btn-save').addEventListener('click', save);
    document.getElementById('btn-load').addEventListener('click', load);
    document.getElementById('btn-skills').addEventListener('click', toggleSkills);
    document.getElementById('btn-restart').addEventListener('click', restart);

    // 点击文本区跳过打字效果
    $text.addEventListener('click', skipTypewriter);

    // 秘籍系统：键盘监听
    initCheats();

    const saved = localStorage.getItem('lunar_underpass_save');
    if (saved) {
      showMainMenu(true);
    } else {
      showMainMenu(false);
    }
  }

  // ---------- 主菜单 ----------
  function showMainMenu(hasSave) {
    $hud.style.display = 'none';
    $missionBar.style.display = 'none';
    $text.innerHTML = '';
    $choices.innerHTML = '';

    const title = document.createElement('div');
    title.className = 'main-menu';
    title.innerHTML = `
      <h1 class="game-title">月球暗巷</h1>
      <p class="game-subtitle">LUNAR UNDERPASS</p>
      <p class="game-tagline">月球上唯一的城市。你是城里最好的走私者。<br>但今天，有人给了你一份不该接的工作。</p>
    `;
    $text.appendChild(title);

    const btnNew = makeButton('开始', () => {
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      $hud.style.display = '';
      $missionBar.style.display = '';
      fadeTransition(() => renderScene(state.scene));
    });
    $choices.appendChild(btnNew);

    if (hasSave) {
      const btnContinue = makeButton('继续游戏', () => {
        load();
        $hud.style.display = '';
        $missionBar.style.display = '';
        fadeTransition(() => renderScene(state.scene));
      });
      $choices.appendChild(btnContinue);
    }
  }

  // ---------- 场景渲染 ----------
  function renderScene(sceneId) {
    const scene = Story.scenes[sceneId];
    if (!scene) {
      $text.innerHTML = `<p class="error">[ 场景 "${sceneId}" 不存在 ]</p>`;
      return;
    }

    state.scene = sceneId;
    if (!state.visitedScenes.includes(sceneId)) {
      state.visitedScenes.push(sceneId);
    }

    // 应用场景进入效果
    if (scene.onEnter) scene.onEnter(state);

    // 更新任务
    if (scene.mission) {
      state.mission = scene.mission;
    }

    // 更新 HUD
    updateHUD(scene);

    // 获取文本
    const text = typeof scene.text === 'function' ? scene.text(state) : scene.text;

    // 清空选项
    $choices.innerHTML = '';
    $choices.style.opacity = '0';

    // 打字效果
    typewrite(text, () => {
      showChoices(scene);
    });
  }

  // ---------- 打字效果 ----------
  function typewrite(html, callback) {
    if (typewriterTimer) clearInterval(typewriterTimer);
    isTyping = true;
    fullText = html;
    currentCallback = callback;

    $text.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'scene-text';
    $text.appendChild(container);

    const paragraphs = html.split('\n').filter(p => p.trim());
    let pIdx = 0;
    let cIdx = 0;
    let currentP = null;

    function nextChar() {
      if (pIdx >= paragraphs.length) {
        clearInterval(typewriterTimer);
        isTyping = false;
        if (callback) callback();
        return;
      }

      if (!currentP) {
        currentP = document.createElement('p');
        container.appendChild(currentP);
        cIdx = 0;
      }

      const raw = paragraphs[pIdx];
      if (cIdx < raw.length) {
        if (raw[cIdx] === '<') {
          const closeIdx = raw.indexOf('>', cIdx);
          if (closeIdx !== -1) {
            currentP.innerHTML += raw.substring(cIdx, closeIdx + 1);
            cIdx = closeIdx + 1;
          } else {
            currentP.innerHTML += raw[cIdx];
            cIdx++;
          }
        } else {
          currentP.innerHTML += raw[cIdx];
          cIdx++;
        }
        $text.scrollTop = $text.scrollHeight;
      } else {
        pIdx++;
        currentP = null;
      }
    }

    typewriterTimer = setInterval(nextChar, 28);
  }

  function skipTypewriter() {
    if (!isTyping) return;
    if (typewriterTimer) clearInterval(typewriterTimer);
    isTyping = false;

    const container = $text.querySelector('.scene-text') || $text;
    const paragraphs = fullText.split('\n').filter(p => p.trim());
    container.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
    $text.scrollTop = $text.scrollHeight;

    if (currentCallback) {
      currentCallback();
      currentCallback = null;
    }
  }

  // ---------- 显示选项 ----------
  function showChoices(scene) {
    $choices.innerHTML = '';

    const choices = typeof scene.choices === 'function'
      ? scene.choices(state)
      : scene.choices || [];

    const available = choices.filter(c => !c.condition || c.condition(state));

    if (available.length === 0 && scene.next) {
      const btn = makeButton('继续', () => {
        fadeTransition(() => renderScene(scene.next));
      });
      $choices.appendChild(btn);
    } else {
      available.forEach(choice => {
        const label = choice.skillRequired && !state.skills.includes(choice.skillRequired)
          ? `🔒 ${choice.text} [需要: ${choice.skillRequired}]`
          : choice.text;

        const locked = choice.skillRequired && !state.skills.includes(choice.skillRequired);

        const btn = makeButton(label, () => {
          if (locked) return;
          if (choice.effects) choice.effects(state);
          state.history.push({
            scene: state.scene,
            choice: choice.text,
            timestamp: Date.now()
          });
          if (choice.next) {
            fadeTransition(() => renderScene(choice.next));
          }
        }, locked);

        $choices.appendChild(btn);
      });
    }

    requestAnimationFrame(() => {
      $choices.style.opacity = '1';
    });
  }

  // ---------- UI 工具 ----------
  function makeButton(text, onClick, disabled) {
    const btn = document.createElement('button');
    btn.className = 'choice-btn' + (disabled ? ' locked' : '');
    btn.textContent = text;
    if (!disabled) {
      btn.addEventListener('click', onClick);
    }
    return btn;
  }

  function updateHUD(scene) {
    if (!state) return;
    $slugs.textContent = state.slugs.toLocaleString();

    const chapterNames = {
      [-1]: '',
      0: '序章：又一个月球日',
      1: '第一章：不该接的电话',
      2: '第二章：穿上那套皮',
    };
    $chapter.textContent = chapterNames[state.chapter] || '';

    // 任务栏
    if (state.mission) {
      $missionBar.style.display = '';
      $missionCurrent.textContent = state.mission;
    }

    // 氧气条
    const o2bar = document.getElementById('o2-bar');
    if (scene && scene.isEVA) {
      o2bar.style.display = '';
      document.getElementById('o2-fill').style.width = state.oxygen + '%';
    } else {
      o2bar.style.display = 'none';
    }
  }

  function fadeTransition(callback) {
    $overlay.classList.add('active');
    setTimeout(() => {
      callback();
      setTimeout(() => {
        $overlay.classList.remove('active');
      }, 100);
    }, 400);
  }

  // ---------- 技能面板 ----------
  function toggleSkills() {
    // 关掉debug面板（如果开着）
    document.getElementById('debug-panel').classList.remove('open');
    $skillPanel.classList.toggle('open');
    if ($skillPanel.classList.contains('open')) {
      renderSkills();
    }
  }

  function renderSkills() {
    $skillList.innerHTML = '';
    const allSkills = [
      { id: 'eva_inspect', name: 'EVA装备检查', line: '太空' },
      { id: 'lunar_move', name: '月表移动', line: '太空' },
      { id: 'vacuum_weld', name: '真空焊接', line: '太空' },
      { id: 'hamster_ball', name: '仓鼠球操作', line: '太空' },
      { id: 'smuggle', name: '走私流程', line: '暗道' },
      { id: 'hideout', name: '紧急藏身', line: '暗道' },
      { id: 'decoy', name: '反追踪诱饵', line: '暗道' },
      { id: 'lockpick', name: '密码破解', line: '暗道' },
      { id: 'search_room', name: '房间搜查', line: '侦查' },
      { id: 'track', name: '目标追踪', line: '侦查' },
      { id: 'investigate', name: '公司调查', line: '侦查' },
      { id: 'fiber_analysis', name: '光纤分析', line: '侦查' },
      { id: 'low_g_combat', name: '低重力格斗', line: '生存' },
      { id: 'knife_defense', name: '持刀防卫', line: '生存' },
      { id: 'confined_defense', name: '密闭空间防御', line: '生存' },
      { id: 'manual_airlock', name: '气密舱手动操作', line: '生存' },
    ];

    const lines = {};
    allSkills.forEach(s => {
      if (!lines[s.line]) lines[s.line] = [];
      lines[s.line].push(s);
    });

    Object.entries(lines).forEach(([line, skills]) => {
      const h = document.createElement('h3');
      h.textContent = line;
      h.className = 'skill-line-title';
      $skillList.appendChild(h);

      skills.forEach(s => {
        const div = document.createElement('div');
        const unlocked = state.skills.includes(s.id);
        div.className = 'skill-item' + (unlocked ? ' unlocked' : '');
        div.textContent = (unlocked ? '◆ ' : '◇ ') + s.name;
        $skillList.appendChild(div);
      });
    });
  }

  // ---------- 存档系统 ----------
  function save() {
    localStorage.setItem('lunar_underpass_save', JSON.stringify(state));
    showToast('已保存');
  }

  function load() {
    const data = localStorage.getItem('lunar_underpass_save');
    if (data) {
      state = JSON.parse(data);
      state.skills = state.skills || [];
      state.clues = state.clues || [];
      state.visitedScenes = state.visitedScenes || [];
      state.mission = state.mission || '';
      showToast('已读取');
    } else {
      showToast('没有存档');
    }
  }

  function restart() {
    if (confirm('确定要重新开始吗？当前进度不会自动保存。')) {
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      fadeTransition(() => renderScene(state.scene));
    }
  }

  function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 1500);
  }

  // ============================================================
  // 作弊系统
  // ============================================================
  let cheatBuffer = '';
  let slugsClickCount = 0;
  let slugsClickTimer = null;

  function initCheats() {
    // 键盘秘籍监听
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      cheatBuffer += e.key.toLowerCase();
      if (cheatBuffer.length > 20) cheatBuffer = cheatBuffer.slice(-20);

      // 秘籍1: 输入 "iddqd" → 上帝模式
      if (cheatBuffer.endsWith('iddqd')) {
        Cheats.godMode();
        cheatBuffer = '';
      }
      // 秘籍2: 输入 "hesoyam" → +50,000 SLG
      if (cheatBuffer.endsWith('hesoyam')) {
        Cheats.addSlugs();
        cheatBuffer = '';
      }
      // 秘籍3: 输入 "noclip" → 跳到任意场景（打开调试面板）
      if (cheatBuffer.endsWith('noclip')) {
        Cheats.toggleDebug();
        cheatBuffer = '';
      }
      // 秘籍4: 输入 "matrix" → 打字速度变为即时
      if (cheatBuffer.endsWith('matrix')) {
        Cheats.instantText();
        cheatBuffer = '';
      }
    });

    // SLG 计数器点击彩蛋
    document.getElementById('slugs-display').addEventListener('click', () => {
      slugsClickCount++;
      if (slugsClickTimer) clearTimeout(slugsClickTimer);
      slugsClickTimer = setTimeout(() => { slugsClickCount = 0; }, 2000);

      if (slugsClickCount === 7) {
        Cheats.toggleDebug();
        slugsClickCount = 0;
      }
    });
  }

  // ---------- 公共API ----------
  return {
    init,
    renderScene,
    getState: () => state,
    setState: (fn) => { if (state) fn(state); },
    notify: showToast,
    addSkill(id, name) {
      if (!state.skills.includes(id)) {
        state.skills.push(id);
        showToast(`习得技能：${name}`);
      }
    },
    addClue(id) {
      if (!state.clues.includes(id)) {
        state.clues.push(id);
        showToast('获得新线索');
      }
    },
    setMission(text) {
      if (state) {
        state.mission = text;
        if ($missionCurrent) $missionCurrent.textContent = text;
      }
    },
  };
})();

// ============================================================
// 作弊模块（全局可访问 — 就是要让玩家能在控制台调用）
// ============================================================
const Cheats = {
  addSlugs() {
    Engine.setState(s => { s.slugs += 50000; });
    document.getElementById('slugs-value').textContent = Engine.getState().slugs.toLocaleString();
    Engine.notify('// 系统漏洞：+50,000 SLG 已注入');
  },

  unlockAllSkills() {
    const all = ['eva_inspect','lunar_move','vacuum_weld','hamster_ball','smuggle','hideout','decoy','lockpick','search_room','track','investigate','fiber_analysis','low_g_combat','knife_defense','confined_defense','manual_airlock'];
    Engine.setState(s => { s.skills = [...all]; });
    Engine.notify('// 权限提升：全部技能已解锁');
  },

  maxTrust() {
    Engine.setState(s => {
      Object.keys(s.trust).forEach(k => { s.trust[k] = 100; });
    });
    Engine.notify('// 社工攻击：全NPC好感度 MAX');
  },

  godMode() {
    this.addSlugs();
    this.unlockAllSkills();
    this.maxTrust();
    Engine.setState(s => { s.flags.cheats_enabled = true; });
    Engine.notify('// IDDQD — 上帝模式已激活');
  },

  instantText() {
    // 修改打字速度为即时
    Engine.notify('// MATRIX — 打字效果已禁用');
    const orig = document.getElementById('story-text');
    orig.dataset.instant = 'true';
  },

  toggleDebug() {
    const panel = document.getElementById('debug-panel');
    const skillPanel = document.getElementById('skill-panel');
    skillPanel.classList.remove('open');
    panel.classList.toggle('open');

    if (panel.classList.contains('open')) {
      const s = Engine.getState();
      if (!s) return;
      const dc = document.getElementById('debug-content');
      dc.innerHTML = `
        <div class="debug-row"><span>场景</span><span>${s.scene}</span></div>
        <div class="debug-row"><span>章节</span><span>${s.chapter}</span></div>
        <div class="debug-row"><span>斯拉克</span><span>${s.slugs.toLocaleString()}</span></div>
        <div class="debug-row"><span>道德</span><span>${s.morality}</span></div>
        <div class="debug-row"><span>地下声望</span><span>${s.rep.underground}</span></div>
        <div class="debug-row"><span>官方声望</span><span>${s.rep.official}</span></div>
        <div class="debug-row"><span>公会声望</span><span>${s.rep.guild}</span></div>
        <hr>
        <div class="debug-row"><span>戴尔</span><span>${s.trust.dale}</span></div>
        <div class="debug-row"><span>鲁迪</span><span>${s.trust.rudy}</span></div>
        <div class="debug-row"><span>斯沃博达</span><span>${s.trust.svoboda}</span></div>
        <div class="debug-row"><span>特龙</span><span>${s.trust.trond}</span></div>
        <div class="debug-row"><span>比利</span><span>${s.trust.billy}</span></div>
        <div class="debug-row"><span>名越</span><span>${s.trust.namyue}</span></div>
        <hr>
        <div class="debug-row"><span>技能</span><span>${s.skills.length}/16</span></div>
        <div class="debug-row"><span>线索</span><span>${s.clues.length}</span></div>
        <div class="debug-row"><span>任务</span><span>${s.mission}</span></div>
      `;
    }
  },

  jumpScene() {
    const input = document.getElementById('debug-input');
    const sceneId = input.value.trim();
    if (sceneId && Story.scenes[sceneId]) {
      Engine.renderScene(sceneId);
      Engine.notify(`// 传送至: ${sceneId}`);
    } else {
      Engine.notify('// 错误：场景不存在');
    }
  }
};

document.addEventListener('DOMContentLoaded', Engine.init);
