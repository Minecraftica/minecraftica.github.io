// Minecraftica Exhibition Hall — Interactive Portal Engine (Self-Hosted Three.js 3D Booth)
import { createZoneSim3D } from "./zone-sim-3d.js";

const I18N = {
  zh: {
    skip: "跳转到主要内容",
    "nav.hall": "模组展厅",
    "nav.downloads": "快速下载",
    "nav.collapse": "坍塌展台",
    "nav.zones": "区域展台",
    "nav.compat": "生态兼容",
    "hero.badge_zerodep": "零前置单 JAR · 免装 Kotlin for Forge",
    "hero.badge_versions": "MC 1.20.1 & 1.21.1 实测通过",
    "hero.title": "物理坍塌与空间规则，装进你的方块世界",
    "hero.subtitle":
      "专为高生态版本打造的零前置独立模组：一边是承重求解、偏心倾倒、零指令勘测仪与蓝图一键复原；另一边是方形/球形局部空间规则、重力场与 RGB 氛围调色。放进 mods 文件夹即可开玩。",
    "desk.pick_version": "选择你的游戏版本",
    "mod.collapse.name": "结构物理坍塌引擎",
    "mod.zones.name": "空间区域规则引擎",
    "desk.download_jar": "下载单 JAR",
    "desk.copy_sha": "复制 SHA-256",
    "desk.changelog": "更新日志 ↗",
    "desk.datapack": "示例数据包 ↗",
    "hero.tab1": "高塔倾倒",
    "hero.tab2": "勘测仪 HUD",
    "hero.tab3": "区域 3D 线框",
    "hero.tab4": "内嵌 RGB 调色",
    "ui.enlarge": "放大查看",
    "ui.close": "关闭",
    "fact.deps": "外部前置库",
    "fact.compat": "实测共载 Mod",
    "fact.ui": "内置零指令闭环",
    "collapse.tag": "展台 01 · STRUCTURAL COLLAPSE ENGINE",
    "collapse.heading": "结构物理坍塌互动沙盒",
    "collapse.desc":
      "严格按需启用，不破坏日常生存世界。拖动下方「物理混合光谱」滑条并切断承重柱，直接感受从电影级整体倾倒到强物理碎块飞溅的连续变化。",
    "collapse.sim_title": "交互式高塔坍塌实验台",
    "collapse.btn_sever": "切断西侧承重柱",
    "collapse.btn_reset": "一键蓝图复原",
    "collapse.blend_label": "物理混合光谱 (physics_blend)",
    "collapse.p0": "0.00 纯脚本电影",
    "collapse.p50": "0.50 混合写实",
    "collapse.p72": "0.72 重型巨构",
    "collapse.p100": "1.00 强物理碎裂",
    "collapse.tab_physics": "实景物理坍塌 (3)",
    "collapse.tab_ui": "零指令内置 UI (3)",
    "collapse.f1_t": "结构坍塌勘测仪",
    "collapse.f1_d": "创造栏即拿即用：左键点 A 不破方块、右键点 B、Shift+右键直开控制台，10 秒上手零指令。",
    "collapse.f2_t": "多形态力学与斜坡",
    "collapse.f2_d": "高塔偏心折断、宽体公寓中部饼式塌陷、高架桥 1/8 贴地真斜坡，倒塌后均可自由行走。",
    "collapse.f3_t": "蓝图无损复原",
    "collapse.f3_d": "登记时自动压缩存档原貌，重启存档依旧保留，随时一键还原反复体验不同爆破方案。",
    "zones.tag": "展台 02 · SPATIAL ZONE RULES ENGINE",
    "zones.heading": "空间区域规则与方形/球形规划台",
    "zones.desc":
      "所有区域方块现已默认采用贴合建筑的「方形长方体」范围，并支持一键切换「球形」应对浮空岛与能量罩。内嵌实时 RGB 调色与四层优先级叠栈。",
    "zones.sim_title": "真 3D 空间范围与局部光影模拟台",
    "zones.orbit_hint": "真 3D · 拖拽 360° 旋转",
    "zones.reset_cam": "复位视角",
    "zones.shape_box": "方形 (默认)",
    "zones.shape_sphere": "球形",
    "zones.pr_haven": "L0 安全主城",
    "zones.pr_moon": "L1 低重月球 0.30×",
    "zones.pr_hearth": "L3 暖炉酒馆",
    "zones.pr_study": "L3 秘境书房",
    "zones.half_x": "半宽 X",
    "zones.half_y": "半高 Y",
    "zones.half_z": "半深 Z",
    "zones.radius": "作用半径 R",
    "zones.rgb_label": "氛围雾色",
    "zones.gallery_title": "实机内置界面与 3D 线框 (MC 1.21.1)",
    "zones.gallery_tip": "点击任意画面放大查看",
    "zones.stack_title": "四层确定性优先级叠栈（L0–L3）",
    "zones.l0_t": "硬保护与局部规则",
    "zones.l0_d": "安全主城、禁爆破/禁破坏，自动否决坍塌写入",
    "zones.l1_t": "空间物理与重力场",
    "zones.l1_d": "月球 0.30× 低重或高压区，实时影响坍塌加速度",
    "zones.l2_t": "可扩展第三方模块槽",
    "zones.l2_d": "纯 Java-ABI 扩展与休眠模块无损保留",
    "zones.l3_t": "连续羽化氛围与雾效",
    "zones.l3_d": "RGB 雾色、氛围粒子与跨边界丝滑过渡",
    "compat.tag": "展台 03 · 实测生态兼容与路线图",
    "compat.heading": "主流大包实测共载，零冲突安心开荒",
    "compat.f_all": "全部 (12)",
    "compat.f_render": "渲染与光影",
    "compat.f_physics": "物理与机械",
    "compat.f_perf": "优化与联机",
    "install.title": "30 秒零前置安装步骤",
    "install.s1_t": "核对版本与加载器",
    "install.s1_d": "MC 1.20.1 选用 Forge 47 / NeoForge 47.1（Java 17+）；MC 1.21.1 选用 NeoForge 21.1（Java 21+）。",
    "install.s2_t": "直接放进 mods/ 文件夹",
    "install.s2_d": "客户端与服务端同放单个 JAR，无需安装 Kotlin for Forge 或任何额外前置库。",
    "install.s3_t": "进游戏即刻上手",
    "install.s3_d": "在创造栏拿「结构坍塌勘测仪」或「场景规则控制器 / 领域规则核心」，打开内置界面即可零指令体验。",
    "fronts.title": "三大版本阵地分工",
    "fronts.v1201_t": "黄金整合包兼容阵地",
    "fronts.v1201_d": "零前置单 JAR，长期维护与 VS2 / Create 6 / Embeddium / Oculus 等高生态模组深度兼容。",
    "fronts.v1211_t": "新生代 NeoForge 阵地",
    "fronts.v1211_d": "零前置单 JAR，原生支持 NeoForge 21.1 与全套内置 UI 闭环体验。",
    "fronts.v263_t": "Minecraftica 旗舰主线",
    "fronts.v263_d": "承载自由体素 3D 碎块、自研 Atmosphere 光影、空投舱、泰坦破墙与完整战役生态。",
    "footer.copy": "All Rights Reserved · 个人游玩、公益服与 Modrinth / CurseForge 整合包免费使用",
    "footer.org": "GitHub 组织",
    "footer.issue_c": "坍塌引擎反馈",
    "footer.issue_z": "区域规则反馈",
  },
  en: {
    skip: "Skip to main content",
    "nav.hall": "Mod Exhibition",
    "nav.downloads": "Downloads",
    "nav.collapse": "Collapse Booth",
    "nav.zones": "Zone Rules Booth",
    "nav.compat": "Compatibility",
    "hero.badge_zerodep": "Zero-Dep Single JAR · No Kotlin for Forge",
    "hero.badge_versions": "Verified on MC 1.20.1 & 1.21.1",
    "hero.title": "Structural Collapse & Spatial Rules for Your Block World",
    "hero.subtitle":
      "Drop-in standalone mods built for high-ecosystem Minecraft versions: asymmetric toppling, zero-command surveyor console, and instant blueprint restore — paired with box/sphere spatial rule zones, gravity fields, and an inline RGB mood picker.",
    "desk.pick_version": "Choose Minecraft Version",
    "mod.collapse.name": "Structural Collapse Engine",
    "mod.zones.name": "Spatial Zone Rules Engine",
    "desk.download_jar": "Download JAR",
    "desk.copy_sha": "Copy SHA-256",
    "desk.changelog": "Changelog ↗",
    "desk.datapack": "Datapack ↗",
    "hero.tab1": "Tower Topple",
    "hero.tab2": "Surveyor HUD",
    "hero.tab3": "3D Bounds",
    "hero.tab4": "RGB Picker",
    "ui.enlarge": "Enlarge",
    "ui.close": "Close",
    "fact.deps": "Library Dependencies",
    "fact.compat": "Co-Loaded Mods Tested",
    "fact.ui": "Zero-Command UI Loop",
    "collapse.tag": "BOOTH 01 · STRUCTURAL COLLAPSE ENGINE",
    "collapse.heading": "Interactive Structural Collapse Sandbox",
    "collapse.desc":
      "Strictly opt-in so survival builds stay safe. Drag the Physics Blend spectrum below and sever the west columns to feel the continuum from scripted cinema monoliths to full-physics shattering blocks.",
    "collapse.sim_title": "Live Voxel Tower Topple Lab",
    "collapse.btn_sever": "Sever West Columns",
    "collapse.btn_reset": "Restore Blueprint",
    "collapse.blend_label": "Physics Blend Spectrum (physics_blend)",
    "collapse.p0": "0.00 Scripted Cinema",
    "collapse.p50": "0.50 Balanced Hybrid",
    "collapse.p72": "0.72 Heavy Monolith",
    "collapse.p100": "1.00 Full Shatter",
    "collapse.tab_physics": "Live Collapse Physics (3)",
    "collapse.tab_ui": "Zero-Command Built-In UI (3)",
    "collapse.f1_t": "Collapse Surveyor Tool",
    "collapse.f1_d": "Grab from Creative Tools: Left-click sets A without breaking blocks, Right-click sets B, Shift+Right-click opens the Console.",
    "collapse.f2_t": "Multi-Mode Solver & Ramps",
    "collapse.f2_d": "Slender tower flexural fracture, wide apartment center-bay cave-ins, and walkable 1/8-block resting-slope viaduct ramps.",
    "collapse.f3_t": "Lossless Blueprint Restore",
    "collapse.f3_d": "Compressed original snapshots persist across world restarts so you can restore and replay any demolition cleanly.",
    "zones.tag": "BOOTH 02 · SPATIAL ZONE RULES ENGINE",
    "zones.heading": "Spatial Zone Rules & Box / Sphere Planner",
    "zones.desc":
      "Every zone block now defaults to a room-aligned Box volume with one-click switching to Sphere for floating islands or domes — complete with an inline RGB tint picker and 4-layer priority stack.",
    "zones.sim_title": "True 3D Spatial Bounds & Lighting Lab",
    "zones.orbit_hint": "Real 3D · Drag to Orbit",
    "zones.reset_cam": "Reset View",
    "zones.shape_box": "Box (Default)",
    "zones.shape_sphere": "Sphere",
    "zones.pr_haven": "L0 Safe Haven",
    "zones.pr_moon": "L1 Low-G Moon 0.30×",
    "zones.pr_hearth": "L3 Cozy Hearth",
    "zones.pr_study": "L3 Arcane Study",
    "zones.half_x": "Half X",
    "zones.half_y": "Half Y",
    "zones.half_z": "Half Z",
    "zones.radius": "Radius R",
    "zones.rgb_label": "Fog Tint",
    "zones.gallery_title": "In-Game Config UI & 3D Wireframes (MC 1.21.1)",
    "zones.gallery_tip": "Click any frame to enlarge",
    "zones.stack_title": "Deterministic 4-Layer Priority Stack (L0–L3)",
    "zones.l0_t": "Hard Protection & Game Rules",
    "zones.l0_d": "Safe havens & anti-griefing rules automatically veto collapse writes",
    "zones.l1_t": "Spatial Physics & Gravity Fields",
    "zones.l1_d": "0.30× lunar gravity or heavy arenas modulate topple acceleration live",
    "zones.l2_t": "Addon Module Extension Tier",
    "zones.l2_d": "Pure Java-ABI hooks with lossless dormant module preservation",
    "zones.l3_t": "Feathered Room Mood & Fog",
    "zones.l3_d": "Smoothly feathered RGB ambient fog colors and floating particles",
    "compat.tag": "BOOTH 03 · VERIFIED COMPATIBILITY & ROADMAP",
    "compat.heading": "Tested Side-by-Side With Popular Modpacks",
    "compat.f_all": "All (12)",
    "compat.f_render": "Rendering & Shaders",
    "compat.f_physics": "Physics & Create",
    "compat.f_perf": "Perf & Utility",
    "install.title": "30-Second Zero-Dependency Setup",
    "install.s1_t": "Match Version & Loader",
    "install.s1_d": "MC 1.20.1 uses Forge 47 / NeoForge 47.1 (Java 17+); MC 1.21.1 uses NeoForge 21.1 (Java 21+).",
    "install.s2_t": "Drop Into mods/",
    "install.s2_d": "Place the single JAR on both client and server. No Kotlin for Forge or extra library mods required.",
    "install.s3_t": "Play Without Commands",
    "install.s3_d": "Pick Collapse Surveyor or Scene Zone Controller / Domain Rule Core from Creative and configure everything visually.",
    "fronts.title": "Three Maintenance Fronts",
    "fronts.v1201_t": "Golden Modpack Compat Front",
    "fronts.v1201_d": "Zero-dep single JARs maintained for deep interoperability with VS2, Create 6, Embeddium & Oculus.",
    "fronts.v1211_t": "Modern NeoForge Front",
    "fronts.v1211_d": "Zero-dep single JARs built natively on NeoForge 21.1 with full in-game UI closed loops.",
    "fronts.v263_t": "Minecraftica Flagship Mainline",
    "fronts.v263_d": "Home to free-voxel 3D debris, native Atmosphere shaders, drop pods, titan breaches & campaign systems.",
    "footer.copy": "All Rights Reserved · Free for personal play, servers, and Modrinth / CurseForge modpacks",
    "footer.org": "GitHub Org",
    "footer.issue_c": "Collapse Issues",
    "footer.issue_z": "Zone Rules Issues",
  },
};

