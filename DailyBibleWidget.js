// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: book-open;

/**
 * ============================================================
 *  每日双语圣经桌面小组件 · ESV 典藏版 (v2.2 AI温柔女声版)
 *  适用于 iPhone / iPad 的 Scriptable App（免费）
 * ------------------------------------------------------------
 *  核心特性：
 *  1. 译本：中文和合本 (CUV) + 英文 ESV（现代严谨、文学感强）
 *  2. 42节精选经文，涵盖 7 大主题：平安、力量、智慧、感恩、仁爱、盼望、信心
 *  3. 14种多元艺术视觉风格（浅色深色交替），连续14天风格不重样、相邻主题错开
 *  4. 顶部自动显示公历日期 + 星期 + 农历日期（自动适配中英文环境）
 *  5. 大号(Large)小组件专属：新增一句简短温柔的「今日默想 / 祷告」
 *  6. 轻点互动：保持清爽菜单，支持「随机抽经文卡」「按主题抽签」「预览风格」「一键复制」
 *  7. 进阶用法：在桌面长按小组件 → 编辑小组件 → Parameter：
 *     - 留空：每天零点自动按日期切换（推荐）
 *     - 填数字 0~41：固定预览某一天经文与风格
 *     - 填 random：每次刷新随机换一节经文与风格
 * ============================================================
 */

// ==================== 1. 7 大主题定义 ====================
const THEMES = {
  peace:    { zh: "平安", en: "Peace" },
  strength: { zh: "力量", en: "Strength" },
  wisdom:   { zh: "智慧", en: "Wisdom" },
  thanks:   { zh: "感恩", en: "Gratitude" },
  love:     { zh: "仁爱", en: "Love" },
  hope:     { zh: "盼望", en: "Hope" },
  faith:    { zh: "信心", en: "Faith" }
};

// ==================== 2. 14 种多元艺术风格（浅色与深色交替） ====================
const STYLES = {
  sunrise: {
    id: "sunrise",
    name: "晨曦金光",
    enName: "Golden Dawn",
    bgColors: ["#FFF3D6", "#FDE0A6", "#F7B977"],
    textPrimary: "#4A2511",
    textSecondary: "#6E3D1E",
    accent: "#B85612",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.48,
    cardBg: "#FFFFFF",
    cardAlpha: 0.32,
    serifEn: true,
    art: "sunrise"
  },
  starry: {
    id: "starry",
    name: "静谧星空",
    enName: "Starry Night",
    bgColors: ["#0B1026", "#162044", "#24356B"],
    textPrimary: "#F5F7FF",
    textSecondary: "#C5D1F0",
    accent: "#F3D37A",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.14,
    cardBg: "#FFFFFF",
    cardAlpha: 0.08,
    serifEn: true,
    art: "starry"
  },
  inkwash: {
    id: "inkwash",
    name: "水墨江南",
    enName: "Ink Wash",
    bgColors: ["#F6F3EB", "#EAE5D8", "#DDD7C7"],
    textPrimary: "#1F2421",
    textSecondary: "#4B524D",
    accent: "#A63429",
    badgeBg: "#A63429",
    badgeAlpha: 0.12,
    cardBg: "#FFFFFF",
    cardAlpha: 0.36,
    serifEn: true,
    art: "inkwash"
  },
  obsidianGold: {
    id: "obsidianGold",
    name: "暗夜流金",
    enName: "Obsidian Gold",
    bgColors: ["#121215", "#1C1B20", "#262329"],
    textPrimary: "#F6EFE2",
    textSecondary: "#CFC4B0",
    accent: "#DFB86E",
    badgeBg: "#DFB86E",
    badgeAlpha: 0.16,
    cardBg: "#DFB86E",
    cardAlpha: 0.08,
    serifEn: true,
    art: "obsidianGold"
  },
  parchment: {
    id: "parchment",
    name: "复古手卷",
    enName: "Vintage Scroll",
    bgColors: ["#F5EAD6", "#ECD9B9", "#E2C99F"],
    textPrimary: "#3D2B1F",
    textSecondary: "#634A37",
    accent: "#8C4A27",
    badgeBg: "#8C4A27",
    badgeAlpha: 0.12,
    cardBg: "#FFFFFF",
    cardAlpha: 0.28,
    serifEn: true,
    art: "parchment"
  },
  stainedGlass: {
    id: "stainedGlass",
    name: "彩绘圣窗",
    enName: "Stained Glass",
    bgColors: ["#1C1B3A", "#2C2356", "#1F3B5C"],
    textPrimary: "#FFFFFF",
    textSecondary: "#D9E4F5",
    accent: "#F7C862",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.15,
    cardBg: "#FFFFFF",
    cardAlpha: 0.09,
    serifEn: true,
    art: "stainedGlass"
  },
  morandi: {
    id: "morandi",
    name: "莫兰迪极简",
    enName: "Morandi Calm",
    bgColors: ["#E6EAE4", "#DCE2DA", "#CFD7CD"],
    textPrimary: "#2A332D",
    textSecondary: "#4F5D54",
    accent: "#4B6A57",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.56,
    cardBg: "#FFFFFF",
    cardAlpha: 0.42,
    serifEn: false,
    art: "morandi"
  },
  forest: {
    id: "forest",
    name: "森林晨雾",
    enName: "Misty Pines",
    bgColors: ["#112B26", "#1B4239", "#295C4F"],
    textPrimary: "#F0F7F4",
    textSecondary: "#C2DDD3",
    accent: "#A8D5BA",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.14,
    cardBg: "#FFFFFF",
    cardAlpha: 0.09,
    serifEn: false,
    art: "forest"
  },
  blossom: {
    id: "blossom",
    name: "春樱柔光",
    enName: "Spring Blossom",
    bgColors: ["#FFF5F7", "#FCE6EC", "#F6D5DF"],
    textPrimary: "#4A2330",
    textSecondary: "#754354",
    accent: "#B84D6D",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.6,
    cardBg: "#FFFFFF",
    cardAlpha: 0.42,
    serifEn: true,
    art: "blossom"
  },
  ocean: {
    id: "ocean",
    name: "海面微光",
    enName: "Ocean Light",
    bgColors: ["#0E3A5D", "#1A5B82", "#3A86A8"],
    textPrimary: "#FFFFFF",
    textSecondary: "#D6EEF8",
    accent: "#A6E3F5",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.16,
    cardBg: "#FFFFFF",
    cardAlpha: 0.10,
    serifEn: false,
    art: "ocean"
  },
  nordic: {
    id: "nordic",
    name: "北欧几何",
    enName: "Nordic Studio",
    bgColors: ["#F7F5F0", "#EFECE4", "#E8E3D8"],
    textPrimary: "#232629",
    textSecondary: "#52585E",
    accent: "#32627E",
    badgeBg: "#32627E",
    badgeAlpha: 0.12,
    cardBg: "#FFFFFF",
    cardAlpha: 0.48,
    serifEn: false,
    art: "nordic"
  },
  autumn: {
    id: "autumn",
    name: "秋日暖枫",
    enName: "Autumn Warmth",
    bgColors: ["#5E231D", "#8B3A2B", "#C0643C"],
    textPrimary: "#FFF7EE",
    textSecondary: "#F5D9C4",
    accent: "#FAD19B",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.15,
    cardBg: "#FFFFFF",
    cardAlpha: 0.10,
    serifEn: true,
    art: "autumn"
  },
  porcelain: {
    id: "porcelain",
    name: "青花雅韵",
    enName: "Blue Porcelain",
    bgColors: ["#F7FAFD", "#ECF3FA", "#E0EBF6"],
    textPrimary: "#16325B",
    textSecondary: "#3A5A85",
    accent: "#1E56A0",
    badgeBg: "#1E56A0",
    badgeAlpha: 0.1,
    cardBg: "#FFFFFF",
    cardAlpha: 0.45,
    serifEn: true,
    art: "porcelain"
  },
  dusk: {
    id: "dusk",
    name: "暮色晚霞",
    enName: "Twilight Glow",
    bgColors: ["#2D1F4B", "#5B3468", "#B45F74"],
    textPrimary: "#FFF6FA",
    textSecondary: "#EAD2E3",
    accent: "#FFD1A9",
    badgeBg: "#FFFFFF",
    badgeAlpha: 0.16,
    cardBg: "#FFFFFF",
    cardAlpha: 0.10,
    serifEn: true,
    art: "dusk"
  }
};

