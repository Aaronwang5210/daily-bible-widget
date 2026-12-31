// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: sync;

/**
 * ============================================================
 *  每日双语圣经 · 免配置自动同步加载器（多人分享版）
 * ------------------------------------------------------------
 *  【已完成作者直链绑定】
 *  仓库：https://github.com/Aaronwang5210/daily-bible-widget
 *
 *  【所有人使用方式】
 *  - 不用注册 GitHub、不用上传文件、不用改任何链接！
 *  - 只需把本脚本放进 Scriptable，桌面添加小组件并选中即可
 *  - 只要手机联网，作者在 GitHub 更新后，所有人的手机都会自动同步
 *  - 没网时自动使用本地缓存，照常显示不白屏
 * ============================================================
 */

const REMOTE_URL = "https://raw.githubusercontent.com/Aaronwang5210/daily-bible-widget/main/DailyBibleWidget.js";

const CACHE_FILE = "DailyBibleWidget_cache.js";
const META_FILE = "DailyBibleWidget_meta.json";
const UPDATE_INTERVAL_MS = 6 * 60 * 60 * 1000; // 桌面静默检查间隔：6 小时

function getCacheBustedUrl(baseUrl) {
  const sep = baseUrl.includes("?") ? "&" : "?";
  // 防止 CDN 缓存导致作者刚改完拉不到最新版
  return `${baseUrl}${sep}t=${Date.now()}`;
}

async function fetchLatestCode(forceCheck) {
  const fm = FileManager.local();
  const dir = fm.documentsDirectory();
  const cachePath = fm.joinPath(dir, CACHE_FILE);
  const metaPath = fm.joinPath(dir, META_FILE);

  let lastCheck = 0;
  if (fm.fileExists(metaPath)) {
    try {
      const meta = JSON.parse(fm.readString(metaPath));
      lastCheck = meta.lastCheck || 0;
    } catch (e) {
      lastCheck = 0;
    }
  }

  const hasCache = fm.fileExists(cachePath);
  const needCheck =
    !hasCache ||
    forceCheck ||
    (Date.now() - lastCheck > UPDATE_INTERVAL_MS);

  if (needCheck) {
    try {
      const req = new Request(getCacheBustedUrl(REMOTE_URL));
      req.timeoutInterval = 12;
      req.headers = { "Cache-Control": "no-cache" };
      const code = await req.loadString();

      // 安全校验：确认拿到的是真正的圣经小组件 JS，而不是 404 网页
      if (code && code.includes("VERSES") && code.includes("buildWidget")) {
        fm.writeString(cachePath, code);
        fm.writeString(metaPath, JSON.stringify({ lastCheck: Date.now() }));
        return code;
      }
    } catch (e) {
      // 网络失败或超时时，静默回退到本地已缓存版本
    }
  }

  if (hasCache) {
    return fm.readString(cachePath);
  }
  return null;
}

async function run() {
  // 在 App 内手动点开 / 点桌面小组件时，立即向 GitHub 检查一次最新版
  const forceCheck = !config.runsInWidget;
  const code = await fetchLatestCode(forceCheck);

  if (!code) {
    const w = new ListWidget();
    w.setPadding(16, 16, 16, 16);
    const title = w.addText("尚未连接到云端经文");
    title.font = Font.boldSystemFont(14);
    w.addSpacer(6);
    const tip = w.addText(
      "首次使用需要联网下载最新经文与风格，请确认网络畅通，且 GitHub 仓库中已保存 DailyBibleWidget.js。"
    );
    tip.font = Font.regularSystemFont(12);
    tip.textColor = Color.gray();

    if (config.runsInWidget) {
      Script.setWidget(w);
    } else {
      await w.presentMedium();
    }
    Script.complete();
    return;
  }

  // 安全执行云端代码（支持 DailyBibleWidget.js 末尾的 await main();）
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  const executor = new AsyncFunction(code);
  await executor();
}

await run();
