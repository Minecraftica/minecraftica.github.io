// Minecraftica Exhibition Hall — Interactive Portal Engine (Self-Hosted Three.js 3D Booth)
import { createZoneSim3D } from "./zone-sim-3d.js";

const I18N = {
  zh: {
    skip: "跳转到主要内容",
    "nav.hall": "模组展厅",
    "nav.downloads": "快速下载",
    "nav.collapse": "坍塌展台",
    "nav.zones": "区域展台",
    "nav.gravity": "引力展台",
    "nav.compat": "生态兼容",
    "hero.badge_zerodep": "零前置单 JAR · 免装 Kotlin for Forge",
    "hero.badge_versions": "MC 1.20.1 / 1.21.1 / 26.3 实测通过",
    "hero.title": "坍塌、区域规则与引力场，装进你的方块世界",
    "hero.subtitle":
      "Minecraftica 物理三件套零前置独立模组：承重坍塌与零残块蓝图复原、26 类统一物理材质与方形/球形空间规则、以及纯 Java 空间引力场（失重/星环/倒立行走/浮空岛）。放进 mods 文件夹即可开玩。",
    "desk.pick_version": "选择你的游戏版本",
    "mod.collapse.name": "结构物理坍塌引擎",
    "mod.zones.name": "空间区域规则引擎",
    "mod.gravity.name": "空间引力场引擎",
    "desk.download_jar": "下载单 JAR",
    "desk.copy_sha": "复制 SHA-256",
    "desk.changelog": "更新日志 ↗",
    "desk.datapack": "示例数据包 ↗",
    "hero.tab1": "高塔倾倒",
    "hero.tab2": "引力场线框",
    "hero.tab3": "区域 3D 线框",
    "hero.tab4": "引力编辑模式",
    "ui.enlarge": "放大查看",
    "ui.close": "关闭",
    "fact.deps": "外部前置库",
    "fact.compat": "实测共载 Mod",
    "fact.ui": "内置零指令闭环",
    "collapse.tag": "展台 01 · STRUCTURAL COLLAPSE ENGINE",
    "collapse.heading": "结构物理坍塌互动沙盒",
    "collapse.desc":
      "严格按需启用，不破坏日常生存世界。拖动下方「物理混合光谱」滑条并切断承重柱，直接感受从电影级整体倾倒到强物理碎块飞溅的连续变化。",
    "collapse.sim_title": "真 3D 高塔坍塌实验台",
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
    "gravity.tag": "展台 03 · SPATIAL GRAVITY FIELDS ENGINE",
    "gravity.heading": "空间引力场、星环轨道与浮空岛引擎",
    "gravity.desc":
      "MC 1.20.1 / 1.21.1 仅 ~234 KB 纯 Java 零前置单 JAR（同步支持 MC 26.3）。覆盖失重舱、天花板倒立行走、三维倾角星环引力井与接地锚定自动浮空岛，并可无缝联动区域规则物理材质目录。",
    "gravity.gallery_title": "MC 1.21.1 实机线框、2D 投影铭牌与黑曜石界面 (4)",
    "gravity.f1_t": "四态引力场与 6 组预设",
    "gravity.f1_d": "失重舱、升空竖井、天花板倒立行走（视角同步翻转）、三维倾角星环引力井与月球低重，红石随时开关。",
    "gravity.f2_t": "接地锚定浮空与可站立平台",
    "gravity.f2_d": "6 邻接 BFS 区分接地建筑与失锚浮岛，房子稳如泰山、浮岛自动升空；支持平置骑乘平台、箱子物品零损与落体冲击。",
    "gravity.f3_t": "智能调谐仪与施工编辑模式",
    "gravity.f3_d": "手持调谐仪 15 秒智能选岛并投射 2D 黑曜石块数铭牌；开启琥珀色施工编辑模式后放心搭浮空岛不乱飘。",
    "gravity.f4_t": "零前置 + 区域规则软联动",
    "gravity.f4_d": "单装零依赖且兼容旧版不崩溃；共装 Zone Rules beta.5 自动共享 26 类物理材质质量/锚定、L0 禁破坏与统一编辑 HUD。",
    "compat.tag": "展台 04 · 实测生态兼容与路线图",
    "compat.heading": "主流大包实测共载，零冲突安心开荒",
    "compat.f_all": "全部 (12)",
    "compat.f_render": "渲染与光影",
    "compat.f_physics": "物理与机械",
    "compat.f_perf": "优化与联机",
    "install.title": "30 秒零前置安装步骤",
    "install.s1_t": "核对版本与加载器",
    "install.s1_d": "MC 1.20.1 用 Forge 47 / NeoForge 47.1（Java 17+）；MC 1.21.1 用 NeoForge 21.1（Java 21+）；MC 26.3 用 NeoForge 26.3（Java 25）。",
    "install.s2_t": "直接放进 mods/ 文件夹",
    "install.s2_d": "客户端与服务端同放单个 JAR，无需安装 Kotlin for Forge 或任何额外前置库。",
    "install.s3_t": "进游戏即刻上手",
    "install.s3_d": "在创造栏拿「结构坍塌勘测仪」「场景规则控制器 / 领域规则核心」或「引力场发生器 / 调谐仪」，打开内置界面即可零指令体验。",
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
    "footer.issue_g": "引力场引擎反馈",
  },
  en: {
    skip: "Skip to main content",
    "nav.hall": "Mod Exhibition",
    "nav.downloads": "Downloads",
    "nav.collapse": "Collapse Booth",
    "nav.zones": "Zone Rules Booth",
    "nav.gravity": "Gravity Booth",
    "nav.compat": "Compatibility",
    "hero.badge_zerodep": "Zero-Dep Single JAR · No Kotlin for Forge",
    "hero.badge_versions": "Verified on MC 1.20.1 / 1.21.1 / 26.3",
    "hero.title": "Collapse, Spatial Rules & Gravity Fields for Your Block World",
    "hero.subtitle":
      "The Minecraftica Physics Trilogy — zero-dependency drop-in mods: structural collapse with spotless blueprint restore, 26-profile physical material & box/sphere zone rules, and pure-Java gravity fields (zero-G, orbital rings, ceiling walking & floating islands).",
    "desk.pick_version": "Choose Minecraft Version",
    "mod.collapse.name": "Structural Collapse Engine",
    "mod.zones.name": "Spatial Zone Rules Engine",
    "mod.gravity.name": "Spatial Gravity Fields Engine",
    "desk.download_jar": "Download JAR",
    "desk.copy_sha": "Copy SHA-256",
    "desk.changelog": "Changelog ↗",
    "desk.datapack": "Datapack ↗",
    "hero.tab1": "Tower Topple",
    "hero.tab2": "Gravity Bounds",
    "hero.tab3": "Zone 3D Bounds",
    "hero.tab4": "Gravity Edit Mode",
    "ui.enlarge": "Enlarge",
    "ui.close": "Close",
    "fact.deps": "Library Dependencies",
    "fact.compat": "Co-Loaded Mods Tested",
    "fact.ui": "Zero-Command UI Loop",
    "collapse.tag": "BOOTH 01 · STRUCTURAL COLLAPSE ENGINE",
    "collapse.heading": "Interactive Structural Collapse Sandbox",
    "collapse.desc":
      "Strictly opt-in so survival builds stay safe. Drag the Physics Blend spectrum below and sever the west columns to feel the continuum from scripted cinema monoliths to full-physics shattering blocks.",
    "collapse.sim_title": "3D Tower Topple Lab",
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
    "gravity.tag": "BOOTH 03 · SPATIAL GRAVITY FIELDS ENGINE",
    "gravity.heading": "Spatial Gravity Fields, Star-Rings & Floating Islands",
    "gravity.desc":
      "Ultra-light ~234 KB pure-Java zero-dep single JAR on MC 1.20.1 / 1.21.1 (plus MC 26.3). Features zero-G cabins, ceiling walking, inclined 3D orbital wells, ground-anchored floating islands, and seamless Zone Rules beta.5 pairing.",
    "gravity.gallery_title": "Live MC 1.21.1 Wireframes, 2D HUD Badges & Obsidian UI (4)",
    "gravity.f1_t": "Four Gravity Modes & 6 Presets",
    "gravity.f1_d": "Zero-G cabins, ascent shafts, upside-down ceiling walking with camera inversion, inclined 3D orbital star-rings, and lunar low-G.",
    "gravity.f2_t": "Ground-Anchored Islands & Platforms",
    "gravity.f2_d": "6-neighbor BFS keeps anchored homes rooted while lifting detached islands; supports rideable walkable platforms and 100% chest loot safety.",
    "gravity.f3_t": "Smart Tuner & Construction Edit Mode",
    "gravity.f3_d": "15s smart cluster preview with razor-sharp 2D Obsidian block-count badges, plus Construction Amber Edit Mode so floating islands never drift mid-build.",
    "gravity.f4_t": "Zero-Dep + Zone Rules Synergy",
    "gravity.f4_d": "Safe standalone fallback even beside older Zone Rules; paired with beta.5 it shares 26 physical materials, L0 protection, and one unified Edit HUD.",
    "compat.tag": "BOOTH 04 · VERIFIED COMPATIBILITY & ROADMAP",
    "compat.heading": "Tested Side-by-Side With Popular Modpacks",
    "compat.f_all": "All (12)",
    "compat.f_render": "Rendering & Shaders",
    "compat.f_physics": "Physics & Create",
    "compat.f_perf": "Perf & Utility",
    "install.title": "30-Second Zero-Dependency Setup",
    "install.s1_t": "Match Version & Loader",
    "install.s1_d": "MC 1.20.1 uses Forge 47 / NeoForge 47.1 (Java 17+); MC 1.21.1 uses NeoForge 21.1 (Java 21+); MC 26.3 uses NeoForge 26.3 (Java 25).",
    "install.s2_t": "Drop Into mods/",
    "install.s2_d": "Place the single JAR on both client and server. No Kotlin for Forge or extra library mods required.",
    "install.s3_t": "Play Without Commands",
    "install.s3_d": "Pick Collapse Surveyor, Scene Zone Controller / Domain Core, or Gravity Field Generator / Tuner from Creative and configure everything visually.",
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
    "footer.issue_g": "Gravity Fields Issues",
  },
};