// ==================== 3. 42 节精选双语经文（和合本 + ESV，7大主题 × 14种浅深交替风格） ====================
const VERSES = [
  // --- 第一轮 (1-14) ---
  {
    style: "sunrise",
    theme: "wisdom",
    zh: "你的话是我脚前的灯，是我路上的光。",
    en: "Your word is a lamp to my feet and a light to my path.",
    refZh: "诗篇 119:105",
    refEn: "Psalm 119:105",
    devotional: "今天不用急着看清十步之外的路，先安静领受照亮脚下这一步的光。"
  },
  {
    style: "starry",
    theme: "hope",
    zh: "诸天述说神的荣耀，穹苍传扬他的手段。",
    en: "The heavens declare the glory of God, and the sky above proclaims his handiwork.",
    refZh: "诗篇 19:1",
    refEn: "Psalm 19:1",
    devotional: "哪怕今天节奏很满，也记得抬头看一眼天空，托住万有的神也在托住你。"
  },
  {
    style: "inkwash",
    theme: "peace",
    zh: "耶和华是我的牧者，我必不至缺乏。他使我躺卧在青草地上，领我在可安歇的水边。",
    en: "The LORD is my shepherd; I shall not want. He leads me beside still waters.",
    refZh: "诗篇 23:1-2",
    refEn: "Psalm 23:1-2",
    devotional: "主啊，求你使我的心从喧嚣里慢下来，在你预备的安歇水边重新得安宁。"
  },
  {
    style: "obsidianGold",
    theme: "strength",
    zh: "你当刚强壮胆！不要惧怕，也不要惊惶，因为你无论往哪里去，耶和华你的神必与你同在。",
    en: "Be strong and courageous. Do not be frightened, for the LORD your God is with you wherever you go.",
    refZh: "约书亚记 1:9",
    refEn: "Joshua 1:9",
    devotional: "勇敢不是没有害怕，而是确信无论走到哪里，你都不是独自面对。"
  },
  {
    style: "parchment",
    theme: "love",
    zh: "爱是恒久忍耐，又有恩慈；爱是不嫉妒，爱是不自夸，不张狂。",
    en: "Love is patient and kind; love does not envy or boast; it is not arrogant.",
    refZh: "哥林多前书 13:4",
    refEn: "1 Corinthians 13:4",
    devotional: "愿我今天在最亲近的人面前，多一份忍耐的倾听，少一句急躁的回击。"
  },
  {
    style: "stainedGlass",
    theme: "love",
    zh: "神爱世人，甚至将他的独生子赐给他们，叫一切信他的，不至灭亡，反得永生。",
    en: "For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.",
    refZh: "约翰福音 3:16",
    refEn: "John 3:16",
    devotional: "你的价值不取决于今天的表现，而是源于那份早已为你舍己的爱。"
  },
  {
    style: "morandi",
    theme: "wisdom",
    zh: "你要专心仰赖耶和华，不可倚靠自己的聪明，在你一切所行的事上都要认定他。",
    en: "Trust in the LORD with all your heart, and do not lean on your own understanding.",
    refZh: "箴言 3:5-6",
    refEn: "Proverbs 3:5-6",
    devotional: "遇到拿不准的决定时，先松开紧握的方向盘，在祷告中交托给更有智慧的主。"
  },
  {
    style: "forest",
    theme: "strength",
    zh: "我靠着那加给我力量的，凡事都能作。",
    en: "I can do all things through him who strengthens me.",
    refZh: "腓立比书 4:13",
    refEn: "Philippians 4:13",
    devotional: "力气不够用的时候，正好是学习倚靠主加添力量的开始。"
  },
  {
    style: "blossom",
    theme: "thanks",
    zh: "喜乐的心，乃是良药；忧伤的灵，使骨枯干。",
    en: "A joyful heart is good medicine, but a crushed spirit dries up the bones.",
    refZh: "箴言 17:22",
    refEn: "Proverbs 17:22",
    devotional: "试着在今天找出三件微小却值得感谢的事，让喜乐悄悄滋润你的心。"
  },
  {
    style: "ocean",
    theme: "peace",
    zh: "我留下平安给你们，我将我的平安赐给你们。你们心里不要忧愁，也不要胆怯。",
    en: "Peace I leave with you; my peace I give to you. Let not your hearts be troubled, neither let them be afraid.",
    refZh: "约翰福音 14:27",
    refEn: "John 14:27",
    devotional: "环境或许仍有风浪，但主所赐的平安如同深海，在心底稳稳托住你。"
  },
  {
    style: "nordic",
    theme: "faith",
    zh: "若有人在基督里，他就是新造的人，旧事已过，都变成新的了。",
    en: "Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.",
    refZh: "哥林多后书 5:17",
    refEn: "2 Corinthians 5:17",
    devotional: "昨天的遗憾不必带进今天，在基督里，每一天都是被更新的起点。"
  },
  {
    style: "autumn",
    theme: "thanks",
    zh: "要常常喜乐，不住地祷告，凡事谢恩。",
    en: "Rejoice always, pray without ceasing, give thanks in all circumstances.",
    refZh: "帖撒罗尼迦前书 5:16-18",
    refEn: "1 Thessalonians 5:16-18",
    devotional: "谢恩不是等所有事都顺利，而是在当下就看见神未曾离开的信实。"
  },
  {
    style: "porcelain",
    theme: "wisdom",
    zh: "敬畏耶和华是智慧的开端，认识至圣者便是聪明。",
    en: "The fear of the LORD is the beginning of wisdom, and the knowledge of the Holy One is insight.",
    refZh: "箴言 9:10",
    refEn: "Proverbs 9:10",
    devotional: "真正的智慧始于谦卑——承认自己有限，并愿意先求问那位全知的神。"
  },
  {
    style: "dusk",
    theme: "hope",
    zh: "但那等候耶和华的，必从新得力。他们必如鹰展翅上腾。",
    en: "But they who wait for the LORD shall renew their strength; they shall mount up with wings like eagles.",
    refZh: "以赛亚书 40:31",
    refEn: "Isaiah 40:31",
    devotional: "等候不是浪费时间，而是让疲惫的心在恩典里重新蓄满升空的风。"
  },

  // --- 第二轮 (15-28) ---
  {
    style: "sunrise",
    theme: "thanks",
    zh: "我们不至消灭，是出于耶和华诸般的慈爱，每早晨这都是新的；你的诚实极其广大。",
    en: "His mercies never come to an end; they are new every morning; great is your faithfulness.",
    refZh: "耶利米哀歌 3:22-23",
    refEn: "Lamentations 3:22-23",
    devotional: "晨光亮起的那一刻，神的怜悯也为你换上了崭新的一页。"
  },
  {
    style: "starry",
    theme: "hope",
    zh: "耶和华说：我知道我向你们所怀的意念，是赐平安的意念，不是降灾祸的意念，要叫你们末后有指望。",
    en: "For I know the plans I have for you, declares the LORD, plans for welfare and not for evil, to give you a future and a hope.",
    refZh: "耶利米书 29:11",
    refEn: "Jeremiah 29:11",
    devotional: "眼前的未知并不代表失控，掌管未来的主正在为你铺设一条有盼望的路。"
  },
  {
    style: "inkwash",
    theme: "peace",
    zh: "你们要休息，要知道我是神！",
    en: "Be still, and know that I am God.",
    refZh: "诗篇 46:10",
    refEn: "Psalm 46:10",
    devotional: "深呼吸，放下手里抓得太紧的担忧——他是神，你不必事事独自扛。"
  },
  {
    style: "obsidianGold",
    theme: "strength",
    zh: "神是我们的避难所，是我们的力量，是我们在患难中随时的帮助。",
    en: "God is our refuge and strength, a very present help in trouble.",
    refZh: "诗篇 46:1",
    refEn: "Psalm 46:1",
    devotional: "避难所不是遥远的地方，只要你转向他，他就是此时此刻随时的帮助。"
  },
  {
    style: "parchment",
    theme: "love",
    zh: "如今常存的有信，有望，有爱，这三样，其中最大的是爱。",
    en: "So now faith, hope, and love abide, these three; but the greatest of these is love.",
    refZh: "哥林多前书 13:13",
    refEn: "1 Corinthians 13:13",
    devotional: "愿我们今天所做的每一件小事，都带着一点点更真实、更温暖的爱。"
  },
  {
    style: "stainedGlass",
    theme: "faith",
    zh: "我们晓得万事都互相效力，叫爱神的人得益处。",
    en: "And we know that for those who love God all things work together for good.",
    refZh: "罗马书 8:28",
    refEn: "Romans 8:28",
    devotional: "那些暂时看不懂的曲折，有一天会在神的手里织成意想不到的祝福。"
  },
  {
    style: "morandi",
    theme: "peace",
    zh: "应当一无挂虑，只要凡事藉着祷告、祈求和感谢，将你们所要的告诉神。",
    en: "Do not be anxious about anything, but in everything by prayer and supplication let your requests be made known to God.",
    refZh: "腓立比书 4:6",
    refEn: "Philippians 4:6",
    devotional: "把脑海里反复打转的挂虑，逐一改写成一句话简短的祷告交给主吧。"
  },
  {
    style: "forest",
    theme: "strength",
    zh: "我要向山举目，我的帮助从何而来？我的帮助从造天地的耶和华而来。",
    en: "I lift up my eyes to the hills. From where does my help come? My help comes from the LORD.",
    refZh: "诗篇 121:1-2",
    refEn: "Psalm 121:1-2",
    devotional: "遇到高山般的难处时，记得把视线抬得比山更高一点。"
  },
  {
    style: "blossom",
    theme: "thanks",
    zh: "耶和华的慈爱永远长存，他的信实直到万代。",
    en: "For the LORD is good; his steadfast love endures forever, and his faithfulness to all generations.",
    refZh: "诗篇 100:5",
    refEn: "Psalm 100:5",
    devotional: "季节会更替，人心会波动，唯独神的慈爱与信实始终如一。"
  },
  {
    style: "ocean",
    theme: "peace",
    zh: "凡劳苦担重担的人，可以到我这里来，我就使你们得安息。",
    en: "Come to me, all who labor and are heavy laden, and I will give you rest.",
    refZh: "马太福音 11:28",
    refEn: "Matthew 11:28",
    devotional: "累了就坦诚地来到主面前，他欢迎的不是完美的你，而是需要休息的你。"
  },
  {
    style: "nordic",
    theme: "wisdom",
    zh: "你要保守你心，胜过保守一切，因为一生的果效，是由心发出。",
    en: "Keep your heart with all vigilance, for from it flow the springs of life.",
    refZh: "箴言 4:23",
    refEn: "Proverbs 4:23",
    devotional: "今天留意自己让什么信息与情绪住进心里，因为内心清澈，脚步才会稳健。"
  },
  {
    style: "autumn",
    theme: "peace",
    zh: "神所赐出人意外的平安，必在基督耶稣里保守你们的心怀意念。",
    en: "And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.",
    refZh: "腓立比书 4:7",
    refEn: "Philippians 4:7",
    devotional: "这种平安不讲道理，它像守卫一样安静地护住你容易焦虑的思绪。"
  },
  {
    style: "porcelain",
    theme: "wisdom",
    zh: "你们中间若有缺少智慧的，应当求那厚赐与众人、也不斥责人的神，主就必赐给他。",
    en: "If any of you lacks wisdom, let him ask God, who gives generously to all without reproach, and it will be given him.",
    refZh: "雅各书 1:5",
    refEn: "James 1:5",
    devotional: "不知道该怎么做时，尽管坦然去求，神乐意慷慨地把智慧赐给寻求的人。"
  },
  {
    style: "dusk",
    theme: "hope",
    zh: "一宿虽然有哭泣，早晨便必欢呼。",
    en: "Weeping may tarry for the night, but joy comes with the morning.",
    refZh: "诗篇 30:5",
    refEn: "Psalm 30:5",
    devotional: "黑夜再长也会过去，天亮以后，欢呼终究会如约而至。"
  },

  // --- 第三轮 (29-42) ---
  {
    style: "sunrise",
    theme: "hope",
    zh: "耶稣又对众人说：“我是世界的光。跟从我的，就不在黑暗里走，必要得着生命的光。”",
    en: "Jesus spoke to them, saying, \"I am the light of the world. Whoever follows me will not walk in darkness, but will have the light of life.\"",
    refZh: "约翰福音 8:12",
    refEn: "John 8:12",
    devotional: "只要转身跟着光走，黑暗就无法决定你的方向。"
  },
  {
    style: "starry",
    theme: "faith",
    zh: "信就是所望之事的实底，是未见之事的确据。",
    en: "Now faith is the assurance of things hoped for, the conviction of things not seen.",
    refZh: "希伯来书 11:1",
    refEn: "Hebrews 11:1",
    devotional: "信心让我们在答案还没有显现之前，就已经能安静地向前迈步。"
  },
  {
    style: "inkwash",
    theme: "faith",
    zh: "他必像一棵树栽在溪水旁，按时候结果子，叶子也不枯干。",
    en: "He is like a tree planted by streams of water that yields its fruit in its season, and its leaf does not wither.",
    refZh: "诗篇 1:3",
    refEn: "Psalm 1:3",
    devotional: "扎根在神的话语里，不必急于求成，到了时候自然会结出丰盛的果子。"
  },
  {
    style: "obsidianGold",
    theme: "strength",
    zh: "耶和华是我的亮光，是我的拯救，我还怕谁呢？",
    en: "The LORD is my light and my salvation; whom shall I fear?",
    refZh: "诗篇 27:1",
    refEn: "Psalm 27:1",
    devotional: "当主成为你心里的亮光，曾经看似巨大的阴影就会悄然退后。"
  },
  {
    style: "parchment",
    theme: "love",
    zh: "我们爱，因为神先爱我们。",
    en: "We love because he first loved us.",
    refZh: "约翰一书 4:19",
    refEn: "1 John 4:19",
    devotional: "爱别人爱不动的时候，先回到被神无条件爱着的那份源头里充电。"
  },
  {
    style: "stainedGlass",
    theme: "strength",
    zh: "我的恩典够你用的，因为我的能力是在人的软弱上显得完全。",
    en: "My grace is sufficient for you, for my power is made perfect in weakness.",
    refZh: "哥林多后书 12:9",
    refEn: "2 Corinthians 12:9",
    devotional: "承认自己的软弱并不可耻，那正是神彰显恩典与大能的窗口。"
  },
  {
    style: "morandi",
    theme: "faith",
    zh: "你们要将一切的忧虑卸给神，因为他顾念你们。",
    en: "Casting all your anxieties on him, because he cares for you.",
    refZh: "彼得前书 5:7",
    refEn: "1 Peter 5:7",
    devotional: "不用假装坚强地背着所有重担，你所经历的每一点难处，他都放在心上。"
  },
  {
    style: "forest",
    theme: "strength",
    zh: "不要害怕，因为我与你同在；不要惊惶，因为我是你的神。我必坚固你，我必帮助你。",
    en: "Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you.",
    refZh: "以赛亚书 41:10",
    refEn: "Isaiah 41:10",
    devotional: "有主与你并肩而行，今天无论遇到什么，你都有足够的力量站立得稳。"
  },
  {
    style: "blossom",
    theme: "love",
    zh: "圣灵所结的果子，就是仁爱、喜乐、和平、忍耐、恩慈、良善、信实、温柔、节制。",
    en: "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.",
    refZh: "加拉太书 5:22-23",
    refEn: "Galatians 5:22-23",
    devotional: "今天只需挑选其中一颗果子——比如“温柔”或“忍耐”，用心活出它。"
  },
  {
    style: "ocean",
    theme: "hope",
    zh: "耶和华必为你争战，你只管静默，不要作声。",
    en: "The LORD will fight for you, and you have only to be silent.",
    refZh: "出埃及记 14:14",
    refEn: "Exodus 14:14",
    devotional: "有些仗不需要靠你的焦虑去拼，静下来信靠主为你开路。"
  },
  {
    style: "nordic",
    theme: "wisdom",
    zh: "凡事都有定期，天下万务都有定时。",
    en: "For everything there is a season, and a time for every matter under heaven.",
    refZh: "传道书 3:1",
    refEn: "Ecclesiastes 3:1",
    devotional: "允许事情有它自己的季节，在播种的日子安心等待收获的时刻。"
  },
  {
    style: "autumn",
    theme: "thanks",
    zh: "这是耶和华所定的日子，我们在其中要高兴欢喜！",
    en: "This is the day that the LORD has made; let us rejoice and be glad in it.",
    refZh: "诗篇 118:24",
    refEn: "Psalm 118:24",
    devotional: "今天不是平平无奇的一天，它是主亲自定下、带着祝福送给你的礼物。"
  },
  {
    style: "porcelain",
    theme: "love",
    zh: "世人哪，耶和华已指示你何为善。他向你所要的是什么呢？只要你行公义，好怜悯，存谦卑的心，与你的神同行。",
    en: "To do justice, and to love kindness, and to walk humbly with your God.",
    refZh: "弥迦书 6:8",
    refEn: "Micah 6:8",
    devotional: "公义、怜悯、谦卑——这三样简单的功课，足以点亮我们平凡的一生。"
  },
  {
    style: "dusk",
    theme: "faith",
    zh: "在人这是不能的，在神凡事都能。",
    en: "With man this is impossible, but with God all things are possible.",
    refZh: "马太福音 19:26",
    refEn: "Matthew 19:26",
    devotional: "当你走到自己能力的尽头时，别忘了神的可能才刚刚开始。"
  }
];

