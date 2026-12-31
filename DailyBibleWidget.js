// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: sync;

/**
 * ============================================================
 *  每日双语圣经 · 免配置自动同步加载器 (v1.3 官方原生模块版)
 *  仓库：https://github.com/Aaronwang5210/daily-bible-widget
 * ============================================================
 */

const REMOTE_URL = "https://raw.githubusercontent.com/Aaronwang5210/daily-bible-widget/main/DailyBibleWidget.js";
const MODULE_NAME = "DailyBibleWidget_remote";
const MODULE_FILE = `${MODULE_NAME}.js`;
const META_FILE = "DailyBibleWidget_meta.json";
const UPDATE_INTERVAL_MS = 6 * 60 * 60 * 1000; // 桌面每 6 小时静默检查一次

async function showAlert(title, message) {
  console.log(`[${title}] ${message}`);
  if (config.runsInWidget) {
    const w = new ListWidget();
    w.setPadding(16, 16, 16, 16);
    const t = w.addText(title);
    t.font = Font.boldSystemFont(13);
    w.addSpacer(6);
    const m = w.addText(message);
    m.font = Font.regularSystemFont(11);
    m.textColor = Color.gray();
    Script.setWidget(w);
  } else {
    const a = new Alert();
    a.title = title;
    a.message = message;
    a.addAction("好的");
    await a.present();
  }
}

async function syncFromGitHub(forceCheck) {
  const fm = FileManager.local();
  const dir = fm.documentsDirectory();
  const modulePath = fm.joinPath(dir, MODULE_FILE);
  const metaPath = fm.joinPath(dir, META_FILE);

  let lastCheck = 0;
  if (fm.fileExists(metaPath)) {
    try {
      const meta = JSON.parse(fm.readString(metaPath));
      lastCheck = meta.lastCheck || 0;
    } catch (e) {}
  }

  const hasLocal = fm.fileExists(modulePath);
  const needCheck = !hasLocal || forceCheck || (Date.now() - lastCheck > UPDATE_INTERVAL_MS);

  if (needCheck) {
    try {
      const req = new Request(`${REMOTE_URL}?t=${Date.now()}`);
      req.timeoutInterval = 8;
      const rawCode = await req.loadString();
      const status = req.response ? req.response.statusCode : 0;
      console.log(`GitHub 响应状态: ${status}, 字符数: ${rawCode ? rawCode.length : 0}`);

      if (rawCode && rawCode.includes("VERSES") && rawCode.includes("buildWidget")) {
        // 将末尾的 await main(); 改为导出模块，交给 Scriptable 原生 importModule 运行
        const moduleCode = rawCode.replace(
          /(await\s+)?main\s*\(\s*\)\s*;?\s*$/,
          "module.exports = { main };\n"
        );
        fm.writeString(modulePath, moduleCode);
        fm.writeString(metaPath, JSON.stringify({ lastCheck: Date.now() }));
        return { ok: true, source: "github" };
      }
      if (!hasLocal) {
        return { ok: false, reason: `HTTP ${status}：下载内容不完整，请确认 GitHub 文件名是 DailyBibleWidget.js 且代码完整。` };
      }
    } catch (err) {
      console.log("同步失败: " + String(err));
      if (!hasLocal) {
        return { ok: false, reason: `网络无法连接到 GitHub：\n${String(err)}` };
      }
    }
  }

  return hasLocal
    ? { ok: true, source: "cache" }
    : { ok: false, reason: "本地没有缓存且网络不可用。" };
}

async function runLoader() {
  try {
    const sync = await syncFromGitHub(!config.runsInWidget);
    if (!sync.ok) {
      await showAlert("同步失败", sync.reason);
      return;
    }

    const remote = importModule(MODULE_NAME);
    if (!remote || typeof remote.main !== "function") {
      await showAlert("模块加载失败", "请确认 GitHub 上的 DailyBibleWidget.js 末尾包含 main() 函数。");
      return;
    }

    await remote.main();
  } catch (err) {
    await showAlert("运行出错", String(err));
  } finally {
    Script.complete();
  }
}

await runLoader();