const HERO_SHOTS = [
  {
    src: "media/tower-topple.png",
    zh: "高塔偏心倾倒 · MC 1.20.1 24-Mod 实机",
    en: "Tower Topple · MC 1.20.1 24-Mod Live",
  },
  {
    src: "media/surveyor-hud-wireframes.png",
    zh: "结构坍塌勘测仪 · 1:1 投影黑曜石 HUD 铭牌",
    en: "Collapse Surveyor · Pixel-Snapped 2D Obsidian HUD Pills",
  },
  {
    src: "media/zone-world-wireframes.png",
    zh: "空间区域规则 · 3D 线框边界与悬浮铭牌",
    en: "Spatial Zone Rules · 3D Wireframes & Localized Badges",
  },
  {
    src: "media/zone-rgb-picker.png",
    zh: "空间区域规则 · 内嵌实时 RGB 调色器",
    en: "Spatial Zone Rules · Interactive Inline RGB Picker",
  },
];

const COLLAPSE_GALLERY = {
  physics: [
    { src: "media/tower-topple.png", zh: "高塔偏心倾倒与中空折断（MC 1.20.1 24-Mod 实机）", en: "Asymmetric Tower Topple & Mid-Air Fracture (MC 1.20.1)" },
    { src: "media/apartment-cavein.png", zh: "宽体公寓中部饼式塌陷（两侧翼楼保持屹立）", en: "Wide Apartment Center-Bay Pancake Cave-In" },
    { src: "media/viaduct-ramp.png", zh: "高架桥贴地真斜坡与 1/8 碰撞行走代理", en: "Viaduct Grounded Resting-Slope Ramp" },
  ],
  ui: [
    { src: "media/surveyor-hud-wireframes.png", zh: "结构坍塌勘测仪 + 3D 线框与 1:1 投影铭牌", en: "Collapse Surveyor + 3D Wireframes & 2D HUD Pills" },
    { src: "media/console-structures.png", zh: "三标签页控制台：建筑登记与一键演示", en: "3-Tab Console: Structures & One-Click Demos" },
    { src: "media/console-physics-spectrum.png", zh: "区域与物理光谱调参界面（ObsidianSlider）", en: "Zones & Hero Physics Spectrum Tuning" },
  ],
};