// ==================== 4. 工具函数：日期 / 星期 / 农历 / 颜色 ====================
function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function getFormattedDateInfo(date) {
  const weekdaysZh = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const weekdaysEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const zhDate = `${date.getMonth() + 1}月${date.getDate()}日 ${weekdaysZh[date.getDay()]}`;
  const enDate = `${weekdaysEn[date.getDay()]}, ${monthsEn[date.getMonth()]} ${date.getDate()}`;

  let lunarStr = "";
  try {
    const fmt = new Intl.DateTimeFormat("zh-Hans-u-ca-chinese", {
      month: "long",
      day: "numeric"
    });
    const parts = fmt.formatToParts(date);
    const mPart = parts.find(p => p.type === "month");
    const dPart = parts.find(p => p.type === "day");
    const mVal = mPart ? mPart.value : "";
    const dNum = dPart ? parseInt(dPart.value, 10) : NaN;
    const lunarDays = [
      "", "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
      "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
      "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"
    ];
    if (mVal && !isNaN(dNum) && lunarDays[dNum]) {
      lunarStr = `${mVal}${lunarDays[dNum]}`;
    } else if (mVal && dPart) {
      lunarStr = `${mVal}${dPart.value}`;
    }
  } catch (e) {
    lunarStr = "";
  }

  return { zhDate, enDate, lunarStr };
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function interpolateColors(hexList, t) {
  const n = hexList.length - 1;
  const scaled = Math.max(0, Math.min(1, t)) * n;
  const idx = Math.min(Math.floor(scaled), n - 1);
  const localT = scaled - idx;
  const c1 = hexToRgb(hexList[idx]);
  const c2 = hexToRgb(hexList[idx + 1]);
  return rgbToHex(
    c1.r + (c2.r - c1.r) * localT,
    c1.g + (c2.g - c1.g) * localT,
    c1.b + (c2.b - c1.b) * localT
  );
}

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ==================== 5. 艺术背景绘制引擎 (DrawContext) ====================
function renderBackground(style, width, height, seed) {
  const dc = new DrawContext();
  dc.size = new Size(width, height);
  dc.opaque = true;
  dc.respectScreenScale = true;

  // 丝滑多段渐变底色
  const steps = 90;
  const stripH = height / steps + 1;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    dc.setFillColor(new Color(interpolateColors(style.bgColors, t)));
    dc.fillRect(new Rect(0, i * (height / steps), width, stripH));
  }

  const rand = seededRandom(seed * 97 + 13);

  switch (style.art) {
    case "sunrise": {
      const cx = width * 0.82;
      const cy = height * 0.16;
      [width * 0.45, width * 0.30, width * 0.18].forEach((r, idx) => {
        dc.setFillColor(new Color("#FFFDF5", [0.16, 0.22, 0.32][idx]));
        dc.fillEllipse(new Rect(cx - r, cy - r, r * 2, r * 2));
      });
      const p = new Path();
      p.move(new Point(0, height));
      p.addLine(new Point(0, height * 0.84));
      p.addQuadCurve(new Point(width * 0.52, height * 0.80), new Point(width * 0.24, height * 0.72));
      p.addQuadCurve(new Point(width, height * 0.88), new Point(width * 0.78, height * 0.85));
      p.addLine(new Point(width, height));
      p.closeSubpath();
      dc.setFillColor(new Color("#C86419", 0.12));
      dc.addPath(p);
      dc.fillPath();
      break;
    }

    case "inkwash": {
      [
        { y: 0.74, peak: 0.56, alpha: 0.08 },
        { y: 0.82, peak: 0.68, alpha: 0.13 },
        { y: 0.90, peak: 0.78, alpha: 0.18 }
      ].forEach((l, idx) => {
        const p = new Path();
        p.move(new Point(0, height));
        p.addLine(new Point(0, height * l.y));
        p.addQuadCurve(
          new Point(width * (0.45 + idx * 0.1), height * (l.y + 0.04)),
          new Point(width * (0.2 + idx * 0.12), height * l.peak)
        );
        p.addQuadCurve(
          new Point(width, height * (l.y - 0.02)),
          new Point(width * 0.78, height * (l.peak + 0.08))
        );
        p.addLine(new Point(width, height));
        p.closeSubpath();
        dc.setFillColor(new Color("#2C3531", l.alpha));
        dc.addPath(p);
        dc.fillPath();
      });
      const sealSize = Math.min(width, height) * 0.095;
      const sx = width - sealSize - 18;
      const sy = height - sealSize - 16;
      dc.setFillColor(new Color("#A63429", 0.80));
      const sp = new Path();
      sp.addRoundedRect(new Rect(sx, sy, sealSize, sealSize), 4, 4);
      dc.addPath(sp);
      dc.fillPath();
      dc.setTextColor(new Color("#F6F3EB"));
      dc.setFont(Font.boldSystemFont(sealSize * 0.56));
      dc.setTextAlignedCenter();
      dc.drawTextInRect("恩", new Rect(sx, sy + sealSize * 0.16, sealSize, sealSize));
      break;
    }

    case "starry": {
      for (let i = 0; i < 42; i++) {
        const s = 1.2 + rand() * 2.6;
        dc.setFillColor(new Color("#FFF8DC", 0.25 + rand() * 0.65));
        dc.fillEllipse(new Rect(rand() * width, rand() * height * 0.85, s, s));
      }
      const mx = width - 48;
      const my = 18;
      dc.setFillColor(new Color("#F3D37A", 0.82));
      dc.fillEllipse(new Rect(mx, my, 24, 24));
      dc.setFillColor(new Color("#121A38", 1.0));
      dc.fillEllipse(new Rect(mx + 7, my - 3, 22, 22));
      break;
    }

    case "parchment": {
      dc.setStrokeColor(new Color("#8C4A27", 0.35));
      dc.setLineWidth(1.5);
      dc.strokeRect(new Rect(10, 10, width - 20, height - 20));
      dc.setStrokeColor(new Color("#8C4A27", 0.20));
      dc.setLineWidth(0.8);
      dc.strokeRect(new Rect(15, 15, width - 30, height - 30));
      for (let i = 0; i < 16; i++) {
        const r = 10 + rand() * 32;
        dc.setFillColor(new Color("#8C4A27", 0.03));
        dc.fillEllipse(new Rect(rand() * width, rand() * height, r, r));
      }
      break;
    }

    case "stainedGlass": {
      const jewelColors = ["#F7C862", "#E86A92", "#4CC9F0", "#9B5DE5", "#00BBF9"];
      for (let i = 0; i < 8; i++) {
        const p = new Path();
        const x = rand() * width;
        const y = rand() * height;
        const w = 55 + rand() * 90;
        const h = 55 + rand() * 90;
        p.move(new Point(x, y - h / 2));
        p.addLine(new Point(x + w / 2, y));
        p.addLine(new Point(x, y + h / 2));
        p.addLine(new Point(x - w / 2, y));
        p.closeSubpath();
        dc.setFillColor(new Color(jewelColors[i % jewelColors.length], 0.13));
        dc.addPath(p);
        dc.fillPath();
        dc.setStrokeColor(new Color("#FFFFFF", 0.08));
        dc.setLineWidth(1);
        dc.addPath(p);
        dc.strokePath();
      }
      break;
    }

    case "morandi": {
      dc.setFillColor(new Color("#4B6A57", 0.72));
      dc.fillRect(new Rect(0, 0, 8, height));
      dc.setFillColor(new Color("#FFFFFF", 0.35));
      dc.fillEllipse(new Rect(width * 0.68, -height * 0.25, width * 0.55, width * 0.55));
      break;
    }

    case "forest": {
      dc.setFillColor(new Color("#A8D5BA", 0.10));
      dc.fillEllipse(new Rect(-width * 0.1, -height * 0.2, width * 0.8, height * 0.7));
      const p = new Path();
      p.move(new Point(0, height));
      const peaks = 9;
      for (let i = 0; i <= peaks; i++) {
        const px = (width / peaks) * i;
        const py = i % 2 === 0 ? height * 0.87 : height * (0.75 + (i % 3) * 0.03);
        p.addLine(new Point(px, py));
      }
      p.addLine(new Point(width, height));
      p.closeSubpath();
      dc.setFillColor(new Color("#0A1A17", 0.35));
      dc.addPath(p);
      dc.fillPath();
      break;
    }

    case "ocean": {
      [0.77, 0.84, 0.91].forEach((wo, idx) => {
        const p = new Path();
        p.move(new Point(0, height));
        p.addLine(new Point(0, height * wo));
        p.addCurve(
          new Point(width, height * (wo - 0.02)),
          new Point(width * 0.35, height * (wo - 0.08)),
          new Point(width * 0.68, height * (wo + 0.08))
        );
        p.addLine(new Point(width, height));
        p.closeSubpath();
        dc.setFillColor(new Color("#FFFFFF", 0.08 + idx * 0.05));
        dc.addPath(p);
        dc.fillPath();
      });
      break;
    }

    case "autumn": {
      dc.setFillColor(new Color("#FAD19B", 0.14));
      dc.fillEllipse(new Rect(width * 0.65, height * 0.52, width * 0.5, width * 0.5));
      for (let i = 0; i < 10; i++) {
        const s = 6 + rand() * 14;
        dc.setFillColor(new Color("#FAD19B", 0.12 + rand() * 0.12));
        dc.fillEllipse(new Rect(rand() * width, rand() * height, s, s * 0.65));
      }
      break;
    }

    case "obsidianGold": {
      dc.setFillColor(new Color("#DFB86E", 0.08));
      dc.fillEllipse(new Rect(width * 0.15, -height * 0.4, width * 0.7, height * 0.8));
      const pad = 11;
      const fp = new Path();
      fp.addRoundedRect(new Rect(pad, pad, width - pad * 2, height - pad * 2), 14, 14);
      dc.setStrokeColor(new Color("#DFB86E", 0.45));
      dc.setLineWidth(1.2);
      dc.addPath(fp);
      dc.strokePath();
      break;
    }

    case "blossom": {
      for (let i = 0; i < 16; i++) {
        const w = 7 + rand() * 12;
        dc.setFillColor(new Color("#E07A9A", 0.12 + rand() * 0.16));
        dc.fillEllipse(new Rect(rand() * width, rand() * height, w, w * 0.65));
      }
      dc.setFillColor(new Color("#FFFFFF", 0.45));
      dc.fillEllipse(new Rect(-width * 0.15, height * 0.6, width * 0.5, width * 0.5));
      break;
    }

    case "nordic": {
      dc.setFillColor(new Color("#32627E", 0.12));
      dc.fillEllipse(new Rect(width * 0.62, -height * 0.2, width * 0.52, width * 0.52));
      dc.setFillColor(new Color("#D98E54", 0.15));
      dc.fillEllipse(new Rect(-width * 0.12, height * 0.65, width * 0.36, width * 0.36));
      dc.setStrokeColor(new Color("#232629", 0.08));
      dc.setLineWidth(1.2);
      dc.strokeEllipse(new Rect(width * 0.55, height * 0.45, width * 0.3, width * 0.3));
      break;
    }

    case "dusk": {
      dc.setFillColor(new Color("#FFD1A9", 0.22));
      dc.fillEllipse(new Rect(width * 0.1, height * 0.62, width * 0.8, height * 0.65));
      for (let i = 0; i < 18; i++) {
        const s = 1.5 + rand() * 2;
        dc.setFillColor(new Color("#FFFFFF", 0.35 + rand() * 0.4));
        dc.fillEllipse(new Rect(rand() * width, rand() * height * 0.48, s, s));
      }
      break;
    }

    case "porcelain": {
      const m = 11;
      dc.setStrokeColor(new Color("#1E56A0", 0.32));
      dc.setLineWidth(1.4);
      dc.strokeRect(new Rect(m, m, width - m * 2, height - m * 2));
      const c = 14;
      dc.setStrokeColor(new Color("#1E56A0", 0.65));
      dc.setLineWidth(2.2);
      [
        [m, m, m + c, m, m, m + c],
        [width - m, m, width - m - c, m, width - m, m + c],
        [m, height - m, m + c, height - m, m, height - m - c],
        [width - m, height - m, width - m - c, height - m, width - m, height - m - c]
      ].forEach(([x0, y0, x1, y1, x2, y2]) => {
        const cp = new Path();
        cp.move(new Point(x1, y1));
        cp.addLine(new Point(x0, y0));
        cp.addLine(new Point(x2, y2));
        dc.addPath(cp);
        dc.strokePath();
      });
      break;
    }
  }

  return dc.getImage();
}

