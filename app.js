// Minecraftica Exhibition Hall — Interactive Portal Engine (Zero External Dependencies)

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
    "zones.sim_title": "3D 房间范围与氛围模拟台",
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
    "zones.sim_title": "3D Room Bounds & Mood Simulator",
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
// INTERACTIVE BOOTH 02: SPATIAL ZONE ROOM BOX / SPHERE SIMULATOR (<canvas>)
// Each preset renders a distinct, playful live scene:
//  - safe_haven:   Pulsing TNT block + Emerald Shield deflect wave + "0 DMG" badge
//  - moon_gravity: Square moon + floating voxel cubes + slow-motion jumping Steve
//  - cozy_hearth:  Warm golden atmospheric tint + glowing lantern windows + chimney smoke & embers
//  - arcane_study: Cool cyan/RGB ambient light wash + glowing study windows + orbiting runes & orbs
// =========================================================================
const zoneSim = {
  shape: "box", // default BOX!
  hx: 12,
  hy: 8,
  hz: 12,
  r: 14,
  preset: "safe_haven",
  rgb: "#2D7D5B",
  tick: 0,
  // Safe Haven TNT demo state
  tntTimer: 58, // counts 0..150; 0..50 fuse flash, 50..102 shield burst & "0 DMG" popup, 102..150 calm
  // Moon Gravity jump boost
  jumpBoost: 0,
  // Ambient light pulse when changing RGB
  tintFlash: 0,
};

const ZONE_SWATCHES = ["#754D2B", "#2E6A75", "#3B82F6", "#2D7D5B", "#5A8CB4", "#D97706"];

const ZONE_PRESETS = {
  safe_haven: {
    rgb: "#2D7D5B",
    actionZh: "引爆 TNT 测试",
    actionEn: "Test TNT Blast",
    zh: "L0 安全主城 → 护盾实时拦截 TNT 爆炸与坍塌，零方块破坏、建筑完好无损",
    en: "L0 Safe Haven → Shield vetoes TNT blasts & collapses with zero block damage",
  },
  moon_gravity: {
    rgb: "#3B82F6",
    actionZh: "月球低重起跳",
    actionEn: "Lunar Jump!",
    zh: "L1 低重月球 0.30× → 玩家慢动作高跳、周边方块失重悬浮，坍塌同步低重慢放",
    en: "L1 Low-G Moon 0.30× → Slow-mo lunar leaps, floating blocks & low-gravity topples",
  },
  cozy_hearth: {
    rgb: "#D97706",
    actionZh: "切换光影氛围色",
    actionEn: "Cycle Mood Tint",
    zh: "L3 暖炉酒馆 → 室内暖金光影氛围、亮窗壁炉与飘升火星，点下方色块即时变色",
    en: "L3 Cozy Hearth → Warm golden atmosphere, lit windows & rising embers (live RGB)",
  },
  arcane_study: {
    rgb: "#2E6A75",
    actionZh: "切换光影氛围色",
    actionEn: "Cycle Mood Tint",
    zh: "L3 秘境书房 → 静谧光影雾色与环绕发光符文，点下方色块实时改变空间光色",
    en: "L3 Arcane Study → Luminous mist tint & orbiting runes driven live by RGB swatches",
  },
};

function updateZoneUI() {
  const isBox = zoneSim.shape === "box";
  $("#zone-box-controls").classList.toggle("is-hidden", !isBox);
  $("#zone-sphere-controls").classList.toggle("is-hidden", isBox);
  $("#val-hx").textContent = `${zoneSim.hx}m`;
  $("#val-hy").textContent = `${zoneSim.hy}m`;
  $("#val-hz").textContent = `${zoneSim.hz}m`;
  $("#val-r").textContent = `${zoneSim.r}m`;
  $("#zone-hex-readout").textContent = zoneSim.rgb.toUpperCase();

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
    const prefix = state.lang === "en" ? "Live Synergy: " : "联动状态：";
    syn.innerHTML = `<strong>${prefix}</strong><span>${state.lang === "en" ? pr.en : pr.zh}</span>`;
  }
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16) || 45,
    parseInt(h.slice(2, 4), 16) || 125,
    parseInt(h.slice(4, 6), 16) || 91,
  ];
}