const ZONES_GALLERY = [
  { src: "media/zone-world-wireframes.png", zh: "场景规则控制器 & 领域规则核心 3D 线框实机", en: "Zone Controller & Domain Core 3D Wireframes" },
  { src: "media/zone-bounds-ui.png", zh: "空间与边界黑曜石配置界面（自定义滑条 + 形状切换）", en: "Obsidian Bounds Config UI (Custom Sliders & Shape Switch)" },
  { src: "media/zone-rgb-picker.png", zh: "内嵌交互式 RGB 调色器与 6 组精选色块", en: "Interactive Inline RGB Picker & 6 Preset Swatches" },
];

const COMPAT_MODS = [
  { name: "Embeddium 0.3.31", cat: "render", zh: "同步异步区块网格重建交接，动态坍塌体光照与静态区块完全一致。", en: "Synchronized async chunk mesh handoff with chunk-matched block lighting." },
  { name: "Oculus 1.8.0", cat: "render", zh: "完整阴影通道免疫守卫，避免重复渲染透明玻璃与线框错乱。", en: "Shadow-pass guarded renderers prevent duplicate glass & wireframe artifacts." },
  { name: "Valkyrien Skies 2", cat: "physics", zh: "造船厂子空间隔离，物理飞船与载具绝不会被误登记或误触发坍塌。", en: "Shipyard subspace isolation guarantees physics ships are never collapsed." },
  { name: "Create 6.0.8", cat: "physics", zh: "斜坡代理方块自带 create:non_movable 标签，兼容动态结构与 Flywheel。", en: "Slope proxies carry create:non_movable tags; full Flywheel coexistence." },
  { name: "VS Clockwork", cat: "physics", zh: "实测 17-Mod 服务端与 24-Mod 图形端稳定共载，零 Mixin 冲突。", en: "Verified on 17-mod server and 24-mod client profiles with zero Mixin clash." },
  { name: "VS Eureka", cat: "physics", zh: "浮空飞船穿梭区域与坍塌建筑旁无异常物理互相干扰。", en: "Airships navigate beside enrolled structures and zones without interference." },
  { name: "Kelvin 0.5.2", cat: "physics", zh: "与 VS2 物理管线同场运行通过完整坍塌与蓝图复原校验。", en: "Verified clean shutdown and collapse lifecycle alongside VS2/Kelvin." },
  { name: "Zone Rules ↔ Collapse", cat: "physics", zh: "纯 Java-ABI 零依赖软联动：L0 安全主城自动禁塌，L1 低重实时减速倾倒。", en: "Zero-dep Java-ABI bridge: L0 safe havens veto collapses; L1 gravity scales topple speed." },
  { name: "ModernFix 5.28", cat: "perf", zh: "通过动态资源重载与加速启动实机测试，无类加载异常。", en: "Verified clean startup and dynamic resource reload under ModernFix." },
  { name: "FerriteCore 6.0", cat: "perf", zh: "兼容压缩方块状态表，建筑快照捕获与无损复原零偏差。", en: "Compatible with compact block-state tables during snapshot & restore." },
  { name: "Corpse & Curios", cat: "perf", zh: "区域死亡不掉落规则严格尊重其它死亡保管模组事件优先级。", en: "Zone keep-inventory policy respects external death-inventory mods cleanly." },
  { name: "Zero-Dep (No KFF)", cat: "perf", zh: "内部依赖经 ASM 重定位且零拆分包，单 JAR 独立运行，并兼容已装 KFF 的整合包。", en: "Relocated internals run standalone without KFF and coexist cleanly if KFF is installed." },
];