// ==================== 6. 构建桌面小组件 UI ====================
function buildWidget(family, verseIndex) {
  const safeIndex = ((verseIndex % VERSES.length) + VERSES.length) % VERSES.length;
  const verse = VERSES[safeIndex];
  const style = STYLES[verse.style] || STYLES.sunrise;
  const theme = THEMES[verse.theme] || THEMES.peace;

  const isSmall = family === "small";
  const isLarge = family === "large" || family === "extraLarge";

  const canvasW = isSmall ? 340 : 680;
  const canvasH = isLarge ? 680 : 340;

  const widget = new ListWidget();
  widget.backgroundImage = renderBackground(style, canvasW, canvasH, safeIndex + 1);

  if (isSmall) {
    widget.setPadding(13, 13, 12, 13);
  } else if (isLarge) {
    widget.setPadding(22, 22, 20, 22);
  } else {
    widget.setPadding(14, 18, 13, 18);
  }

  const today = new Date();
  const dateInfo = getFormattedDateInfo(today);

  // --- 顶部栏：主题 · 风格徽章 + 日期/星期/农历 ---
  const header = widget.addStack();
  header.layoutHorizontally();
  header.centerAlignContent();

  const badge = header.addStack();
  badge.backgroundColor = new Color(style.badgeBg, style.badgeAlpha);
  badge.cornerRadius = 8;
  badge.setPadding(3, 8, 3, 8);
  const badgeStr = isSmall
    ? `${theme.zh} · ${style.name}`
    : `${theme.zh} · ${style.name}`;
  const badgeText = badge.addText(badgeStr);
  badgeText.font = Font.semiboldSystemFont(isSmall ? 9 : 10);
  badgeText.textColor = new Color(style.accent);

  header.addSpacer();

  if (!isSmall) {
    const rightDate = dateInfo.lunarStr
      ? `${dateInfo.zhDate} · ${dateInfo.lunarStr}`
      : `${dateInfo.zhDate} · ${dateInfo.enDate}`;
    const dateLabel = header.addText(rightDate);
    dateLabel.font = Font.mediumSystemFont(10.5);
    dateLabel.textColor = new Color(style.textSecondary, 0.88);
    dateLabel.lineLimit = 1;
    dateLabel.minimumScaleFactor = 0.8;
  }

  widget.addSpacer(isLarge ? 18 : isSmall ? 8 : 9);

  // --- 中文经文（和合本） ---
  const zhLen = verse.zh.length;
  let zhSize = 15;
  if (isSmall) {
    zhSize = zhLen > 28 ? 11.2 : 12.8;
  } else if (isLarge) {
    zhSize = zhLen > 38 ? 18.5 : 21;
  } else {
    zhSize = zhLen > 38 ? 13.2 : 15.2;
  }

  const zhText = widget.addText(verse.zh);
  zhText.font = Font.boldSystemFont(zhSize);
  zhText.textColor = new Color(style.textPrimary);
  zhText.minimumScaleFactor = 0.72;
  zhText.lineLimit = isSmall ? 4 : isLarge ? 5 : 3;

  widget.addSpacer(isLarge ? 12 : isSmall ? 5 : 6);

  // --- 英文经文（ESV） ---
  let enSize = 11;
  if (isSmall) {
    enSize = 9;
  } else if (isLarge) {
    enSize = 14;
  } else {
    enSize = verse.en.length > 98 ? 10 : 11.2;
  }

  const enText = widget.addText(verse.en);
  enText.font = style.serifEn
    ? new Font("Georgia-Italic", enSize)
    : Font.italicSystemFont(enSize);
  enText.textColor = new Color(style.textSecondary, 0.94);
  enText.minimumScaleFactor = 0.72;
  enText.lineLimit = isSmall ? 3 : isLarge ? 5 : 3;

  // --- 大号小组件专属：今日默想 / 祷告卡片 ---
  if (isLarge && verse.devotional) {
    widget.addSpacer(16);
    const card = widget.addStack();
    card.layoutVertically();
    card.backgroundColor = new Color(style.cardBg, style.cardAlpha);
    card.cornerRadius = 12;
    card.setPadding(11, 14, 11, 14);

    const cardTitle = card.addText("今日默想 · Reflection");
    cardTitle.font = Font.semiboldSystemFont(10.5);
    cardTitle.textColor = new Color(style.accent);

    card.addSpacer(4);

    const cardBody = card.addText(verse.devotional);
    cardBody.font = Font.regularSystemFont(12.5);
    cardBody.textColor = new Color(style.textPrimary, 0.92);
    cardBody.lineLimit = 3;
    cardBody.minimumScaleFactor = 0.85;
  }

  widget.addSpacer();

  // --- 底部出处栏 + 英文日期 ---
  const footer = widget.addStack();
  footer.layoutHorizontally();
  footer.centerAlignContent();

  const line = footer.addStack();
  line.backgroundColor = new Color(style.accent, 0.78);
  line.size = new Size(isSmall ? 11 : 16, 2);
  line.cornerRadius = 1;

  footer.addSpacer(6);

  const refStr = isSmall ? verse.refZh : `${verse.refZh}  |  ${verse.refEn} (ESV)`;
  const refText = footer.addText(refStr);
  refText.font = Font.semiboldSystemFont(isSmall ? 9 : 10.5);
  refText.textColor = new Color(style.accent);
  refText.lineLimit = 1;
  refText.minimumScaleFactor = 0.78;

  footer.addSpacer();

  if (!isSmall) {
    const enDateLabel = footer.addText(dateInfo.enDate);
    enDateLabel.font = Font.mediumSystemFont(10);
    enDateLabel.textColor = new Color(style.textSecondary, 0.75);
    footer.addSpacer(8);
  }

  // 右下角小喇叭视觉标识（点击小组件可朗读中英文经文）
  const speakerBadge = footer.addStack();
  speakerBadge.backgroundColor = new Color(style.badgeBg, style.badgeAlpha);
  speakerBadge.cornerRadius = 9;
  speakerBadge.setPadding(2, 6, 2, 6);
  const speakerIcon = speakerBadge.addText("🔊");
  speakerIcon.font = Font.systemFont(isSmall ? 9 : 10);

  // 次日零点后自动刷新
  const nextMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 0, 5, 0);
  widget.refreshAfterDate = nextMidnight;

  return { widget, verse, style, theme };
}

