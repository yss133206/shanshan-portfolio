export const profile = {
  name: '郁珊珊',
  englishName: 'YU SHANSHAN',
  role: '品牌内容策划 / 新媒体运营',
  location: '杭州 · 可远程协作',
  email: 'hello@shanshan.media',
  wechat: 'ShanshanMedia',
  intro:
    '我关注品牌如何被理解，也关心内容如何被记住。擅长从创意概念出发，用剪辑建立节奏、用视觉传递情绪，让内容既有审美表达，也具备清晰的传播目的。',
  profileNote:
    '相信克制而有温度的表达，也相信每一次增长都应该有清晰的来路。',
  stats: [
    { value: '16', unit: '件', label: '精选个人作品' },
    { value: '08', unit: '支', label: '视频创意剪辑' },
    { value: '08', unit: '组', label: '商业视觉设计' },
    { value: '04', unit: '类', label: '内容创作方向' },
  ],
  experience: [
    {
      time: '2024.03 — 至今',
      company: '生活方式品牌',
      title: '新媒体运营',
      description: '负责品牌内容矩阵、节点 Campaign 与核心栏目运营。',
    },
    {
      time: '2022.06 — 2024.02',
      company: '独立创意工作室',
      title: '内容策划',
      description: '参与品牌策略、社交传播与视觉内容共创。',
    },
    {
      time: '2021.03 — 2022.05',
      company: '文化传媒公司',
      title: '新媒体编辑',
      description: '负责人物采访、专题策划与社交平台日常编辑。',
    },
  ],
}

export const aiWorks = [
  {
    number: '01',
    title: '巴尔曼香水广告',
    subtitle: 'A SCENT OF MIDNIGHT',
    category: 'AI 创意广告',
    meta: '15s · 品牌叙事',
    poster: './works/posters/balmain-ad-poster.jpg',
    cover: './works/covers/balmain-ai-ad-cover.jpg',
    video: './works/videos/balmain-ad.mp4',
    description:
      '以复古宴会的暧昧光影作为叙事场，通过人物情绪、镜头节奏与香水意象，建立克制而神秘的高级感。',
    tags: ['AI 影像', '分镜创意', '品牌调性'],
  },
  {
    number: '02',
    title: '芬达创意广告',
    subtitle: 'OPEN HAPPINESS',
    category: 'AI 创意广告',
    meta: '15s · 情绪叙事',
    poster: './works/posters/fanta-ad-poster.jpg',
    cover: './works/covers/fanta-ai-ad-cover.jpg',
    video: './works/videos/fanta-ad.mp4',
    description:
      '把“打开一瓶”转化为“打开情绪”，用明快色彩与轻喜剧节奏，让品牌快乐基因自然进入故事。',
    tags: ['AI 影像', '色彩创意', '情绪短片'],
  },
]

export const editingWorks = [
  {
    number: '03',
    title: '视觉向卡点混剪',
    subtitle: 'RHYTHM & VISUAL',
    category: '节奏混剪',
    meta: '14s · 横屏',
    poster: './works/posters/rhythm-edit-poster.jpg',
    cover: './works/covers/rhythm-edit-cover.jpg',
    video: './works/videos/rhythm-edit.mp4',
    description:
      '以鼓点、转场和人物特写建立强节奏关系，强化国风角色的视觉记忆点。',
    tags: ['卡点', '转场设计', '国风视觉'],
    className: 'editing-card--featured',
  },
  {
    number: '04',
    title: '抽纸信息流广告',
    subtitle: 'TISSUE FEED AD',
    category: '信息流投放',
    meta: '17s · 竖屏',
    poster: './works/posters/tissue-feed-ad-poster.jpg',
    cover: './works/covers/tissue-feed-ad-cover.jpg',
    video: './works/videos/tissue-feed-ad.mp4',
    description:
      '围绕柔韧、厚实等核心卖点，通过场景展示、花字强调与利益点前置完成高效信息传达。',
    tags: ['短视频带货', '卖点提炼', '竖屏剪辑'],
    className: 'editing-card--portrait',
  },
  {
    number: '05',
    title: '洗衣液信息流广告',
    subtitle: 'LAUNDRY FEED AD',
    category: '信息流投放',
    meta: '18s · 竖屏',
    poster: './works/posters/laundry-feed-ad-poster.jpg',
    cover: './works/covers/laundry-feed-ad-cover.jpg',
    video: './works/videos/laundry-feed-ad.mp4',
    description:
      '用近景产品展示与明确字幕降低理解成本，让产品功效和活动信息在短时间内被接收。',
    tags: ['产品展示', '字幕包装', '转化导向'],
    className: 'editing-card--compact editing-card--portrait',
  },
  {
    number: '06',
    title: '游戏二创 · 角色',
    subtitle: 'GAME EDIT 01',
    category: '游戏内容二创',
    meta: '21s · 横屏',
    poster: './works/posters/game-edit-01-poster.jpg',
    cover: './works/covers/game-edit-01-cover.jpg',
    video: './works/videos/game-edit-01.mp4',
    description:
      '通过角色特写、音乐起伏与镜头速度变化，放大游戏人物的情绪张力。',
    tags: ['游戏二创', '角色向', '音乐节奏'],
    className: 'editing-card--compact',
  },
  {
    number: '07',
    title: '游戏二创 · 高光',
    subtitle: 'GAME EDIT 02',
    category: '游戏内容二创',
    meta: '47s · 横屏',
    poster: './works/posters/game-edit-02-poster.jpg',
    cover: './works/covers/game-edit-02-cover.jpg',
    video: './works/videos/game-edit-02.mp4',
    description:
      '以高光片段和节奏重排构建连续爽感，兼顾原素材叙事与二次创作表达。',
    tags: ['高光混剪', '节奏重排', '情绪强化'],
    className: 'editing-card--compact',
  },
  {
    number: '08',
    title: '游戏剧情二创',
    subtitle: 'STORY RETELLING',
    category: '游戏内容二创',
    meta: '2m15s · 竖屏',
    poster: './works/posters/game-content-edit-poster.jpg',
    cover: './works/covers/game-story-edit-cover.jpg',
    video: './works/videos/game-content-edit.mp4',
    description:
      '重新梳理游戏剧情素材，通过字幕、情绪停顿与画面取舍，让长内容更适合竖屏观看。',
    tags: ['剧情重组', '长视频节奏', '竖屏叙事'],
    className: 'editing-card--story',
  },
]