const state = {
  lang: localStorage.getItem("mcica_lang") || "zh",
  mcVersion: "1.20.1",
  manifest: null,
  heroIdx: 0,
  cgalTab: "physics",
  compatFilter: "all",
  lbItems: HERO_SHOTS,
  lbIdx: 0,
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
}

function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { el.hidden = true; }, 2400);
}

function formatMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// ---- Language & Static Copy Hydration ----
function applyLanguage() {
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
  document.title = state.lang === "en"
    ? "Minecraftica — Interactive Minecraft Collapse & Spatial Rules Exhibition"
    : "Minecraftica — 零前置多版本 Minecraft 物理坍塌与空间规则展厅";
  const langBtn = $("#lang-toggle");
  if (langBtn) langBtn.textContent = state.lang === "zh" ? "English" : "中文";
  $$("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (k) el.textContent = t(k);
  });
  renderHeroShot();
  renderDownloadDesk();
  renderCollapseGallery();
  renderZonesGallery();
  renderCompatGrid();
  updateCollapseReadout();
  updateZoneUI();
}

// ---- Release Manifest + Live GitHub Releases API Hydration ----
async function loadManifest() {
  try {
    const res = await fetch("data/releases.json", { cache: "no-store" });
    if (res.ok) state.manifest = await res.json();
  } catch (_) {}
  renderDownloadDesk();
  hydrateFromGitHub();
}

