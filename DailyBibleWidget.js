<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>每日圣经经文小组件</title>
  <style>
    :root {
      --bg: #F8F6F0;
      --card: #FFFDF8;
      --text: #2B2A27;
      --muted: #6E6A61;
      --accent: #5C7A67;
      --accent-soft: #EBF1ED;
      --border: #E8E3D8;
      --shadow: 0 10px 30px rgba(43, 42, 39, 0.08);
    }

    * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      min-height: 100dvh;
      background: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow-x: hidden;
    }

    .stage {
      width: 100%;
      max-width: 460px;
      padding: max(20px, env(safe-area-inset-top)) 18px max(24px, env(safe-area-inset-bottom));
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }

    /* 经文卡片：支持轻触原地放大/缩小 */
    .verse-card {
      width: 100%;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 24px 22px;
      box-shadow: var(--shadow);
      cursor: pointer;
      touch-action: manipulation;
      user-select: none;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  padding 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  box-shadow 0.28s ease;
    }

    .verse-card.expanded {
      transform: scale(1.04);
      padding: 34px 26px;
      box-shadow: 0 18px 42px rgba(43, 42, 39, 0.14);
      border-color: #D7D0C0;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;
    }

    .badge {
      font-size: 13px;
      color: var(--accent);
      background: var(--accent-soft);
      padding: 5px 12px;
      border-radius: 999px;
      font-weight: 500;
      letter-spacing: 0.02em;
    }

    .zoom-hint {
      font-size: 12px;
      color: var(--muted);
    }

    .verse-text {
      margin: 0;
      font-size: 20px;
      line-height: 1.85;
      color: var(--text);
      font-weight: 400;
      letter-spacing: 0.03em;
      transition: font-size 0.28s ease, line-height 0.28s ease;
    }

    .verse-card.expanded .verse-text {
      font-size: 25px;
      line-height: 1.9;
    }

    .verse-ref {
      margin-top: 16px;
      font-size: 15px;
      color: var(--muted);
      text-align: right;
      font-weight: 500;
      transition: font-size 0.28s ease;
    }

    .verse-card.expanded .verse-ref {
      font-size: 17px;
      margin-top: 22px;
    }

    /* 控制区：独立于卡片点击，防误触放大 */
    .controls {
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .btn {
      appearance: none;
      border: 1px solid var(--border);
      background: #FFFFFF;
      color: var(--text);
      border-radius: 14px;
      min-height: 44px;
      padding: 0 14px;
      font-size: 15px;
      font-weight: 500;
      cursor: pointer;
      touch-action: manipulation;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      flex: 1;
      transition: transform 0.12s ease, background 0.18s ease, border-color 0.18s ease;
    }

    .btn:active {
      transform: scale(0.96);
    }

    .btn-primary {
      background: var(--accent);
      color: #FFFFFF;
      border-color: var(--accent);
    }

    .btn-primary.playing {
      background: #486352;
    }

    .btn-icon {
      flex: 0 0 46px;
      padding: 0;
      font-size: 18px;
    }

    .btn-icon.saved {
      color: #B8654B;
      border-color: #E6C7BC;
      background: #FDF5F2;
    }

    /* 音色选择与状态栏 */
    .audio-panel {
      width: 100%;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .audio-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .audio-label {
      font-size: 13px;
      color: var(--muted);
      white-space: nowrap;
    }

    select.voice-select {
      flex: 1;
      min-width: 0;
      height: 38px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      font-size: 13px;
      padding: 0 10px;
      outline: none;
    }

    .tip {
      font-size: 12px;
      color: var(--muted);
      line-height: 1.5;
      margin: 0;
    }
  </style>
</head>
<body>
  <main class="stage">
    <section class="verse-card" id="verseCard" role="button" tabindex="0" aria-expanded="false" aria-label="轻触放大或缩小经文卡片">
      <div class="card-header">
        <span class="badge" id="cardBadge">每日经文</span>
        <span class="zoom-hint" id="zoomHint">轻触放大</span>
      </div>

      <p class="verse-text" id="verseText"></p>
      <div class="verse-ref" id="verseRef"></div>

      <div class="controls" id="controlsBar">
        <button type="button" class="btn btn-primary" id="playBtn">朗读经文</button>
        <button type="button" class="btn" id="nextBtn">换一条</button>
        <button type="button" class="btn btn-icon" id="favBtn" aria-label="收藏经文">☆</button>
      </div>
    </section>

    <div class="audio-panel">
      <div class="audio-row">
        <span class="audio-label">朗读音色</span>
        <select class="voice-select" id="voiceSelect" aria-label="选择朗读音色">
          <option value="">正在加载自然人声...</option>
        </select>
      </div>
      <p class="tip" id="voiceTip">已自动优先选择设备里的自然/增强人声（如 Siri 或 Neural 语音）。</p>
    </div>
  </main>

  <script>
    const VERSES = [
      { text: "应当一无挂虑，只要凡事藉着祷告、祈求，和感谢，将你们所要的告诉神。", ref: "腓立比书 4:6" },
      { text: "耶和华是我的牧者，我必不至缺乏。他使我躺卧在青草地上，领我在可安歇的水边。", ref: "诗篇 23:1-2" },
      { text: "你们要休息，要知道我是神；我必在外邦中被尊崇，在遍地上也被尊崇。", ref: "诗篇 46:10" },
      { text: "凡劳苦担重担的人，可以到我这里来，我就使你们得安息。", ref: "马太福音 11:28" },
      { text: "我留下平安给你们，我将我的平安赐给你们。我所赐的，不像世人所赐的。你们心里不要忧愁，也不要胆怯。", ref: "约翰福音 14:27" },
      { text: "你要专心仰赖耶和华，不可倚靠自己的聪明，在你一切所行的事上都要认定他，他必指引你的路。", ref: "箴言 3:5-6" }
    ];

    const STORAGE_KEY_INDEX = "bible_widget_index";
    const STORAGE_KEY_FAVS = "bible_widget_favs";
    const STORAGE_KEY_VOICE = "bible_widget_voice_name";

    const card = document.getElementById("verseCard");
    const zoomHint = document.getElementById("zoomHint");
    const verseText = document.getElementById("verseText");
    const verseRef = document.getElementById("verseRef");
    const playBtn = document.getElementById("playBtn");
    const nextBtn = document.getElementById("nextBtn");
    const favBtn = document.getElementById("favBtn");
    const controlsBar = document.getElementById("controlsBar");
    const voiceSelect = document.getElementById("voiceSelect");
    const voiceTip = document.getElementById("voiceTip");

    let currentIndex = 0;
    let favorites = [];
    let zhVoices = [];
    let isSpeaking = false;

    function safeGet(key, fallback) {
      try {
        const val = localStorage.getItem(key);
        return val ? JSON.parse(val) : fallback;
      } catch (e) {
        return fallback;
      }
    }

    function safeSet(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {}
    }

    function renderVerse() {
      const item = VERSES[currentIndex] || VERSES[0];
      verseText.textContent = item.text;
      verseRef.textContent = "— " + item.ref;

      const isSaved = favorites.includes(item.ref);
      favBtn.textContent = isSaved ? "★" : "☆";
      favBtn.classList.toggle("saved", isSaved);
    }

    // 原地放大 / 缩小切换（不跳转任何外部应用）
    function toggleExpand() {
      const expanded = card.classList.toggle("expanded");
      card.setAttribute("aria-expanded", expanded ? "true" : "false");
      zoomHint.textContent = expanded ? "再点缩小" : "轻触放大";
    }

    card.addEventListener("click", (e) => {
      if (controlsBar.contains(e.target)) return;
      toggleExpand();
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (controlsBar.contains(e.target)) return;
        e.preventDefault();
        toggleExpand();
      }
    });

    // 阻止控制栏点击冒泡，避免误触放大/缩小
    controlsBar.addEventListener("click", (e) => {
      e.stopPropagation();
    });

    // 音质打分：优先选择自然、增强、神经网络和 Siri 中文女声/人声
    function scoreVoice(v) {
      const name = (v.name || "").toLowerCase();
      const lang = (v.lang || "").toLowerCase();
      let score = 0;

      if (lang === "zh-cn" || lang === "cmn-hans-cn") score += 20;
      else if (lang.startsWith("zh")) score += 10;

      if (name.includes("natural") || name.includes("neural") || name.includes("online")) score += 50;
      if (name.includes("premium") || name.includes("enhanced") || name.includes("siri")) score += 45;
      if (name.includes("tingting") || name.includes("yu-shu") || name.includes("meijia") || name.includes("sinji")) score += 25;
      if (name.includes("xiaoxiao") || name.includes("yunxi") || name.includes("xiaoyi")) score += 48;
      if (name.includes("compact")) score -= 20;

      return score;
    }

    function loadVoices() {
      if (!("speechSynthesis" in window)) {
        voiceSelect.innerHTML = "<option value=''>当前浏览器不支持语音</option>";
        voiceTip.textContent = "请使用 Safari 或 Edge/Chrome 打开以获得自然人声朗读。";
        return;
      }

      const all = window.speechSynthesis.getVoices() || [];
      const filtered = all.filter((v) => (v.lang || "").toLowerCase().startsWith("zh"));
      zhVoices = (filtered.length ? filtered : all).sort((a, b) => scoreVoice(b) - scoreVoice(a));

      if (!zhVoices.length) {
        voiceSelect.innerHTML = "<option value=''>未检测到可用语音</option>";
        return;
      }

      const savedName = safeGet(STORAGE_KEY_VOICE, "");
      voiceSelect.innerHTML = "";
      zhVoices.forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v.name;
        opt.textContent = `${v.name} (${v.lang})`;
        voiceSelect.appendChild(opt);
      });

      if (savedName && zhVoices.some((v) => v.name === savedName)) {
        voiceSelect.value = savedName;
      } else {
        voiceSelect.value = zhVoices[0].name;
      }
    }

    voiceSelect.addEventListener("change", () => {
      safeSet(STORAGE_KEY_VOICE, voiceSelect.value);
      if (isSpeaking) stopSpeech();
    });

    function stopSpeech() {
      try {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
      isSpeaking = false;
      playBtn.textContent = "朗读经文";
      playBtn.classList.remove("playing");
    }

    function speakCurrentVerse() {
      if (!("speechSynthesis" in window)) {
        voiceTip.textContent = "当前环境不支持语音朗读。";
        return;
      }

      if (isSpeaking) {
        stopSpeech();
        return;
      }

      const item = VERSES[currentIndex];
      const textToRead = `${item.text}。${item.ref}。`;

      stopSpeech();

      const utter = new SpeechSynthesisUtterance(textToRead);
      const chosen = zhVoices.find((v) => v.name === voiceSelect.
