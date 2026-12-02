# Douyin Audio & Visual Analysis

- **Source Link**: `https://v.douyin.com/ZF4R2XccmGE/`
- **Creator**: 浩辰 Alex (AI 版)
- **Title**: 《2027 审美趋势 | 高级感设计第二期 #审美积累 #vibecoding #审美 #网页设计 #审美提升》
- **Duration**: `0:27`

---

## 1. Core Thesis

高级感网页设计并非堆砌装饰，而是通过 **「字体人格（Typography）× 视觉材质/画面（Material）× 滚动交互动效（Motion）」** 三维审美配方的精准组合，形成极具记忆点与情绪张力的数字体验。本期提炼了 4 组 2027 标杆审美配方，并附带可直接用于 Vibe Coding 的复刻提示词文档。

---

## 2. Verbatim Key Points & Four Aesthetic Recipes

| # | 案例代号 | 原声逐字要点 | 字体 (Typography) | 材质/画面 (Material) | 核心动效 (Motion) |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **01** | **PEAR** | “衬线体，配古典油画，很有贵气；再加一个 Curtain Reveal，太惊艳了。” | 高对比衬线体 (`Cormorant Garamond` / `Instrument Serif`) | 钴蓝天色 `#2368B8` + 古典油画人物与暗调丝绒帷幕 | **Curtain Reveal（拉帘揭幕）**：滚动驱动丝绒剧场幕布携笔触拖影从右向左扫过，揭幕下一幕雕塑感场景 |
| **02** | **TOPOLOGY** | “无衬线细体，配镭射波纹，很酷；再加一个 Scroll Zoom，一下就掉进漩涡里。” | 极细无衬线体 (`Inter 300`, 紧字距 `-0.04em`) | 珍珠银白同心波纹 + 薄膜干涉光谱镭射色散 | **Scroll Zoom（滚动推近）**：滚动触发视角指数级冲进同心波纹中心，坠入漆黑漩涡并浮现 `jump.` 字标 |
| **03** | **ANDREAS** | “衬线斜体，配天蓝像素云，还不错；再加一个 Scroll Morph，云层直接钻进标题里。” | 衬线斜体 (`Newsreader Italic` / `Instrument Serif Italic`) | 纯白画廊底色 + 6 阶天蓝渐变方块像素云 | **Scroll Morph（滚动变形）**：底部像素云方块在滚动时飞入标题中央，将 “Designer who / ships with vision” 撑开变形为 “Design [☁像素云] Engineer / who ships growth” |
| **04** | **SEBG** | “圆体，配点阵小人，很有趣；再加一个 Scroll Follow，小人秒变讲解员。” | 友好圆体 (`Nunito ExtraBold`) | 饱和钴蓝 `#1D75F5` 首屏 + 黑白半调点阵小人 | **Scroll Follow（滚动跟随）**：点阵小人随页面滚动丝滑位移，动态切换挥手/指向姿态与气泡文案，全程化身讲解员 |
| **05** | **DOC / PROMPTS** | “以上这些网站的字体、材质和动效，我也都整理成了文档，记得关注 Alex，我们下期见。” | 配方汇总矩阵 + 复刻提示词终端 | 编辑体卡片 + 深色代码块 | 一键复制中/英文 Vibe-Coding 提示词与 Hex 色板 Token |

---

## 3. Engineering Implementation Breakdown

1. **Dual-Mode Scroll Choreography (`useStageProgress`)**:
   - All 4 showcase stages run inside sticky `100vh` theatres over generous `270vh–340vh` scroll runways.
   - Each stage ships with a discreet floating `RecipeHud` offering live scroll progress readout, **Play/Pause auto-choreography**, manual scrubber override, and 1-click Prompt copy.
2. **01 Pear — Velvet Curtain & Impasto Smear Engine (`PearCurtainStage.tsx`)**:
   - Pairs a custom-generated Louvre-style Neoclassical oil painting (`/art/pear-classical-portrait.jpg`) with a real-time HTML5 Canvas simulation of 12 pleated specular velvet folds, directional oil-smear ghost trails, and an unveiled cobalt-and-gold Act II sculptural canvas.
3. **02 Topology — WebGL GLSL Thin-Film Iridescent Vortex (`TopologyZoomStage.tsx`)**:
   - Real-time fragment shader computing concentric 3D wave normals, studio specular highlights, cosine-palette spectral thin-film iridescence, mouse parallax, exponential camera dive, and organic obsidian vortex aperture (with automatic Canvas 2D fallback).
4. **03 Andreas — Pixel Cloud-to-Headline Scroll Morph (`AndreasMorphStage.tsx`)**:
   - 32 deterministic sky-blue pixel tiles launch from the lower horizon along staggered quadratic Bezier curves and assemble into an interactive inline pixel-cloud emblem right inside the splitting italic serif headline.
5. **04 SebG — Real-Time 4×4 Bayer Ordered Halftone Character (`DotMatrixGuide.tsx` + `SebgFollowStage.tsx`)**:
   - Renders a 3D-shaded procedural character onto an offscreen luminance buffer and runs a genuine **4×4 Bayer ordered dithering kernel** every frame, featuring live cursor eye-tracking, periodic natural blinking, 5 animated poses (`wave`, `point-up`, `point-right`, `point-left`, `cheer`), and smooth spatial narration across 4 portfolio chapters.