function triggerZonePresetAction() {
  if (zoneSim.preset === "safe_haven") {
    zoneSim.tntTimer = 0; // Immediately ignite TNT fuse!
  } else if (zoneSim.preset === "moon_gravity") {
    zoneSim.jumpBoost = 1.0; // Big playful lunar leap!
  } else {
    const curIdx = ZONE_SWATCHES.findIndex((c) => c.toLowerCase() === zoneSim.rgb.toLowerCase());
    zoneSim.rgb = ZONE_SWATCHES[(curIdx + 1 + ZONE_SWATCHES.length) % ZONE_SWATCHES.length];
    zoneSim.tintFlash = 1.0;
    updateZoneUI();
  }
  if (prefersReducedMotion) drawZoneCanvas();
}

function isoProject(x, y, z, cx, cy) {
  return [cx + (x - z) * 0.866, cy + (x + z) * 0.44 - y];
}

function drawZoneCanvas() {
  const canvas = $("#zone-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const cx = W * 0.5, cy = H * 0.72;
  zoneSim.tick += 0.04;
  if (zoneSim.preset === "safe_haven") {
    zoneSim.tntTimer = (zoneSim.tntTimer + 1) % 150;
  }
  if (zoneSim.jumpBoost > 0) zoneSim.jumpBoost = Math.max(0, zoneSim.jumpBoost - 0.018);
  if (zoneSim.tintFlash > 0) zoneSim.tintFlash = Math.max(0, zoneSim.tintFlash - 0.04);

  const [tr, tg, tb] = hexToRgb(zoneSim.rgb);
  const isMood = zoneSim.preset === "cozy_hearth" || zoneSim.preset === "arcane_study";
  const isMoon = zoneSim.preset === "moon_gravity";
  const isHaven = zoneSim.preset === "safe_haven";

  // 1. Preset-responsive bright exhibition sky & atmospheric tint!
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  if (isMood) {
    // Clearly tinted bright atmospheric light wash matching RGB picker!
    sky.addColorStop(0, `rgba(${Math.round(tr * 0.45 + 140)}, ${Math.round(tg * 0.45 + 140)}, ${Math.round(tb * 0.45 + 140)}, 1)`);
    sky.addColorStop(0.68, `rgba(${Math.round(tr * 0.28 + 184)}, ${Math.round(tg * 0.28 + 184)}, ${Math.round(tb * 0.28 + 184)}, 1)`);
    sky.addColorStop(1, "#F7F5EE");
  } else if (isMoon) {
    // High-altitude crisp lunar sky (still bright exhibition-friendly!)
    sky.addColorStop(0, "#B8DCFA");
    sky.addColorStop(0.65, "#E1F1FE");
    sky.addColorStop(1, "#F4F8FC");
  } else {
    sky.addColorStop(0, "#D4ECFC");
    sky.addColorStop(0.65, "#EFF8FF");
    sky.addColorStop(1, "#F7F5EE");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Subtle blueprint grid
  ctx.strokeStyle = isMood
    ? `rgba(${tr}, ${tg}, ${tb}, 0.14)`
    : "rgba(2, 132, 199, 0.09)";
  ctx.lineWidth = 1;
  for (let x = 24; x < W; x += 24) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 24; y < H; y += 24) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Sky accents: square Minecraft moon in Moon Gravity, warm sun glow in Cozy Hearth, fluffy clouds strictly clear of top-left HUD pill
  if (isMoon) {
    // Crisp square Minecraft Moon + tiny bright stars
    ctx.fillStyle = "#FFFBEB";
    ctx.fillRect(508, 22, 42, 42);
    ctx.fillStyle = "#CBD5E1";
    ctx.fillRect(516, 30, 12, 10);
    ctx.fillRect(532, 44, 10, 12);
    ctx.strokeStyle = "#182229";
    ctx.lineWidth = 2;
    ctx.strokeRect(508, 22, 42, 42);
    const stars = [[264, 30], [332, 52], [398, 24], [456, 44], [568, 72], [58, 78]];
    ctx.fillStyle = "#FFFFFF";
    for (const [sx, sy] of stars) ctx.fillRect(sx, sy, 4, 4);
  } else if (isMood) {
    // Luminous radial atmospheric aura behind the room in exact RGB hue
    const aura = ctx.createRadialGradient(cx, cy - 58, 18, cx, cy - 58, 225);
    aura.addColorStop(0, `rgba(${tr}, ${tg}, ${tb}, ${0.40 + zoneSim.tintFlash * 0.25})`);
    aura.addColorStop(1, `rgba(${tr}, ${tg}, ${tb}, 0.02)`);
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.fillRect(284, 42, 62, 13); ctx.fillRect(298, 33, 32, 11);
    ctx.fillRect(468, 34, 72, 13); ctx.fillRect(484, 25, 36, 11);
  } else {
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.fillRect(276, 40, 66, 14); ctx.fillRect(290, 30, 34, 12);
    ctx.fillRect(466, 34, 76, 14); ctx.fillRect(482, 24, 38, 12);
  }

  // 2. Isometric platform (grass for Haven/Mood, pale lunar regolith for Moon!)
  const gSize = 172;
  const gp = [
    isoProject(-gSize, 0, -gSize, cx, cy),
    isoProject(gSize, 0, -gSize, cx, cy),
    isoProject(gSize, 0, gSize, cx, cy),
    isoProject(-gSize, 0, gSize, cx, cy),
  ];
  ctx.beginPath();
  ctx.moveTo(gp[0][0], gp[0][1]);
  for (let i = 1; i < 4; i++) ctx.lineTo(gp[i][0], gp[i][1]);
  ctx.closePath();
  ctx.fillStyle = isMoon ? "#CBD5E1" : "#8ED17A";
  ctx.fill();
  ctx.strokeStyle = isMoon ? "#64748B" : "#3E8E41";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Helper to draw isometric solid box
  function drawIsoBlock(x0, y0, z0, x1, y1, z1, topCol, leftCol, rightCol) {
    const p001 = isoProject(x0, y1, z0, cx, cy);
    const p101 = isoProject(x1, y1, z0, cx, cy);
    const p111 = isoProject(x1, y1, z1, cx, cy);
    const p011 = isoProject(x0, y1, z1, cx, cy);
    const p110 = isoProject(x1, y0, z1, cx, cy);
    const p010 = isoProject(x0, y0, z1, cx, cy);
    const p100 = isoProject(x1, y0, z0, cx, cy);

    // Left visible face (z = z1)
    ctx.beginPath();
    ctx.moveTo(p011[0], p011[1]); ctx.lineTo(p111[0], p111[1]);
    ctx.lineTo(p110[0], p110[1]); ctx.lineTo(p010[0], p010[1]);
    ctx.closePath(); ctx.fillStyle = leftCol; ctx.fill(); ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 1.4; ctx.stroke();

    // Right visible face (x = x1)
    ctx.beginPath();
    ctx.moveTo(p111[0], p111[1]); ctx.lineTo(p101[0], p101[1]);
    ctx.lineTo(p100[0], p100[1]); ctx.lineTo(p110[0], p110[1]);
    ctx.closePath(); ctx.fillStyle = rightCol; ctx.fill(); ctx.stroke();

    // Top face (y = y1)
    ctx.beginPath();
    ctx.moveTo(p001[0], p001[1]); ctx.lineTo(p101[0], p101[1]);
    ctx.lineTo(p111[0], p111[1]); ctx.lineTo(p011[0], p011[1]);
    ctx.closePath(); ctx.fillStyle = topCol; ctx.fill(); ctx.stroke();
  }

  // 3. Cozy Minecraft house inside the zone
  const wallTintL = isMood ? `rgb(${Math.round(233 * 0.78 + tr * 0.22)}, ${Math.round(224 * 0.78 + tg * 0.22)}, ${Math.round(207 * 0.78 + tb * 0.22)})` : "#E9E0CF";
  const wallTintR = isMood ? `rgb(${Math.round(201 * 0.78 + tr * 0.22)}, ${Math.round(183 * 0.78 + tg * 0.22)}, ${Math.round(154 * 0.78 + tb * 0.22)})` : "#C9B79A";
  drawIsoBlock(-42, 0, -34, 42, 46, 34, "#D6C5A9", wallTintL, wallTintR);
  // Roof
  drawIsoBlock(-46, 46, -38, 46, 56, 38, "#C26A3E", "#9E4F29", "#7F3D1E");
  // Cute chimney on roof
  drawIsoBlock(-30, 56, -24, -14, 72, -8, "#94A3B8", "#B0BAC7", "#64748B");

  // House windows (glow vividly in Cozy Hearth / Arcane Study using RGB color!)
  const winColor = isMood ? `rgb(${Math.min(255, tr + 85)}, ${Math.min(255, tg + 85)}, ${Math.min(255, tb + 85)})` : "#7DD3FC";
  function drawFrontWindow(x0, y0, x1, y1) {
    const a = isoProject(x0, y1, 34.4, cx, cy);
    const b = isoProject(x1, y1, 34.4, cx, cy);
    const c = isoProject(x1, y0, 34.4, cx, cy);
    const d = isoProject(x0, y0, 34.4, cx, cy);
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]);
    ctx.closePath();
    ctx.fillStyle = winColor;
    ctx.fill();
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  drawFrontWindow(-28, 16, -12, 34);
  drawFrontWindow(12, 16, 28, 34);

  // Domain Rule Core block in front of house (accent changes by preset!)
  const coreCols = isHaven
    ? ["#4ADE80", "#22C55E", "#15803D"]
    : isMoon
      ? ["#60A5FA", "#3B82F6", "#1D4ED8"]
      : [`rgb(${Math.min(255, tr + 60)},${Math.min(255, tg + 60)},${Math.min(255, tb + 60)})`, zoneSim.rgb, "#1E293B"];
  drawIsoBlock(-10, 0, 50, 10, 20, 70, coreCols[0], coreCols[1], coreCols[2]);

  // 4. PRESET-SPECIFIC LIVE PLAYFUL PROPS!
  // Semantic callout badges are deferred into `overlayCallout` so they ALWAYS render in Pass 6 ABOVE all wireframes!
  let overlayCallout = null;

  if (isHaven) {
    // Classic Red & White Minecraft TNT block cleanly positioned in the open front-right courtyard!
    const t = zoneSim.tntTimer;
    const isFusing = t < 50;
    const isBurst = t >= 50 && t < 110;
    const blinkWhite = isFusing && Math.floor(t / 6) % 2 === 0;
    const tx0 = 78, tz0 = -18, tSize = 26;
    const tntTop = blinkWhite ? "#FFFFFF" : "#DC2626";
    const tntL = blinkWhite ? "#FFF7ED" : "#EF4444";
    const tntR = blinkWhite ? "#F1F5F9" : "#B91C1C";
    drawIsoBlock(tx0, 0, tz0, tx0 + tSize, tSize, tz0 + tSize, tntTop, tntL, tntR);
    // White TNT band + crisp "TNT" letters on visible front face
    if (!blinkWhite) {
      const b1 = isoProject(tx0, 17, tz0 + tSize + 0.4, cx, cy);
      const b2 = isoProject(tx0 + tSize, 17, tz0 + tSize + 0.4, cx, cy);
      const b3 = isoProject(tx0 + tSize, 8, tz0 + tSize + 0.4, cx, cy);
      const b4 = isoProject(tx0, 8, tz0 + tSize + 0.4, cx, cy);
      ctx.beginPath();
      ctx.moveTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); ctx.lineTo(b3[0], b3[1]); ctx.lineTo(b4[0], b4[1]);
      ctx.closePath();
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.fillStyle = "#182229";
      ctx.font = "800 9px 'JetBrains Mono', monospace";
      ctx.fillText("TNT", (b1[0] + b3[0]) * 0.5 - 9, (b1[1] + b3[1]) * 0.5 + 3);
    }

    // Fuse spark when fusing
    const [fx, fy] = isoProject(tx0 + tSize / 2, tSize + 5, tz0 + tSize / 2, cx, cy);
    if (isFusing) {
      ctx.fillStyle = "#FACC15";
      ctx.fillRect(fx - 3, fy - 3, 6, 6);
      ctx.fillStyle = "#F97316";
      ctx.fillRect(fx + Math.sin(t) * 5, fy - 8, 4, 4);
    }

    // Emerald Shield Deflection Wave around TNT + deferred open-sky badge!
    if (isBurst) {
      const p = (t - 50) / 60;
      const rad = 22 + p * 44;
      const alpha = Math.max(0.25, 1 - p * 0.78);
      ctx.save();
      ctx.strokeStyle = `rgba(21, 128, 61, ${alpha})`;
      ctx.fillStyle = `rgba(34, 197, 94, ${alpha * 0.24})`;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(fx, fy + 10, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      overlayCallout = {
        text: state.lang === "en" ? "SHIELD · 0 DMG!" : "护盾拦截 · 免伤害!",
        x: 454,
        y: 126 - p * 12,
        anchorX: fx,
        anchorY: fy - 4,
        bg: "#14532D",
        accent: "#4ADE80",
        lineColor: "#15803D",
        alpha: Math.min(1, alpha * 1.45),
      };
    }
  } else if (isMoon) {
    // Floating Minecraft blocks cleanly positioned in open sky / courtyard (zero overlap with Steve!)
    const floatItems = [
      { x: -108, z: 18, base: 36, amp: 14, ph: 0.0, s: 17, cols: ["#60A5FA", "#3B82F6", "#1D4ED8"] },
      { x: -84, z: -70, base: 86, amp: 14, ph: 1.7, s: 18, cols: ["#4ADE80", "#22C55E", "#15803D"] },
      { x: -46, z: 96, base: 32, amp: 14, ph: 3.1, s: 16, cols: ["#FDE047", "#F59E0B", "#B45309"] },
      { x: 74, z: -102, base: 68, amp: 14, ph: 4.4, s: 15, cols: ["#E2E8F0", "#CBD5E1", "#94A3B8"] },
    ];
    for (const f of floatItems) {
      const fy = f.base + Math.sin(zoneSim.tick * 0.9 + f.ph) * f.amp + zoneSim.jumpBoost * 22;
      const [shx, shy] = isoProject(f.x + f.s / 2, 0, f.z + f.s / 2, cx, cy);
      ctx.fillStyle = "rgba(15, 23, 42, 0.18)";
      ctx.beginPath();
      ctx.ellipse(shx, shy, 11, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      const [bx, by] = isoProject(f.x + f.s / 2, fy, f.z + f.s / 2, cx, cy);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = "rgba(37, 99, 235, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(shx, shy); ctx.lineTo(bx, by); ctx.stroke();
      ctx.restore();
      drawIsoBlock(f.x, fy, f.z, f.x + f.s, fy + f.s, f.z + f.s, f.cols[0], f.cols[1], f.cols[2]);
    }

    // Large, unmistakable jumping pixel Steve figurine cleanly out in open right lunar sky!
    const baseHop = 38 + Math.abs(Math.sin(zoneSim.tick * 0.72)) * 34;
    const boostHop = Math.sin(zoneSim.jumpBoost * Math.PI) * 86;
    const jumpArc = Math.max(baseHop, boostHop);
    const px = 98, pz = -26;
    const [psx, psy] = isoProject(px + 9, 0, pz + 7, cx, cy);
    // Ground shadow + long dashed vertical low-gravity jump trajectory line
    ctx.fillStyle = "rgba(15, 23, 42, 0.24)";
    ctx.beginPath(); ctx.ellipse(psx, psy, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
    const [feetX, feetY] = isoProject(px + 9, jumpArc, pz + 7, cx, cy);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#2563EB";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(psx, psy); ctx.lineTo(feetX, feetY); ctx.stroke();
    ctx.restore();

    // Raised back arm (cyan sleeve + skin hand)
    drawIsoBlock(px - 6, jumpArc + 24, pz + 2, px + 1, jumpArc + 40, pz + 10, "#38BDF8", "#0EA5E9", "#FDBA74");
    // Legs (indigo jeans — distinct left & right boots!)
    drawIsoBlock(px, jumpArc, pz + 1, px + 8, jumpArc + 16, pz + 13, "#1D4ED8", "#2563EB", "#1E40AF");
    drawIsoBlock(px + 9, jumpArc + 3, pz + 1, px + 17, jumpArc + 17, pz + 13, "#1D4ED8", "#2563EB", "#1E40AF");
    // Torso (bright Minecraft cyan tunic)
    drawIsoBlock(px, jumpArc + 16, pz + 1, px + 17, jumpArc + 34, pz + 13, "#38BDF8", "#0EA5E9", "#0284C7");
    // Raised front arm (mid-jump celebration pose!)
    drawIsoBlock(px + 17, jumpArc + 25, pz + 2, px + 24, jumpArc + 41, pz + 10, "#38BDF8", "#0EA5E9", "#FDBA74");
    // Head (warm peach + dark brown hair cap + crisp pixel eyes)
    drawIsoBlock(px + 2, jumpArc + 34, pz + 1, px + 16, jumpArc + 48, pz + 13, "#451A03", "#FED7AA", "#FB923C");
    drawIsoBlock(px + 2, jumpArc + 44, pz + 1, px + 16, jumpArc + 49, pz + 13, "#451A03", "#78350F", "#451A03");
    const [ex1, ey1] = isoProject(px + 5, jumpArc + 40, pz + 13.5, cx, cy);
    const [ex2, ey2] = isoProject(px + 11, jumpArc + 40, pz + 13.5, cx, cy);
    ctx.fillStyle = "#1E293B";
    ctx.fillRect(ex1 - 1, ey1 - 1, 3, 3);
    ctx.fillRect(ex2 - 1, ey2 - 1, 3, 3);

    // Defer crisp "0.30× G ↑" pill cleanly in open sky above Steve!
    const [headX, headY] = isoProject(px + 9, jumpArc + 53, pz + 7, cx, cy);
    overlayCallout = {
      text: "0.30× G ↑",
      x: Math.min(488, headX + 8),
      y: Math.max(114, headY - 20),
      anchorX: headX,
      anchorY: headY,
      bg: "#1D4ED8",
      accent: "#93C5FD",
      lineColor: "#2563EB",
      alpha: 1,
    };
  } else if (zoneSim.preset === "cozy_hearth") {
    // Rising chimney smoke + high-contrast warm hearth glowing embers!
    for (let i = 0; i < 6; i++) {
      const prog = ((zoneSim.tick * 0.35 + i / 6) % 1);
      const [smx, smy] = isoProject(-22 + Math.sin(prog * 5 + i) * 8, 74 + prog * 55, -16, cx, cy);
      const sz = 6 + prog * 10;
      ctx.fillStyle = `rgba(255, 251, 235, ${(1 - prog) * 0.85})`;
      ctx.fillRect(smx - sz / 2, smy - sz / 2, sz, sz);
    }
    for (let i = 0; i < 14; i++) {
      const prog = ((zoneSim.tick * 0.45 + i * 0.13) % 1);
      const ex = cx + Math.sin(zoneSim.tick + i * 1.4) * 118;
      const ey = cy - 16 - prog * 142;
      ctx.globalAlpha = (1 - prog) * 0.95;
      ctx.fillStyle = i % 2 === 0 ? "#C2410C" : "#EA580C";
      ctx.fillRect(ex - 1, ey - 1, 7, 7);
      ctx.fillStyle = "#FEF08A";
      ctx.fillRect(ex + 1, ey + 1, 3, 3);
    }
    ctx.globalAlpha = 1;
  } else if (zoneSim.preset === "arcane_study") {
    // Subtle luminous orbital track + 5 distinct glowing arcane rune orbs!
    ctx.save();
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = `rgba(${tr}, ${tg}, ${tb}, 0.45)`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const [rx, ry] = isoProject(Math.cos(a) * 82, 52, Math.sin(a) * 82, cx, cy);
      if (i === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
    }
    ctx.stroke();
    ctx.restore();

    for (let i = 0; i < 5; i++) {
      const ang = zoneSim.tick * 1.05 + (i * Math.PI * 2) / 5;
      const ox = Math.cos(ang) * 82;
      const oz = Math.sin(ang) * 82;
      const oy = 52 + Math.sin(ang * 2 + i) * 14;
      const [px, py] = isoProject(ox, oy, oz, cx, cy);
      // Soft luminous outer aura glow
      const orbGlow = ctx.createRadialGradient(px, py, 2, px, py, 17);
      orbGlow.addColorStop(0, `rgba(${Math.min(255, tr + 90)}, ${Math.min(255, tg + 90)}, ${Math.min(255, tb + 90)}, 0.85)`);
      orbGlow.addColorStop(0.55, `rgba(${tr}, ${tg}, ${tb}, 0.36)`);
      orbGlow.addColorStop(1, `rgba(${tr}, ${tg}, ${tb}, 0)`);
      ctx.fillStyle = orbGlow;
      ctx.beginPath(); ctx.arc(px, py, 17, 0, Math.PI * 2); ctx.fill();
      // Rotated luminous arcane diamond core
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(-5, -5, 10, 10);
      ctx.strokeStyle = zoneSim.rgb;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(-5, -5, 10, 10);
      ctx.restore();
      // Tiny orbiting sparkle mote
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(px + Math.cos(ang * 3) * 10 - 1.5, py + Math.sin(ang * 3) * 10 - 1.5, 3, 3);
    }
  }

  // 5. Zone 3D wireframe (BOX or SPHERE!) tinted to match active preset!
  const strokeMain = isHaven ? "#1D9A5C" : isMoon ? "#2563EB" : zoneSim.rgb;
  const strokeInner = isHaven ? "rgba(29, 154, 92, 0.5)" : isMoon ? "rgba(37, 99, 235, 0.5)" : `rgba(${tr}, ${tg}, ${tb}, 0.55)`;

  if (zoneSim.shape === "box") {
    const sx = zoneSim.hx * 4.4;
    const sy = zoneSim.hy * 6.2;
    const sz = zoneSim.hz * 4.4;
    const drawWireBox = (rx, ry, rz, color, dash) => {
      const c0 = isoProject(-rx, 0, -rz, cx, cy);
      const c1 = isoProject(rx, 0, -rz, cx, cy);
      const c2 = isoProject(rx, 0, rz, cx, cy);
      const c3 = isoProject(-rx, 0, rz, cx, cy);
      const t0 = isoProject(-rx, ry, -rz, cx, cy);
      const t1 = isoProject(rx, ry, -rz, cx, cy);
      const t2 = isoProject(rx, ry, rz, cx, cy);
      const t3 = isoProject(-rx, ry, rz, cx, cy);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = dash ? 1.5 : 2.8;
      if (dash) ctx.setLineDash([5, 4]);
      const edges = [
        [c0, c1], [c1, c2], [c2, c3], [c3, c0],
        [t0, t1], [t1, t2], [t2, t3], [t3, t0],
        [c0, t0], [c1, t1], [c2, t2], [c3, t3],
      ];
      for (const [a, b] of edges) {
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
      ctx.restore();
    };
    drawWireBox(sx * 0.84, sy * 0.84, sz * 0.84, strokeInner, true);
    drawWireBox(sx, sy, sz, strokeMain, false);
  } else {
    const sr = zoneSim.r * 4.6;
    const drawRing = (fn, color, dash) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = dash ? 1.5 : 2.6;
      if (dash) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const [px, py] = fn(a);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };
    const midY = sr * 0.52;
    drawRing((a) => isoProject(Math.cos(a) * sr, midY, Math.sin(a) * sr, cx, cy), strokeMain, false);
    drawRing((a) => isoProject(Math.cos(a) * sr, midY + Math.sin(a) * sr * 0.72, 0, cx, cy), strokeMain, false);
    drawRing((a) => isoProject(0, midY + Math.sin(a) * sr * 0.72, Math.cos(a) * sr, cx, cy), strokeMain, false);
    drawRing((a) => isoProject(Math.cos(a) * sr * 0.82, midY, Math.sin(a) * sr * 0.82, cx, cy), strokeInner, true);
  }

  // 6. FINAL TOP OVERLAY PASS: Dashed leader line on canvas + razor-sharp DOM overlay pills (zero downscale blur on mobile!)
  const coEl = $("#zone-callout-pill");
  if (overlayCallout) {
    const oc = overlayCallout;
    ctx.save();
    ctx.globalAlpha = oc.alpha;
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = oc.lineColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(oc.x, oc.y);
    ctx.lineTo(oc.anchorX, oc.anchorY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = oc.accent;
    ctx.beginPath(); ctx.arc(oc.anchorX, oc.anchorY, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#182229";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    if (coEl) {
      coEl.hidden = false;
      coEl.textContent = oc.text;
      coEl.style.left = `${(oc.x / W) * 100}%`;
      coEl.style.top = `${(oc.y / H) * 100}%`;
      coEl.style.opacity = String(oc.alpha);
      coEl.style.setProperty("--co-bg", oc.bg);
      coEl.style.setProperty("--co-accent", oc.accent);
    }
  } else if (coEl) {
    coEl.hidden = true;
  }

  // 7. Crisp vector DOM HUD pill at top-left (always sharp at 1440px AND 390px!)
  const presetTag = isHaven
    ? (state.lang === "en" ? "SAFE HAVEN · NO TNT DMG" : "安全主城 · 免疫爆炸")
    : isMoon
      ? (state.lang === "en" ? "MOON GRAVITY · 0.30× G" : "低重月球 · 0.30× 重力")
      : `${state.lang === "en" ? "MOOD TINT" : "氛围光色"} · ${zoneSim.rgb.toUpperCase()}`;
  const badgeTxt = `${zoneSim.shape === "box" ? "BOX" : "SPHERE"} · ${presetTag}`;
  const hudEl = $("#zone-hud-pill");
  if (hudEl) {
    hudEl.textContent = badgeTxt;
    hudEl.style.setProperty("--pill-accent", strokeMain);
  }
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
      zoneSim.preset = btn.dataset.zpreset;
      zoneSim.rgb = ZONE_PRESETS[zoneSim.preset].rgb;
      if (zoneSim.preset === "safe_haven") zoneSim.tntTimer = 48; // Trigger dramatic shield pop right away!
      if (zoneSim.preset === "moon_gravity") zoneSim.jumpBoost = 0.62;
      if (zoneSim.preset === "cozy_hearth" || zoneSim.preset === "arcane_study") zoneSim.tintFlash = 0.9;
      updateZoneUI();
      if (prefersReducedMotion) drawZoneCanvas();
    });
  });
  $$("[data-rgb]").forEach((btn) => {
    btn.addEventListener("click", () => {
      zoneSim.rgb = btn.dataset.rgb;
      // Clicking any RGB swatch immediately shifts into mood-tinted view so color change is unmistakable!
      if (zoneSim.preset !== "cozy_hearth" && zoneSim.preset !== "arcane_study") {
        zoneSim.preset = "cozy_hearth";
      }
      zoneSim.tintFlash = 0.9;
      updateZoneUI();
      if (prefersReducedMotion) drawZoneCanvas();
    });
  });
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