// ==================== 7. 语音朗读与当日切换状态 ====================
const STATE_FILE = "DailyBibleWidget_state.json";

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function loadSavedIndex(todayIndex) {
  try {
    const fm = FileManager.local();
    const path = fm.joinPath(fm.documentsDirectory(), STATE_FILE);
    if (!fm.fileExists(path)) return todayIndex;
    const data = JSON.parse(fm.readString(path));
    // 只有同一天的手动切换才生效，次日零点自动恢复每日轮换
    if (data && data.date === getTodayKey() && typeof data.index === "number") {
      return data.index;
    }
  } catch (e) {}
  return todayIndex;
}

function saveIndexForToday(index) {
  try {
    const fm = FileManager.local();
    const path = fm.joinPath(fm.documentsDirectory(), STATE_FILE);
    fm.writeString(path, JSON.stringify({ date: getTodayKey(), index }));
  } catch (e) {}
}

function clearSavedIndex() {
  try {
    const fm = FileManager.local();
    const path = fm.joinPath(fm.documentsDirectory(), STATE_FILE);
    if (fm.fileExists(path)) fm.remove(path);
  } catch (e) {}
}

const AUDIO_BASE_URL = "https://raw.githubusercontent.com/Aaronwang5210/daily-bible-widget/main/audio";