export const aiPosterWorks = [
  {
    number: '01',
    title: 'Armani 红管唇釉',
    subtitle: 'ARMANI BEAUTY',
    category: 'AI 产品海报 / 美妆视觉',
    poster: './works/posters/armani-lipstick-ai-poster.jpg',
    description:
      '以酒红丝绒、白玫瑰与金色品牌字构建奢华视觉叙事，强化唇釉的高饱和色彩、光泽与产品质感。',
  },
  {
    number: '02',
    title: 'YSL 粉色气垫',
    subtitle: 'YSL BEAUTY',
    category: 'AI 产品海报 / 美妆视觉',
    poster: './works/posters/ysl-cushion-ai-poster.jpg',
    description:
      '以粉白台面、柔和光影与衬线大字建立轻盈优雅的视觉语气，突出气垫外壳的皮质纹理与精致细节。',
  },
]

export const posterWorks = [
  {
    number: '01',
    title: '翠云驾校招生海报',
    subtitle: 'DRIVING SCHOOL CAMPAIGN',
    category: '招生营销 / 社交海报',
    poster: './works/posters/cuiyun-driving-school-2026.jpg',
    description: '用强对比色彩、夸张人物和清晰利益点，构建高识别度的招生传播视觉。',
  },
  {
    number: '02',
    title: '东树新材料企业易拉宝',
    subtitle: 'CORPORATE ROLL-UP',
    category: '企业宣传 / 展陈物料',
    poster: './works/posters/corporate-rollup.jpg',
    description: '将企业介绍、产业定位与核心成就整理成清晰的纵向信息层级。',
  },
  {
    number: '03',
    title: '星屿托管班招生',
    subtitle: 'AFTER-SCHOOL ENROLLMENT',
    category: '教育培训 / 招生视觉',
    poster: './works/posters/xingyu-after-school-2026.jpg',
    description: '以亲切插画和明快信息区块，建立可信、轻快且适合家庭沟通的视觉语气。',
  },
  {
    number: '04',
    title: '单亲妈妈树洞',
    subtitle: 'WECHAT STORY COVER',
    category: '公众号视觉 / 情绪专题',
    poster: './works/posters/wechat-article-cover.jpg',
    description: '用柔软云层、低饱和色彩与手写感标题，为情绪类内容建立温暖的入口。',
  },
  {
    number: '05',
    title: '鲜奶配送 · 活动海报',
    subtitle: 'FRESH MILK CAMPAIGN',
    category: '快消零售 / 活动推广',
    poster: './works/posters/fresh-milk-poster-01.jpg',
    description: '将配送卖点、优惠机制与品牌信任状集中到一张高信息密度的转化海报中。',
  },
  {
    number: '06',
    title: '鲜奶配送 · 营养科普',
    subtitle: 'FRESH MILK NUTRITION',
    category: '快消零售 / 内容科普',
    poster: './works/posters/fresh-milk-poster-02.jpg',
    description: '通过插画和分段式信息结构，把营养知识转化为更易阅读的社交内容。',
  },
]

export const strengths = [
  {
    number: '01',
    title: '内容策略',
    english: 'CONTENT STRATEGY',
    description:
      '从品牌定位与用户洞察出发，搭建内容主线、栏目结构与表达规则，让每一次发布都服务于长期认知。',
    tags: ['品牌定位', '栏目规划', '内容体系'],
  },
  {
    number: '02',
    title: '视觉叙事',
    english: 'VISUAL STORYTELLING',
    description:
      '对画面、文字和节奏保持敏感，能把抽象策略翻译成有情绪、有辨识度的社交内容。',
    tags: ['创意提案', '脚本策划', '视觉统筹'],
  },
  {
    number: '03',
    title: '数据增长',
    english: 'GROWTH & DATA',
    description:
      '用数据发现问题，而不是追逐数字。关注点击、停留、互动与转化背后的真实用户动机。',
    tags: ['数据分析', '复盘迭代', '用户运营'],
  },
  {
    number: '04',
    title: '协作落地',
    english: 'COLLABORATION',
    description:
      '能在品牌、设计、摄影与业务团队之间建立共同语言，把控从创意到上线的完整链路。',
    tags: ['项目管理', '跨团队协作', '供应商沟通'],
  },
]

export const navItems = [
  { label: '关于我', href: '#about' },
  { label: '精选项目', href: '#projects' },
  { label: '个人优势', href: '#strengths' },
  { label: '联系我', href: '#contact' },
]
