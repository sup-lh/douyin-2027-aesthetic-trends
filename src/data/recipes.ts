export interface ColorToken {
  name: string;
  hex: string;
}

export interface AestheticRecipe {
  id: 'pear' | 'topology' | 'andreas' | 'sebg';
  number: string;
  codeName: string;
  titleCn: string;
  vibeTag: string;
  quoteCn: string;
  fontLabelCn: string;
  fontLabelEn: string;
  fontStack: string;
  materialLabelCn: string;
  materialLabelEn: string;
  motionLabelCn: string;
  motionLabelEn: string;
  motionSummary: string;
  colors: ColorToken[];
  promptCn: string;
  promptEn: string;
  engineeringNotes: string[];
}

export const AESTHETIC_RECIPES: AestheticRecipe[] = [
  {
    id: 'pear',
    number: '01',
    codeName: 'PEAR',
    titleCn: '古典贵气 · 拉帘揭幕',
    vibeTag: '很有贵气 · 太惊艳了',
    quoteCn: '衬线体，配古典油画，很有贵气；再加一个 Curtain Reveal，太惊艳了。',
    fontLabelCn: '衬线体',
    fontLabelEn: 'High-Contrast Serif',
    fontStack: 'Cormorant Garamond / Instrument Serif',
    materialLabelCn: '古典油画',
    materialLabelEn: 'Classical Oil Painting',
    motionLabelCn: '拉帘揭幕',
    motionLabelEn: 'Curtain Reveal',
    motionSummary: '滚动驱动厚重绒布剧场幕布伴随丝绸褶皱波纹扫过画布，带出笔触拖影并揭幕下一章节。',
    colors: [
      { name: 'Cerulean Royal', hex: '#2368B8' },
      { name: 'Gallery Ivory', hex: '#F4EFE6' },
      { name: 'Velvet Obsidian', hex: '#121316' },
      { name: 'Gilded Olive', hex: '#C6A15B' },
    ],
    promptCn: `# 01 pear · curtain reveal
做一个视觉首屏：大号高对比衬线体标题，配古典油画人物与暗调绒布背景，主色用 #2368B8 钴蓝天色；右侧油画带细腻肌理与画廊聚光，滚动触发 Curtain Reveal（拉帘揭幕）——丝绒帷幕带波纹褶皱从右向左拉开并留下油画笔触拖影，切出下一幕雕塑感场景。`,
    promptEn: `Build an aristocratic editorial hero pairing high-contrast literary serif typography ("Cormorant Garamond") on a deep cerulean-blue canvas (#2368B8) with a museum-grade classical oil painting portrait framed by dark velvet drapery. Attach a scroll-linked Curtain Reveal canvas simulation: as the user scrolls, a pleated charcoal-velvet theatre curtain sweeps organically from right to left with directional oil-brush smear and specular silk folds, unveiling the next sculptural chapter beneath.`,
    engineeringNotes: [
      'Sticky 100vh stage over 280vh scroll runway with dual scroll + manual scrub override',
      'HTML5 Canvas procedural multi-fold velvet lighting + curved S-wave drapery geometry',
      'Directional impasto brush-smear trail along the moving curtain leading edge',
    ],
  },
  {
    id: 'topology',
    number: '02',
    codeName: 'TOPOLOGY',
    titleCn: '先锋极简 · 滚动推近',
    vibeTag: '很酷 · 掉进漩涡',
    quoteCn: '无衬线细体，配镭射波纹，很酷；再加一个 Scroll Zoom，一下就掉进漩涡里。',
    fontLabelCn: '无衬线细体',
    fontLabelEn: 'Thin Geometric Sans',
    fontStack: 'Inter (Weight 300, -0.03em)',
    materialLabelCn: '镭射波纹',
    materialLabelEn: 'Iridescent Laser Ripples',
    motionLabelCn: '滚动推近',
    motionLabelEn: 'Scroll Zoom',
    motionSummary: 'WebGL GLSL 实时渲染同心拓扑波纹与薄膜干涉色散，滚动时镜头指数级推近并坠入漆黑漩涡核心。',
    colors: [
      { name: 'Pearl Silver', hex: '#F3F5F8' },
      { name: 'Prism Cyan', hex: '#22D3EE' },
      { name: 'Spectral Amber', hex: '#F59E0B' },
      { name: 'Vortex Obsidian', hex: '#06070A' },
    ],
    promptCn: `# 02 topology · scroll zoom
无衬线极细体（Inter 300 紧字距）左对齐排版，背景用 WebGL 实时渲染银白珍珠质感同心镭射波纹，波峰边缘带青蓝/琥珀/品红薄膜干涉色散；滚动触发 Scroll Zoom（滚动推近）——视角急速冲进同心波纹中心，外圈光谱炸裂，漆黑漩涡孔洞扩张并浮现核心字标。`,
    promptEn: `Create a futuristic frontier-tech landing experience pairing razor-thin geometric sans-serif typography (Inter Light 300, tight -0.03em tracking) with a real-time WebGL GLSL shader of concentric silver-pearl ripples featuring thin-film spectral iridescence (cyan, amber, coral, violet chromatic dispersion along wave crests). Wire scroll progress to an exponential Scroll Zoom camera dive into the center vortex, opening an obsidian singularity that reveals the inner wordmark.`,
    engineeringNotes: [
      'Custom WebGL fragment shader computing analytical 3D wave normals & RGB spectral dispersion',
      'Automatic Canvas 2D fallback if WebGL context is unavailable',
      'Exponential camera zoom coupled with mouse parallax warp and vortex singularity reveal',
    ],
  },
  {
    id: 'andreas',
    number: '03',
    codeName: 'ANDREAS',
    titleCn: '清新空气感 · 滚动变形',
    vibeTag: '还不错 · 云层钻进标题',
    quoteCn: '衬线斜体，配天蓝像素云，还不错；再加一个 Scroll Morph，云层直接钻进标题里。',
    fontLabelCn: '衬线斜体',
    fontLabelEn: 'Editorial Italic Serif',
    fontStack: 'Newsreader Italic / Instrument Serif Italic',
    materialLabelCn: '天蓝像素云',
    materialLabelEn: 'Sky-Blue Pixel Clouds',
    motionLabelCn: '滚动变形',
    motionLabelEn: 'Scroll Morph',
    motionSummary: '底部天蓝像素云团在滚动时拆解为独立方块颗粒，沿错峰贝塞尔轨迹飞入标题中央，撑开并重组为“Design [云] Engineer”。',
    colors: [
      { name: 'Sunlit Paper', hex: '#FFFFFF' },
      { name: 'Editorial Ink', hex: '#181A1F' },
      { name: 'Azure Pixel', hex: '#0EA5E9' },
      { name: 'Cloud Mist', hex: '#BAE6FD' },
    ],
    promptCn: `# 03 andreas · scroll morph
纯白画廊底色配高辨识度衬线斜体大标题（"Designer who ships with vision"），页面底部与角落漂浮由 6 阶天蓝渐变方块拼成的像素云；滚动触发 Scroll Morph（滚动变形）——像素云块脱离地平线向上飞入标题中段，把标题自然撑开并变形为 "Design [动态像素云] Engineer / who ships growth"。`,
    promptEn: `Design a sunlit pure-white Swiss-digital portfolio hero featuring expressive editorial italic serif typography ("Designer who ships with vision") framed by multi-layered sky-blue pixel clouds (#0EA5E9 to #E0F2FE). Implement a scroll-driven Scroll Morph: as the user scrolls, individual pixel cloud blocks detach from the lower horizon, fly along staggered curved arcs directly into the headline, and assemble into a live shimmering inline pixel-cloud emblem as the headline splits and morphs into "Design [☁] Engineer / who ships growth".`,
    engineeringNotes: [
      '28 deterministic pixel-cloud tiles with cubic-bezier flight interpolation from bottom horizon into inline headline badge',
      'Synchronized typographic split ("Designer" → "Design" + [Cloud] + "Engineer") and sub-line cross-morph',
      'Interactive pointer-hover luminance ripple across all sky-blue mosaic tiles',
    ],
  },
  {
    id: 'sebg',
    number: '04',
    codeName: 'SEBG',
    titleCn: '趣味叙事 · 滚动跟随',
    vibeTag: '很有趣 · 秒变讲解员',
    quoteCn: '圆体，配点阵小人，很有趣；再加一个 Scroll Follow，小人秒变讲解员。',
    fontLabelCn: '圆体',
    fontLabelEn: 'Friendly Rounded Sans',
    fontStack: 'Nunito Bold / Quicksand',
    materialLabelCn: '点阵小人',
    materialLabelEn: 'Halftone Dot-Matrix Sprite',
    motionLabelCn: '滚动跟随',
    motionLabelEn: 'Scroll Follow',
    motionSummary: '4×4 Bayer 有序抖动算法实时渲染黑白点阵小人，随页面滚动丝滑位移并切换挥手/指向姿态与气泡台词，全程化身交互讲解员。',
    colors: [
      { name: 'Cobalt Pop', hex: '#1D75F5' },
      { name: 'Dither Ink', hex: '#14171F' },
      { name: 'Alabaster Card', hex: '#F8FAFC' },
      { name: 'Soft Lavender', hex: '#D9D2F8' },
    ],
    promptCn: `# 04 sebg · scroll follow
首屏用饱和钴蓝 #1D75F5 配友好圆体大标题（"I build websites that move."），右侧放置用 4×4 Bayer 半调点阵实时渲染的黑白小人；滚动触发 Scroll Follow（滚动跟随）——小人随用户浏览自我介绍与作品卡片丝滑左右走位，眼睛跟随鼠标，动态切换挥手/指向上方/指向左侧与气泡文案，秒变页面讲解员。`,
    promptEn: `Craft a playful motion-first developer portfolio opening with electric cobalt blue (#1D75F5) and friendly rounded typography ("I build websites that move."), starred by a monochrome halftone dot-matrix character rendered in real time via a 4x4 Bayer ordered dithering canvas pipeline. Implement Scroll Follow across four narrative sections (Hero, Bio, Watchmaker Case Study, Gaming Case Study): the dot-matrix guide smoothly glides across the viewport, switches poses (waving, pointing up, pointing right, pointing left), tracks the cursor with its eyes, and updates its speech bubble to narrate each section.`,
    engineeringNotes: [
      'Real-time procedural 3D-shaded character passed through a genuine 4x4 Bayer ordered dithering kernel on HTML5 Canvas',
      '4-chapter scroll-interpolated spatial choreography with pose morphing and live speech-bubble narration',
      'Cursor eye-tracking, periodic natural blinking, and click-to-jump celebration sparkles',
    ],
  },
];