const HERO_SHOTS = [
  {
    src: "media/tower-topple.png",
    zh: "高塔偏心倾倒 · MC 1.20.1 24-Mod 实机",
    en: "Tower Topple · MC 1.20.1 24-Mod Live",
  },
  {
    src: "media/gravity-world-wireframes.png",
    zh: "空间引力场 · 激活场线框、智能选岛与 2D 投影黑曜石铭牌",
    en: "Spatial Gravity Fields · Wireframes, Smart Selection & 2D HUD Badge",
  },
  {
    src: "media/zone-world-wireframes.png",
    zh: "空间区域规则 · 3D 线框边界与悬浮铭牌",
    en: "Spatial Zone Rules · 3D Wireframes & Localized Badges",
  },
  {
    src: "media/gravity-edit-mode.png",
    zh: "空间引力场 · 琥珀色施工编辑模式与 2D 投影状态铭牌",
    en: "Spatial Gravity Fields · Construction Amber Edit Mode & HUD",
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

const GRAVITY_GALLERY = [
  { src: "media/gravity-world-wireframes.png", zh: "引力场 3D 线框、智能选岛与 2D 投影黑曜石铭牌（MC 1.21.1）", en: "Gravity Field Wireframes, Smart Selection & 2D HUD Badge (MC 1.21.1)" },
  { src: "media/gravity-edit-mode.png", zh: "琥珀色施工编辑模式：引力暂停、放心搭建浮空岛", en: "Construction Amber Edit Mode: Gravity Paused for Building" },
  { src: "media/gravity-presets-ui.png", zh: "引力场发生器黑曜石界面 · 6 组一键预设与编辑开关（Scale 2）", en: "Obsidian Generator Config UI · 6 Presets & Edit Toggle (Scale 2)" },
  { src: "media/gravity-tuning-ui.png", zh: "方块悬浮与精细物理调参 · 未保存 * 守卫（紧凑 Scale 3 427×240）", en: "Block Lift & Physics Tuning · Unsaved * Guard (Compact Scale 3)" },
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
  renderGravityGallery();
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
    ["gravity_fields", "Minecraftica/spatial-gravity-fields"],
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
        } else if (a.name.includes("mc26.3") && a.name.endsWith(".jar") && target.assets["26.3"]) {
          target.assets["26.3"].filename = a.name;
          target.assets["26.3"].downloadUrl = a.browser_download_url;
          target.assets["26.3"].sizeBytes = a.size;
        } else if (a.name.includes("26.3") && a.name.endsWith(".zip") && target.assets["26.3"]) {
          target.assets["26.3"].datapackUrl = a.browser_download_url;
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
        ? `Live GitHub Releases · ${state.manifest.mods.zone_rules.tag}`
        : `已同步 GitHub 最新版 · ${state.manifest.mods.zone_rules.tag}`;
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

  const colLink = $("#dl-collapse-link");
  const colShaBtn = $("#copy-collapse-sha");
  $("#rel-collapse-link").href = col.releaseUrl;
  if (colA) {
    $("#dl-collapse-ver").textContent = col.tag;
    colLink.href = colA.downloadUrl;
    colLink.dataset.switchMc = "";
    colLink.target = "_blank";
    colLink.textContent = t("desk.download_jar");
    colLink.className = "btn btn-voxel-amber";
    colShaBtn.hidden = false;
    $("#dl-collapse-meta").textContent = state.lang === "en"
      ? `${formatMB(colA.sizeBytes)} · ${colA.java} · Surveyor & Console`
      : `${formatMB(colA.sizeBytes)} · ${colA.java} · 勘测仪与控制台`;
  } else {
    $("#dl-collapse-ver").textContent = state.lang === "en" ? "Flagship" : "主线内置";
    colLink.href = "#downloads";
    colLink.dataset.switchMc = "1.21.1";
    colLink.removeAttribute("target");
    colLink.textContent = state.lang === "en" ? "Switch to 1.21.1 JAR" : "切到 1.21.1 单 JAR";
    colLink.className = "btn btn-voxel-ghost";
    colShaBtn.hidden = true;
    $("#dl-collapse-meta").textContent = state.lang === "en"
      ? "MC 26.3 collapse (with free-voxel debris) ships inside flagship Minecraftica; pick 1.20.1 / 1.21.1 for standalone JAR."
      : "MC 26.3 坍塌（含自由体素碎块）已内置于主线；独立单 JAR 请选 1.20.1 / 1.21.1";
  }

  $("#dl-zones-ver").textContent = zr.tag;
  $("#dl-zones-link").href = zrA.downloadUrl;
  $("#dl-zones-dp").href = zrA.datapackUrl || zr.releaseUrl;
  $("#dl-zones-meta").textContent = state.lang === "en"
    ? `${formatMB(zrA.sizeBytes)} · ${zrA.java} · Material SSOT + Unified HUD`
    : `${formatMB(zrA.sizeBytes)} · ${zrA.java} · 物理材质 SSOT + 统一编辑 HUD`;

  const gf = state.manifest.mods.gravity_fields;
  const gfA = gf && gf.assets[mc];
  if (gf && gfA) {
    $("#dl-gravity-ver").textContent = gf.tag;
    $("#dl-gravity-link").href = gfA.downloadUrl;
    $("#rel-gravity-link").href = gf.releaseUrl;
    const pureTagEn = mc === "26.3" ? "Zero-Dep" : "Pure Java";
    const pureTagZh = mc === "26.3" ? "零前置" : "纯 Java";
    $("#dl-gravity-meta").textContent = state.lang === "en"
      ? `${formatMB(gfA.sizeBytes)} ${pureTagEn} · ${gfA.java} · 4 Gravity Modes + Floating Islands + Edit Mode`
      : `${formatMB(gfA.sizeBytes)} ${pureTagZh} · ${gfA.java} · 四态引力场 + 接地浮空岛 + 施工编辑模式`;
  }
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

function renderGravityGallery() {
  renderGalleryInto($("#gravity-gallery"), GRAVITY_GALLERY);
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
// INTERACTIVE BOOTH 01: TRUE 3D STRUCTURAL COLLAPSE SANDBOX
// =========================================================================
import { createCollapseSim3D, collapseBand } from "./collapse-sim-3d.js";

let collapse3d;

function buildTowerBlocks() {
  collapse3d = createCollapseSim3D({
    canvas: $("#collapse-canvas"),
    hudPillEl: $("#collapse-hud-pill"),
    calloutEl: $("#collapse-callout-pill"),
    resetBtnEl: $("#btn-collapse-reset-cam"),
    getLang: () => state.lang,
    onPhaseChange: updateCollapsePhasePill,
  });
  window.__mcicaCollapse3d = collapse3d;
}

function updateCollapsePhasePill(phase) {
  const pill = $("#collapse-phase-pill");
  if (!pill) return;
  const labels = {
    STANDING: state.lang === "en" ? "STANDING · Intact" : "STANDING · 完整",
    WARNING: state.lang === "en" ? "WARNING · Tremor" : "WARNING · 承重预警",
    TOPPLING: state.lang === "en" ? "TOPPLING · Falling" : "TOPPLING · 倾倒中",
    RUINS: state.lang === "en" ? "COLLAPSED · Ruins" : "COLLAPSED · 已坍塌",
    RESTORING: state.lang === "en" ? "RESTORING · Blueprint" : "RESTORING · 蓝图复原",
  };
  pill.textContent = labels[phase] || phase;
  pill.className = "status-pill " + (
    phase === "STANDING" ? "status-emerald"
      : phase === "RESTORING" ? "status-sky" : "status-amber"
  );
}

function updateCollapseReadout() {
  const b = Number($("#blend-slider").value) / 100;
  const band = collapseBand(b, state.lang);
  $("#blend-readout").textContent = `${b.toFixed(2)} · ${band.name}`;
  $("#blend-behavior-hint").textContent = band.hint;
  $$("[data-blend]").forEach((btn) => {
    btn.classList.toggle("is-active", Math.abs(Number(btn.dataset.blend) / 100 - b) < 0.03);
  });
  if (collapse3d) {
    collapse3d.setBlend(b);
    updateCollapsePhasePill(collapse3d.getPhase());
    drawCollapseCanvas();
  }
}

function stepCollapseSim() {
  collapse3d?.step();
}

function drawCollapseCanvas() {
  collapse3d?.render();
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

  $("#dl-collapse-link").addEventListener("click", (e) => {
    const sw = e.currentTarget.dataset.switchMc;
    if (sw) {
      e.preventDefault();
      const targetBtn = $(`[data-mc="${sw}"]`);
      if (targetBtn) targetBtn.click();
    }
  });
  $("#copy-collapse-sha").addEventListener("click", () => copySha("collapse"));
  $("#copy-zones-sha").addEventListener("click", () => copySha("zone_rules"));
  const gfShaBtn = $("#copy-gravity-sha");
  if (gfShaBtn) gfShaBtn.addEventListener("click", () => copySha("gravity_fields"));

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
    collapse3d?.sever();
    if (prefersReducedMotion) collapse3d?.stepFrames(200);
  });
  $("#btn-reset-tower").addEventListener("click", () => {
    collapse3d?.restore();
    if (prefersReducedMotion) collapse3d?.stepFrames(36);
  });
  $("#blend-slider").addEventListener("input", updateCollapseReadout);
  $$("[data-blend]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("#blend-slider").value = btn.dataset.blend;
      updateCollapseReadout();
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