function getAudioFileName(idx) {
  return `${String(idx).padStart(2, "0")}.mp3`;
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function getAudioBase64(idx) {
  const fileName = getAudioFileName(idx);
  const fm = FileManager.local();
  const cachePath = fm.joinPath(fm.documentsDirectory(), `bible_audio_${fileName}`);

  if (fm.fileExists(cachePath)) {
    const data = fm.read(cachePath);
    if (data) return data.toBase64String();
  }

  try {
    const req = new Request(`${AUDIO_BASE_URL}/${fileName}`);
    req.timeoutInterval = 12;
    const data = await req.load();
    const status = req.response ? req.response.statusCode : 0;
    if (status === 200 && data && data.toBase64String().length > 1000) {
      fm.write(cachePath, data);
      return data.toBase64String();
    }
  } catch (e) {
    console.log("AI音频拉取失败，将回退至系统语音: " + String(e));
  }
  return null;
}

async function speakVerse(verse, idx, style, theme) {
  const b64 = await getAudioBase64(idx);
  if (b64) {
    const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
    background: linear-gradient(155deg, ${style.bgColors.join(", ")});
    color: ${style.textPrimary};
  }
  .card {
    width: 100%;
    max-width: 420px;
    padding: 28px 24px;
    border-radius: 24px;
    background: rgba(255,255,255,0.14);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    box-shadow: 0 12px 32px rgba(0,0,0,0.16);
  }
  .tag {
    display: inline-block;
    font-size: 12px;
    font-weight: 600;
    color: ${style.accent};
    background: rgba(255,255,255,0.22);
    padding: 4px 10px;
    border-radius: 99px;
    margin-bottom: 16px;
  }
  .zh { font-size: 21px; font-weight: 700; line-height: 1.55; margin-bottom: 12px; }
  .en { font-size: 15px; font-style: italic; line-height: 1.55; color: ${style.textSecondary}; margin-bottom: 14px; }
  .ref { font-size: 13px; font-weight: 600; color: ${style.accent}; margin-bottom: 20px; }
  .dev { font-size: 13.5px; line-height: 1.6; padding: 12px 14px; border-radius: 14px; background: rgba(255,255,255,0.12); margin-bottom: 22px; }
  audio { width: 100%; height: 42px; }
  .tip { margin-top: 12px; font-size: 11px; opacity: 0.72; text-align: center; }
</style>
</head>
<body>
  <div class="card">
    <div class="tag">${escapeHtml(theme.zh)} · ${escapeHtml(style.name)} · 温柔女声</div>
    <div class="zh">${escapeHtml(verse.zh)}</div>
    <div class="en">${escapeHtml(verse.en)}</div>
    <div class="ref">${escapeHtml(verse.refZh)}  |  ${escapeHtml(verse.refEn)} (ESV)</div>
    <div class="dev">今日默想：${escapeHtml(verse.devotional)}</div>
    <audio controls autoplay playsinline src="data:audio/mpeg;base64,${b64}"></audio>
    <div class="tip">首次播放后自动缓存在手机，下次离线也能听</div>
  </div>
</body>
</html>`;
    const wv = new WebView();
    await wv.loadHTML(html);
    await wv.present(false);
    return;
  }

  // 若 GitHub 尚未上传 audio/XX.mp3，自动回退至手机系统语音
  try {
    Speech.speak(`${verse.zh}。${verse.refZh}。`);
    Speech.speak(`${verse.en}. ${verse.refEn}.`);
  } catch (e) {
    const err = new Alert();
    err.title = "暂未找到云端音频";
    err.message = `请在 GitHub 仓库的 audio/ 文件夹上传 ${getAudioFileName(idx)} 后即可播放温柔女声。`;
    err.addAction("好的");
    await err.present();
  }
}

// ==================== 8. 主入口：桌面运行 & 语音互动菜单 ====================
async function main() {
  const todayIndex = getDayOfYear(new Date()) - 1;
  const param = (args.widgetParameter || "").trim().toLowerCase();

  let activeIndex = loadSavedIndex(todayIndex);
  if (param === "random") {
    activeIndex = Math.floor(Math.random() * VERSES.length);
  } else if (param !== "" && !isNaN(Number(param))) {
    activeIndex = Math.abs(parseInt(param, 10));
  }

  if (config.runsInWidget) {
    const { widget } = buildWidget(config.widgetFamily || "medium", activeIndex);
    Script.setWidget(widget);
    Script.complete();
    return;
  }

  const safeIdx = ((activeIndex % VERSES.length) + VERSES.length) % VERSES.length;
  const verse = VERSES[safeIdx];
  const style = STYLES[verse.style];
  const theme = THEMES[verse.theme];

  const menu = new Alert();
  menu.title = "每日双语圣经 · ESV";
  menu.message = `主题：${theme.zh} | 风格：${style.name}\n${verse.refZh} · ${verse.refEn}`;
  menu.addAction("🔊 温柔女声朗读（中文 + 英文）");
  menu.addAction("🎲 换一节新经文与风格（同步到桌面）");
  menu.addAction("🎨 预览并切换 14 种背景风格");
  menu.addAction("🏷️ 按主题抽经文（平安/力量/智慧…）");
  menu.addAction("👀 预览大号小组件（含今日默想）");
  menu.addAction("📋 复制中英文经文与默想");
  menu.addAction("🔄 恢复今天默认的每日经文");
  menu.addCancelAction("关闭");

  const choice = await menu.presentSheet();

  if (choice === 0) {
    await speakVerse(verse, safeIdx, style, theme);
  } else if (choice === 1) {
    let randIdx = Math.floor(Math.random() * VERSES.length);
    if (randIdx === safeIdx) randIdx = (randIdx + 1) % VERSES.length;
    saveIndexForToday(randIdx);
    const { widget } = buildWidget("large", randIdx);
    await widget.presentLarge();
  } else if (choice === 2) {
    const styleKeys = Object.keys(STYLES);
    const sMenu = new Alert();
    sMenu.title = "选择背景风格（共 14 种）";
    styleKeys.forEach(k => sMenu.addAction(`${STYLES[k].name} · ${STYLES[k].enName}`));
    sMenu.addCancelAction("返回");
    const sChoice = await sMenu.presentSheet();
    if (sChoice >= 0 && sChoice < styleKeys.length) {
      const targetStyle = styleKeys[sChoice];
      const matches = VERSES.map((v, i) => ({ v, i })).filter(item => item.v.style === targetStyle);
      const picked = matches[Math.floor(Math.random() * matches.length)];
      saveIndexForToday(picked.i);
      const { widget } = buildWidget("large", picked.i);
      await widget.presentLarge();
    }
  } else if (choice === 3) {
    const themeKeys = Object.keys(THEMES);
    const tMenu = new Alert();
    tMenu.title = "选择主题";
    themeKeys.forEach(k => tMenu.addAction(`${THEMES[k].zh} · ${THEMES[k].en}`));
    tMenu.addCancelAction("返回");
    const tChoice = await tMenu.presentSheet();
    if (tChoice >= 0 && tChoice < themeKeys.length) {
      const selectedKey = themeKeys[tChoice];
      const matches = VERSES.map((v, i) => ({ v, i })).filter(item => item.v.theme === selectedKey);
      const picked = matches[Math.floor(Math.random() * matches.length)];
      saveIndexForToday(picked.i);
      const { widget } = buildWidget("large", picked.i);
      await widget.presentLarge();
    }
  } else if (choice === 4) {
    const { widget } = buildWidget("large", safeIdx);
    await widget.presentLarge();
  } else if (choice === 5) {
    Pasteboard.copy(
      `${verse.zh}\n${verse.en}\n—— ${verse.refZh} / ${verse.refEn} (ESV)\n\n默想：${verse.devotional}`
    );
    const done = new Alert();
    done.title = "已复制中英文经文与默想";
    done.addAction("好的");
    await done.present();
  } else if (choice === 6) {
    clearSavedIndex();
    const { widget } = buildWidget("large", todayIndex);
    await widget.presentLarge();
  }

  Script.complete();
}

await main();