async function hydrateFromGitHub() {
  if (!state.manifest) return;
  const repos = [
    ["collapse", "Minecraftica/structural-collapse"],
    ["zone_rules", "Minecraftica/spatial-zone-rules"],
  ];
  let syncedAny = false;
  await Promise.all(repos.map(async ([key, repo]) => {
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=3`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return;
      const list = await res.json();
      if (!Array.isArray(list) || list.length === 0) return;
      const latest = list[0];
      const target = state.manifest.mods[key];
      target.tag = latest.tag_name || target.tag;
      target.version = target.tag.replace(/^v/, "");
      target.releaseUrl = latest.html_url || target.releaseUrl;
      for (const a of (latest.assets || [])) {
        if (a.name.includes("mc1.20.1") && a.name.endsWith(".jar")) {
          target.assets["1.20.1"].filename = a.name;
          target.assets["1.20.1"].downloadUrl = a.browser_download_url;
          target.assets["1.20.1"].sizeBytes = a.size;
        } else if (a.name.includes("mc1.21.1") && a.name.endsWith(".jar")) {
          target.assets["1.21.1"].filename = a.name;
          target.assets["1.21.1"].downloadUrl = a.browser_download_url;
          target.assets["1.21.1"].sizeBytes = a.size;
        } else if (a.name.includes("1.20.1") && a.name.endsWith(".zip")) {
          target.assets["1.20.1"].datapackUrl = a.browser_download_url;
        } else if (a.name.includes("1.21.1") && a.name.endsWith(".zip")) {
          target.assets["1.21.1"].datapackUrl = a.browser_download_url;
        }
      }
      syncedAny = true;
    } catch (_) {}
  }));
  if (syncedAny) {
    renderDownloadDesk();
    const badge = $("#live-sync-badge");
    if (badge) {
      badge.textContent = state.lang === "en"
        ? `Live GitHub Releases · ${state.manifest.mods.collapse.tag}`
        : `已同步 GitHub 最新版 · ${state.manifest.mods.collapse.tag}`;
    }
  }
}

function renderDownloadDesk() {
  if (!state.manifest) return;
  const mc = state.mcVersion;
  const col = state.manifest.mods.collapse;
  const colA = col.assets[mc];
  const zr = state.manifest.mods.zone_rules;
  const zrA = zr.assets[mc];

  $("#dl-collapse-ver").textContent = col.tag;
  $("#dl-collapse-link").href = colA.downloadUrl;
  $("#rel-collapse-link").href = col.releaseUrl;
  $("#dl-collapse-meta").textContent = state.lang === "en"
    ? `${formatMB(colA.sizeBytes)} · ${colA.java} · Surveyor & Console`
    : `${formatMB(colA.sizeBytes)} · ${colA.java} · 勘测仪与控制台`;

  $("#dl-zones-ver").textContent = zr.tag;
  $("#dl-zones-link").href = zrA.downloadUrl;
  $("#dl-zones-dp").href = zrA.datapackUrl || zr.releaseUrl;
  $("#dl-zones-meta").textContent = state.lang === "en"
    ? `${formatMB(zrA.sizeBytes)} · ${zrA.java} · Box/Sphere + RGB`
    : `${formatMB(zrA.sizeBytes)} · ${zrA.java} · 方形默认 + RGB 调色`;
}

async function copySha(modKey) {
  if (!state.manifest) return;
  const asset = state.manifest.mods[modKey].assets[state.mcVersion];
  if (!asset || !asset.sha256) return;
  try {
    await navigator.clipboard.writeText(asset.sha256);
    showToast(state.lang === "en" ? `Copied SHA-256: ${asset.sha256.slice(0, 14)}…` : `已复制 SHA-256：${asset.sha256.slice(0, 14)}…`);
  } catch (_) {
    showToast(`SHA-256: ${asset.sha256.slice(0, 20)}…`);
  }
}

// ---- Hero Vitrine & Galleries & Lightbox ----
function renderHeroShot() {
  const shot = HERO_SHOTS[state.heroIdx];
  const img = $("#hero-main-img");
  const title = $("#hero-shot-title");
  if (img) {
    img.src = shot.src;
    img.alt = state.lang === "en" ? shot.en : shot.zh;
  }
  if (title) title.textContent = state.lang === "en" ? shot.en : shot.zh;
  $$("[data-hero-idx]").forEach((btn) => {
    const active = Number(btn.dataset.heroIdx) === state.heroIdx;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function renderGalleryInto(container, items) {
  if (!container) return;
  container.innerHTML = "";
  items.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gal-tile";
    const label = state.lang === "en" ? item.en : item.zh;
    btn.setAttribute("aria-label", label);
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = label;
    img.width = 1280;
    img.height = 720;
    img.loading = "lazy";
    btn.appendChild(img);
    btn.addEventListener("click", () => openLightbox(items, idx));
    container.appendChild(btn);
  });
}

function renderCollapseGallery() {
  renderGalleryInto($("#collapse-gallery"), COLLAPSE_GALLERY[state.cgalTab]);
}

function renderZonesGallery() {
  renderGalleryInto($("#zones-gallery"), ZONES_GALLERY);
}

function openLightbox(items, idx) {
  state.lbItems = items;
  state.lbIdx = idx;
  updateLightbox();
  $("#lightbox").hidden = false;
  $("#lb-close").focus();
}

function updateLightbox() {
  const item = state.lbItems[state.lbIdx];
  if (!item) return;
  const label = state.lang === "en" ? item.en : item.zh;
  $("#lightbox-img").src = item.src;
  $("#lightbox-img").alt = label;
  $("#lightbox-caption").textContent = label;
}

function closeLightbox() {
  $("#lightbox").hidden = true;
}

// ---- Compatibility Grid ----
function renderCompatGrid() {
  const grid = $("#compat-grid");
  if (!grid) return;
  const items = state.compatFilter === "all"
    ? COMPAT_MODS
    : COMPAT_MODS.filter((m) => m.cat === state.compatFilter);
  grid.innerHTML = "";
  for (const mod of items) {
    const card = document.createElement("article");
    card.className = "compat-card";
    card.innerHTML = `
      <div class="compat-top">
        <strong>${mod.name}</strong>
        <span class="compat-state">PASS</span>
      </div>
      <p>${state.lang === "en" ? mod.en : mod.zh}</p>
    `;
    grid.appendChild(card);
  }
}

// =========================================================================
// INTERACTIVE BOOTH 01: STRUCTURAL COLLAPSE VOXEL TOWER SANDBOX (<canvas>)
// =========================================================================
const collapseSim = {
  blend: 0.50,
  phase: "STANDING", // STANDING | WARNING | TOPPLING | RUINS | RESTORING
  t: 0,
  blocks: [],
  dust: [],
  severed: false,
};

function buildTowerBlocks() {
  const blocks = [];
  const cols = 6;
  const rows = 9;
  const bs = 25;
  const originX = 152;
  const groundY = 328;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Ground floor: pillars at c=0,1 and c=4,5 (open archway in middle)
      if (r === 0 && (c === 2 || c === 3)) continue;
      const isWestPillar = r <= 1 && c <= 1;
      const isWindow = r > 1 && r < rows - 1 && (c === 1 || c === 4) && r % 2 === 0;
      const isRoof = r === rows - 1;
      const hx = originX + c * bs;
      const hy = groundY - (r + 1) * bs;
      blocks.push({
        c, r, bs,
        hx, hy,
        x: hx, y: hy,
        vx: 0, vy: 0,
        rot: 0, vrot: 0,
        isWestPillar,
        kind: isRoof ? "roof" : isWindow ? "glass" : r <= 1 ? "pillar" : "wall",
        gone: false,
        chunk: r >= 5 ? 1 : 0, // Upper half can fracture mid-air!
      });
    }
  }
  collapseSim.blocks = blocks;
  collapseSim.dust = [];
  collapseSim.phase = "STANDING";
  collapseSim.t = 0;
  collapseSim.severed = false;
  updateCollapsePhasePill();
}

function updateCollapsePhasePill() {
  const pill = $("#collapse-phase-pill");
  if (!pill) return;
  const labels = {
    STANDING: state.lang === "en" ? "STANDING · Intact" : "STANDING · 完整",
    WARNING: state.lang === "en" ? "WARNING · Tremor" : "WARNING · 承重预警",
    TOPPLING: state.lang === "en" ? "TOPPLING · Falling" : "TOPPLING · 倾倒中",
    RUINS: state.lang === "en" ? "COLLAPSED · Ruins" : "COLLAPSED · 已坍塌",
    RESTORING: state.lang === "en" ? "RESTORING · Blueprint" : "RESTORING · 蓝图复原",
  };
  pill.textContent = labels[collapseSim.phase] || collapseSim.phase;
  pill.className = "status-pill " + (
    collapseSim.phase === "STANDING" ? "status-emerald"
      : collapseSim.phase === "RESTORING" ? "status-sky" : "status-amber"
  );
}

function updateCollapseReadout() {
  const b = collapseSim.blend;
  const out = $("#blend-readout");
  const hint = $("#blend-behavior-hint");
  let bandZh, bandEn, hintZh, hintEn;
  if (b < 0.25) {
    bandZh = "纯脚本电影"; bandEn = "Scripted Cinema";
    hintZh = "整体刚体巨构平滑倾倒，轮廓可控、节奏克制，适合过场剧情与地标定向倒塌。";
    hintEn = "Smooth rigid-body monolith topple with tightly controlled cinematic framing.";
  } else if (b < 0.65) {
    bandZh = "混合写实"; bandEn = "Balanced Hybrid";
    hintZh = "平衡整体巨构惯性与中空折断碎块，倒塌后生成 90° 可探索废墟与经典碎石堆。";
    hintEn = "Balances cohesive monolith weight with mid-air flexural fracture and explorable 90° ruins.";
  } else if (b < 0.85) {
    bandZh = "重型巨构"; bandEn = "Heavy Monolith";
    hintZh = "强化冲击惯性与腰部剪切断裂，上下两段分体错位砸地并伴随显著烟尘。";
    hintEn = "Stronger momentum and waist-level flexural shearing into multi-chunk impact ruins.";
  } else {
    bandZh = "强物理碎裂"; bandEn = "Full Physics Shatter";
    hintZh = "剧烈爆破冲击与高能自由碎块散射弹跳，每一块建材独立翻滚落定满地废墟。";
    hintEn = "High-energy blast jolt with individual tumbling and bouncing debris blocks across the ground.";
  }
  if (out) out.textContent = `${b.toFixed(2)} · ${state.lang === "en" ? bandEn : bandZh}`;
  if (hint) hint.textContent = state.lang === "en" ? hintEn : hintZh;
  $$("[data-blend]").forEach((btn) => {
    btn.classList.toggle("is-active", Math.abs(Number(btn.dataset.blend) / 100 - b) < 0.03);
  });
}

function severTower() {
  if (collapseSim.phase === "WARNING" || collapseSim.phase === "TOPPLING") return;
  if (collapseSim.phase === "RUINS") buildTowerBlocks();
  collapseSim.phase = "WARNING";
  collapseSim.t = 0;
  collapseSim.severed = true;
  for (const bl of collapseSim.blocks) {
    if (bl.isWestPillar) {
      bl.gone = true;
      for (let i = 0; i < 4; i++) {
        collapseSim.dust.push({
          x: bl.hx + 11, y: bl.hy + 11,
          vx: (Math.random() - 0.5) * 2.8,
          vy: -Math.random() * 2.2 - 0.5,
          r: 4 + Math.random() * 6,
          a: 0.85,
        });
      }
    }
  }
  updateCollapsePhasePill();
}

function restoreTower() {
  if (collapseSim.phase === "STANDING") return;
  collapseSim.phase = "RESTORING";
  collapseSim.t = 0;
  for (const bl of collapseSim.blocks) bl.gone = false;
  updateCollapsePhasePill();
}

function stepCollapseSim() {
  const groundY = 328;
  const pivotX = 152 + 5.2 * 25; // East pivot foot!
  const pivotY = groundY;
  const b = collapseSim.blend;

  if (collapseSim.phase === "WARNING") {
    collapseSim.t += 1;
    const prog = collapseSim.t / 28;
    const lean = -0.055 * prog;
    const settle = 2.6 * prog;
    const jitter = Math.sin(collapseSim.t * 1.4) * (0.6 + b * 1.2);
    for (const bl of collapseSim.blocks) {
      if (bl.gone) continue;
      const dx = bl.hx - pivotX;
      const dy = bl.hy - pivotY;
      const cos = Math.cos(lean), sin = Math.sin(lean);
      bl.x = pivotX + dx * cos - dy * sin + jitter;
      bl.y = pivotY + dx * sin + dy * cos + settle;
      bl.rot = lean;
    }
    if (collapseSim.t >= 28) {
      collapseSim.phase = "TOPPLING";
      collapseSim.t = 0;
      for (const bl of collapseSim.blocks) {
        if (bl.gone) continue;
        // Higher blend -> stronger individual scatter velocity; low blend -> cohesive rigid fall
        const scatter = b > 0.25 ? (b - 0.2) : 0;
        const heightFactor = (bl.r + 1) / 9;
        bl.vx = (1.6 + heightFactor * 2.4) * (0.7 + b * 0.65) + (Math.random() - 0.35) * scatter * 3.8;
        bl.vy = -0.5 * scatter * Math.random() * 2.5;
        bl.vrot = (0.025 + heightFactor * 0.03) * (0.8 + b * 1.4) + (Math.random() - 0.5) * scatter * 0.14;
      }
      updateCollapsePhasePill();
    }
  } else if (collapseSim.phase === "TOPPLING") {
    collapseSim.t += 1;
    let movingCount = 0;
    if (b < 0.35) {
      // Cohesive rigid-body tipping rotation around east pivot!
      const maxAng = Math.PI * 0.485;
      const ang = Math.min(maxAng, 0.055 + Math.pow(collapseSim.t / 38, 2.05) * maxAng);
      const cos = Math.cos(ang), sin = Math.sin(ang);
      for (const bl of collapseSim.blocks) {
        if (bl.gone) continue;
        const dx = bl.hx - pivotX;
        const dy = bl.hy - pivotY;
        bl.x = pivotX + dx * cos - dy * sin;
        bl.y = Math.min(groundY - bl.bs, pivotY + dx * sin + dy * cos);
        bl.rot = ang;
      }
      if (ang < maxAng - 0.005) {
        movingCount = 1;
      } else {
        for (let i = 0; i < 16; i++) {
          collapseSim.dust.push({
            x: pivotX + 40 + Math.random() * 170,
            y: groundY - 4,
            vx: (Math.random() - 0.5) * 3.2,
            vy: -Math.random() * 2.4 - 0.6,
            r: 5 + Math.random() * 9,
            a: 0.78,
          });
        }
      }
    } else {
      // Hybrid / Heavy Monolith / Full Physics Shatter with bounce & friction
      const grav = 0.24 + b * 0.14;
      const restitution = 0.14 + b * 0.30;
      const cohesion = Math.max(0, 1 - (b - 0.35) / 0.65);
      for (const bl of collapseSim.blocks) {
        if (bl.gone) continue;
        if (collapseSim.t < 18 && cohesion > 0.2) {
          // Early cohesive tilt before flexural fracture
          const ang = (collapseSim.t / 18) * 0.42 * (bl.chunk === 1 ? 1.12 : 0.92);
          const cos = Math.cos(ang), sin = Math.sin(ang);
          const dx = bl.hx - pivotX;
          const dy = bl.hy - pivotY;
          bl.x = pivotX + dx * cos - dy * sin + (bl.chunk * 4 * (1 - cohesion));
          bl.y = Math.min(groundY - bl.bs, pivotY + dx * sin + dy * cos);
          bl.rot = ang;
          movingCount++;
          continue;
        }
        bl.vy += grav;
        bl.x += bl.vx;
        bl.y += bl.vy;
        bl.rot += bl.vrot;
        const floorY = groundY - bl.bs - (bl.r % 2) * (1 - b) * 6;
        if (bl.y >= floorY) {
          bl.y = floorY;
          if (Math.abs(bl.vy) > 1.3) {
            bl.vy = -bl.vy * restitution;
            bl.vx *= 0.74;
            bl.vrot *= 0.68;
            if (Math.random() < 0.35) {
              collapseSim.dust.push({
                x: bl.x + 11, y: groundY - 2,
                vx: (Math.random() - 0.5) * 2.4,
                vy: -Math.random() * 1.8 - 0.4,
                r: 4 + Math.random() * 7,
                a: 0.68,
              });
            }
          } else {
            bl.vy = 0;
            bl.vx *= 0.78;
            bl.vrot *= 0.65;
          }
        }
        bl.x = Math.max(24, Math.min(556, bl.x));
        if (Math.abs(bl.vx) > 0.35 || Math.abs(bl.vy) > 0.35) movingCount++;
      }
    }
    if (movingCount === 0 || collapseSim.t > 78) {
      collapseSim.phase = "RUINS";
      updateCollapsePhasePill();
    }
  } else if (collapseSim.phase === "RESTORING") {
    collapseSim.t += 1;
    let remaining = 0;
    for (const bl of collapseSim.blocks) {
      bl.x += (bl.hx - bl.x) * 0.22;
      bl.y += (bl.hy - bl.y) * 0.22;
      bl.rot *= 0.78;
      if (Math.abs(bl.hx - bl.x) > 0.6 || Math.abs(bl.hy - bl.y) > 0.6) remaining++;
    }
    if (remaining === 0 || collapseSim.t > 32) {
      buildTowerBlocks();
    }
  }

  for (let i = collapseSim.dust.length - 1; i >= 0; i--) {
    const d = collapseSim.dust[i];
    d.x += d.vx;
    d.y += d.vy;
    d.vy *= 0.96;
    d.r += 0.22;
    d.a -= 0.022;
    if (d.a <= 0) collapseSim.dust.splice(i, 1);
  }
}

function drawCollapseCanvas() {
  const canvas = $("#collapse-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const groundY = 328;

  // Bright daylight sky + blueprint grid
  const sky = ctx.createLinearGradient(0, 0, 0, groundY);
  sky.addColorStop(0, "#D6EEFC");
  sky.addColorStop(1, "#F3FAFE");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, groundY);

  ctx.strokeStyle = "rgba(2, 132, 199, 0.11)";
  ctx.lineWidth = 1;
  for (let x = 22; x < W; x += 22) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, groundY); ctx.stroke();
  }
  for (let y = 22; y < groundY; y += 22) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Sunlit clouds
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillRect(52, 34, 68, 16); ctx.fillRect(66, 24, 36, 12);
  ctx.fillRect(438, 46, 86, 16); ctx.fillRect(458, 36, 44, 12);

  // Minecraft grass & dirt floor
  ctx.fillStyle = "#59B34F";
  ctx.fillRect(0, groundY, W, 12);
  ctx.fillStyle = "#9E7047";
  ctx.fillRect(0, groundY + 12, W, H - groundY - 12);
  ctx.fillStyle = "#182229";
  ctx.fillRect(0, groundY, W, 2);

  // Blueprint ghost outline when fallen
  if (collapseSim.phase !== "STANDING") {
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "rgba(29, 154, 92, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(152, groundY - 9 * 25, 6 * 25, 9 * 25);
    ctx.restore();
  }

  // Blocks
  for (const bl of collapseSim.blocks) {
    if (bl.gone) continue;
    ctx.save();
    ctx.translate(bl.x + bl.bs / 2, bl.y + bl.bs / 2);
    ctx.rotate(bl.rot);
    const half = bl.bs / 2;
    let fill = "#CBD5E1";
    if (bl.kind === "pillar") fill = "#94A3B8";
    else if (bl.kind === "roof") fill = "#475569";
    else if (bl.kind === "glass") fill = "#7DD3FC";
    ctx.fillStyle = fill;
    ctx.fillRect(-half, -half, bl.bs, bl.bs);
    // Crisp top bevel highlight
    ctx.fillStyle = "rgba(255,255,255,0.34)";
    ctx.fillRect(-half, -half, bl.bs, 4);
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-half + 0.5, -half + 0.5, bl.bs - 1, bl.bs - 1);
    ctx.restore();
  }

  // Dust puffs
  for (const d of collapseSim.dust) {
    ctx.fillStyle = `rgba(226, 220, 205, ${Math.max(0, d.a)})`;
    ctx.fillRect(d.x - d.r / 2, d.y - d.r / 2, d.r, d.r);
  }

  // Corner surveyor HUD pill inside canvas
  const pillText = collapseSim.phase === "STANDING"
    ? "tower_alpha · 980 · STANDING"
    : `physics_blend = ${collapseSim.blend.toFixed(2)}`;
  ctx.font = "700 12px 'JetBrains Mono', Consolas, monospace";
  const tw = ctx.measureText(pillText).width;
  ctx.fillStyle = "rgba(24, 34, 41, 0.88)";
  ctx.fillRect(14, 14, tw + 22, 24);
  ctx.fillStyle = "#F59E0B";
  ctx.fillRect(14, 14, 4, 24);
  ctx.fillStyle = "#F8FAFC";
  ctx.fillText(pillText, 26, 30);
}

// =========================================================================
// INTERACTIVE BOOTH 02: TRUE 3D WEBGL SPATIAL ZONE SIMULATOR (zone-sim-3d.js)
// =========================================================================
const ZONE_SWATCHES = ["#754D2B", "#2E6A75", "#3B82F6", "#2D7D5B", "#5A8CB4", "#D97706"];

const ZONE_PRESETS = {
  safe_haven: {
    rgb: "#2D7D5B",
    actionZh: "引爆 TNT 测试",
    actionEn: "Test TNT Blast",
    zh: "L0 安全主城 → 框内 TNT 被 3D 护盾拦截（0 伤害），框外 TNT 实炸飞木箱；拖大「半宽 X」把外面那颗也护住！",
    en: "L0 Safe Haven → In-zone TNT is shielded (0 dmg) while outer TNT scatters crates; widen Half X to shield both!",
  },
  moon_gravity: {
    rgb: "#3B82F6",
    actionZh: "月球低重起跳",
    actionEn: "Lunar Jump!",
    zh: "L1 低重月球 0.30× → 仅覆盖到的方块与小人失重浮空，框外照常 1.0× 躺平地面；试试拖大范围或切换「方形/球形」观察四角掉落！",
    en: "L1 Low-G Moon 0.30× → Only blocks inside the zone float while outside blocks stay grounded; toggle Box/Sphere to watch corners drop!",
  },
  cozy_hearth: {
    rgb: "#D97706",
    actionZh: "切换光影氛围色",
    actionEn: "Cycle Mood Tint",
    zh: "L3 暖炉酒馆 → 真局部空间光影结界：框内切入暖金壁炉暮光并点亮覆盖到的路灯，框外保持清透日光！拖动范围把外围路灯也扫亮！",
    en: "L3 Cozy Hearth → Localized spatial lighting: twilight amber glow & lit lanterns strictly inside the zone, crisp daylight outside!",
  },
  arcane_study: {
    rgb: "#2E6A75",
    actionZh: "切换光影氛围色",
    actionEn: "Cycle Mood Tint",
    zh: "L3 秘境书房 → 框内体积幽光、点亮路灯与 3D 环绕发光符文，框外原态日光；点下方色块或自由取色器实时染改局部光影！",
    en: "L3 Arcane Study → Localized RGB volumetric mist, lit lamps & 3D orbiting rune crystals strictly clipped to zone bounds!",
  },
};

const zone3d = createZoneSim3D({
  canvas: $("#zone-canvas"),
  hudPillEl: $("#zone-hud-pill"),
  calloutPrimaryEl: $("#zone-callout-pill"),
  calloutSecondaryEl: $("#zone-callout-secondary"),
  resetBtnEl: $("#btn-zone-reset-cam"),
  getLang: () => state.lang,
});
const zoneSim = zone3d ? zone3d.sim : { shape: "box", hx: 12, hy: 8, hz: 12, r: 14, preset: "safe_haven", rgb: "#2D7D5B" };
window.__mcicaZone3d = zone3d;

function updateZoneUI() {
  const isBox = zoneSim.shape === "box";
  $("#zone-box-controls").classList.toggle("is-hidden", !isBox);
  $("#zone-sphere-controls").classList.toggle("is-hidden", isBox);
  $("#val-hx").textContent = `${zoneSim.hx}m`;
  $("#val-hy").textContent = `${zoneSim.hy}m`;
  $("#val-hz").textContent = `${zoneSim.hz}m`;
  $("#val-r").textContent = `${zoneSim.r}m`;
  $("#zone-hex-readout").textContent = zoneSim.rgb.toUpperCase();
  const colInput = $("#zone-color-input");
  if (colInput && colInput.value.toLowerCase() !== zoneSim.rgb.toLowerCase()) {
    colInput.value = zoneSim.rgb;
  }

  const pill = $("#zone-volume-pill");
  if (pill) {
    pill.textContent = isBox
      ? (state.lang === "en" ? `${zoneSim.hx * 2} × ${zoneSim.hy * 2} × ${zoneSim.hz * 2} blocks` : `${zoneSim.hx * 2} × ${zoneSim.hy * 2} × ${zoneSim.hz * 2} 格`)
      : (state.lang === "en" ? `Sphere R = ${zoneSim.r}m` : `球形半径 ${zoneSim.r}m`);
  }

  const pr = ZONE_PRESETS[zoneSim.preset] || ZONE_PRESETS.safe_haven;
  const actBtn = $("#btn-zone-action");
  if (actBtn) {
    actBtn.textContent = state.lang === "en" ? pr.actionEn : pr.actionZh;
  }

  $$("[data-shape]").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.shape === zoneSim.shape));
  $$("[data-zpreset]").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.zpreset === zoneSim.preset));
  $$("[data-rgb]").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.rgb.toLowerCase() === zoneSim.rgb.toLowerCase()));

  const syn = $("#zone-synergy-banner");
  if (syn) {
    const prefix = state.lang === "en" ? "Live Synergy: " : "互动提示：";
    syn.innerHTML = `<strong>${prefix}</strong><span>${state.lang === "en" ? pr.en : pr.zh}</span>`;
  }
}

function triggerZonePresetAction() {
  if (zone3d) {
    zone3d.triggerPresetAction(ZONE_SWATCHES);
    updateZoneUI();
    if (prefersReducedMotion) zone3d.stepAndRender();
  }
}

function drawZoneCanvas() {
  if (zone3d) zone3d.stepAndRender();
}

// ---- Animation Loop ----
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function tickFrame() {
  stepCollapseSim();
  drawCollapseCanvas();
  drawZoneCanvas();
  if (!prefersReducedMotion) requestAnimationFrame(tickFrame);
}

// ---- Wire Event Listeners ----
function bindEvents() {
  $("#lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem("mcica_lang", state.lang);
    applyLanguage();
  });

  $$("[data-mc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mcVersion = btn.dataset.mc;
      $$("[data-mc]").forEach((b) => {
        const active = b.dataset.mc === state.mcVersion;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderDownloadDesk();
    });
  });

  $("#copy-collapse-sha").addEventListener("click", () => copySha("collapse"));
  $("#copy-zones-sha").addEventListener("click", () => copySha("zone_rules"));

  $$("[data-hero-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.heroIdx = Number(btn.dataset.heroIdx);
      renderHeroShot();
    });
  });
  $("#hero-media-trigger").addEventListener("click", () => openLightbox(HERO_SHOTS, state.heroIdx));
  $("#hero-zoom-btn").addEventListener("click", () => openLightbox(HERO_SHOTS, state.heroIdx));

  // Collapse sandbox controls
  $("#btn-sever-tower").addEventListener("click", () => {
    severTower();
    if (prefersReducedMotion) {
      for (let i = 0; i < 65; i++) stepCollapseSim();
      drawCollapseCanvas();
    }
  });
  $("#btn-reset-tower").addEventListener("click", () => {
    restoreTower();
    if (prefersReducedMotion) {
      buildTowerBlocks();
      drawCollapseCanvas();
    }
  });
  $("#blend-slider").addEventListener("input", (e) => {
    collapseSim.blend = Number(e.target.value) / 100;
    updateCollapseReadout();
    if (prefersReducedMotion) drawCollapseCanvas();
  });
  $$("[data-blend]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.dataset.blend);
      $("#blend-slider").value = String(val);
      collapseSim.blend = val / 100;
      updateCollapseReadout();
      if (prefersReducedMotion) drawCollapseCanvas();
    });
  });
  $$("[data-cgal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cgalTab = btn.dataset.cgal;
      $$("[data-cgal]").forEach((b) => {
        const active = b.dataset.cgal === state.cgalTab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderCollapseGallery();
    });
  });

  // Zone sandbox controls
  $("#btn-zone-action").addEventListener("click", triggerZonePresetAction);
  $$("[data-shape]").forEach((btn) => {
    btn.addEventListener("click", () => {
      zoneSim.shape = btn.dataset.shape;
      updateZoneUI();
      if (prefersReducedMotion) drawZoneCanvas();
    });
  });
  $$("[data-zpreset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prName = btn.dataset.zpreset;
      const prRgb = ZONE_PRESETS[prName].rgb;
      if (zone3d) zone3d.setPreset(prName, prRgb);
      else { zoneSim.preset = prName; zoneSim.rgb = prRgb; }
      updateZoneUI();
      if (prefersReducedMotion) drawZoneCanvas();
    });
  });
  function applyCustomRgb(hex) {
    zoneSim.rgb = hex;
    if (zoneSim.preset !== "cozy_hearth" && zoneSim.preset !== "arcane_study") {
      zoneSim.preset = "cozy_hearth";
    }
    zoneSim.tintFlash = 0.9;
    updateZoneUI();
    if (prefersReducedMotion) drawZoneCanvas();
  }
  $$("[data-rgb]").forEach((btn) => {
    btn.addEventListener("click", () => applyCustomRgb(btn.dataset.rgb));
  });
  const colInput = $("#zone-color-input");
  if (colInput) {
    colInput.addEventListener("input", (e) => applyCustomRgb(e.target.value));
  }
  ["hx", "hy", "hz", "r"].forEach((k) => {
    $(`#sl-${k}`).addEventListener("input", (e) => {
      zoneSim[k] = Number(e.target.value);
      updateZoneUI();
      if (prefersReducedMotion) drawZoneCanvas();
    });
  });

  // Compat filter
  $$("[data-cfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.compatFilter = btn.dataset.cfilter;
      $$("[data-cfilter]").forEach((b) => {
        const active = b.dataset.cfilter === state.compatFilter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderCompatGrid();
    });
  });

  // Lightbox keyboard & button controls
  $("#lb-close").addEventListener("click", closeLightbox);
  $("#lightbox-backdrop").addEventListener("click", closeLightbox);
  $("#lb-prev").addEventListener("click", () => {
    state.lbIdx = (state.lbIdx - 1 + state.lbItems.length) % state.lbItems.length;
    updateLightbox();
  });
  $("#lb-next").addEventListener("click", () => {
    state.lbIdx = (state.lbIdx + 1) % state.lbItems.length;
    updateLightbox();
  });
  window.addEventListener("keydown", (e) => {
    if ($("#lightbox").hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") $("#lb-prev").click();
    if (e.key === "ArrowRight") $("#lb-next").click();
  });
}

// ---- Boot ----
buildTowerBlocks();
bindEvents();
applyLanguage();
loadManifest();
drawCollapseCanvas();
drawZoneCanvas();
if (!prefersReducedMotion) requestAnimationFrame(tickFrame);
