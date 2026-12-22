export type ClusterKey =
  | 'ranking'
  | 'reviews'
  | 'comparisons'
  | 'routes'
  | 'protocols'
  | 'clients'
  | 'ai'
  | 'streaming'
  | 'guides'
  | 'faq';

export interface ClusterMeta {
  key: ClusterKey;
  eyebrow: string;
  label: string;
  title: string;
  seoTitle: string;
  description: string;
  lead: string;
  relatedHubs: Array<{ label: string; href: string }>;
}

export const clusters: Record<ClusterKey, ClusterMeta> = {
  ranking: {
    key: 'ranking',
    eyebrow: 'ANNUAL RANKING · 年度机场推荐',
    label: '2027机场推荐',
    title: '2027年度机场推荐排行榜与细分榜单',
    seoTitle: '2027机场排行榜｜稳定机场、高速机场、性价比与便宜机场推荐｜2027机场推荐',
    description: '集中收录2027年度机场排行榜、稳定机场、高速机场、性价比机场、便宜机场与2027梯子推荐专题，附透明评价维度与待核实说明。',
    lead: '按稳定性、速度、性价比、低预算与综合梯子五大选型维度拆解2027年度机场选择逻辑。',
    relatedHubs: [
      { label: '机场品牌数据库', href: '/brands/' },
      { label: '品牌深度测评', href: '/reviews/' },
      { label: '品牌横向对比', href: '/comparisons/' },
      { label: '套餐价格与每GB成本', href: '/pricing/' },
    ],
  },
  reviews: {
    key: 'reviews',
    eyebrow: 'BRAND REVIEWS · 品牌深度测评',
    label: '品牌测评',
    title: '2027机场品牌深度测评中心',
    seoTitle: '2027机场测评｜光年梯、极连云、快狸等全品牌深度评测报告｜2027机场推荐',
    description: '汇总光年梯、极连云、快狸、边缘节点、速界、神行加速、云界线、榴莲云、环球梯、大佬云、闪电鼠等全部收录品牌的独立深度测评报告。',
    lead: '每家收录品牌均独立撰写消费者视角深度测评，明确区分已确认规则、客观技术框架与待核实字段。',
    relatedHubs: [
      { label: '2027年度机场排行榜', href: '/ranking/' },
      { label: '机场品牌数据库', href: '/brands/' },
      { label: '品牌两两对比', href: '/comparisons/' },
      { label: '8折优惠码规则', href: '/coupons/' },
    ],
  },
  comparisons: {
    key: 'comparisons',
    eyebrow: 'COMPARISONS · 品牌与套餐对比',
    label: '品牌对比',
    title: '2027机场品牌与套餐横向对比',
    seoTitle: '2027机场对比｜光年梯vs极连云、快狸、年付及不限时套餐对比｜2027机场推荐',
    description: '提供光年梯与极连云、快狸、边缘节点与速界等热门品牌两两对比，以及年付、不限时流量与不同月流量套餐的深度成本分析。',
    lead: '用统一的成本公式、风险边界与使用场景对比不同品牌和计费周期，帮你做出不后悔的选择。',
    relatedHubs: [
      { label: '2027机场排行榜', href: '/ranking/' },
      { label: '套餐价格数据库', href: '/pricing/' },
      { label: '优惠码与8折计算', href: '/coupons/' },
      { label: '全部品牌测评', href: '/reviews/' },
    ],
  },
  routes: {
    key: 'routes',
    eyebrow: 'ROUTES & IP · 线路与出口IP专题',
    label: '线路与协议',
    title: '机场线路技术与出口IP深度专题',
    seoTitle: 'IEPL、IPLC专线、BGP中转、直连与原生IP/家宽IP全解析｜2027机场推荐',
    description: '系统解析 IEPL、IPLC 国际专线、BGP 多线中转、直连线路及原生 IP、家宽住宅 IP、ISP IP 与机房 IP 的技术差异与选购要点。',
    lead: '看懂跨境传输链路与出口IP属性，远离营销话术，按实际业务场景匹配线路等级。',
    relatedHubs: [
      { label: '代理协议专题', href: '/protocols/' },
      { label: 'AI 网络环境指南', href: '/ai/' },
      { label: '流媒体解锁专题', href: '/streaming/' },
      { label: '晚高峰卡顿排查', href: '/faq/' },
    ],
  },
  protocols: {
    key: 'protocols',
    eyebrow: 'PROTOCOLS · 代理协议知识库',
    label: '代理协议',
    title: '主流代理协议对比与演进指南',
    seoTitle: 'SS、V2Ray、Trojan、VLESS、Hysteria2、TUIC与sing-box协议指南｜2027机场推荐',
    description: '深入对比 Shadowsocks (SS/SSR)、V2Ray (VMess/VLESS)、Trojan、Hysteria2、TUIC 与 sing-box 内核在抗干扰、延迟与客户端兼容性上的差异。',
    lead: '从经典 TCP 代理到现代 QUIC/UDP 传输，梳理 2027 年值得优先关注的协议栈与内核组合。',
    relatedHubs: [
      { label: '线路技术专题', href: '/routes/' },
      { label: '全平台客户端教程', href: '/clients/' },
      { label: '故障排查手册', href: '/faq/' },
    ],
  },
  clients: {
    key: 'clients',
    eyebrow: 'CLIENT HANDBOOK · 全平台客户端',
    label: '客户端教程',
    title: '全平台机场客户端安装与配置教程',
    seoTitle: 'Windows、Mac、Android、iOS、Linux机场客户端教程｜Clash、小火箭、V2RayN｜2027机场推荐',
    description: '提供 Windows (Clash Verge Rev/V2RayN/FlClash)、macOS (Mihomo Party/sing-box)、Android (v2rayNG)、iOS (Shadowrocket/Quantumult X/Stash) 与 Linux 完整配置教程。',
    lead: '覆盖五大主流操作系统，提供规范的订阅导入、分流规则、TUN 模式与系统代理配置流程。',
    relatedHubs: [
      { label: '订阅与倍率入门', href: '/guides/' },
      { label: '连接超时与订阅故障排查', href: '/faq/' },
      { label: '代理协议指南', href: '/protocols/' },
    ],
  },
  ai: {
    key: 'ai',
    eyebrow: 'AI NETWORKING · AI网络环境专题',
    label: 'AI指南',
    title: 'ChatGPT、Claude、Gemini、Codex 网络环境指南',
    seoTitle: '2027 AI机场推荐｜ChatGPT、Claude、Gemini、Codex稳定线路与防风控指南｜2027机场推荐',
    description: '专为 AI 开发者与高频问答用户整理 ChatGPT、OpenAI、Claude、Gemini、Codex 的纯净IP要求、固定落地策略、终端代理与连接失败排查。',
    lead: '面向 AI 时代高风控与长连接诉求，从出口IP纯净度到终端 CLI 代理全面解析。',
    relatedHubs: [
      { label: '原生IP与家宽IP指南', href: '/routes/native-ip-and-residential-ip/' },
      { label: '2027稳定机场推荐', href: '/ranking/2027-stable-airports/' },
      { label: '客户端配置中心', href: '/clients/' },
    ],
  },
  streaming: {
    key: 'streaming',
    eyebrow: 'STREAMING · 流媒体解锁专题',
    label: '流媒体',
    title: 'Netflix、Disney+、YouTube、TikTok 流媒体解锁指南',
    seoTitle: 'Netflix、Disney+、YouTube、TikTok流媒体解锁机场与地区限制指南｜2027机场推荐',
    description: '解析 Netflix 非自制剧、Disney+、YouTube 4K 与 TikTok 地区限制识别原理，对比原生 IP 与 DNS 解锁的稳定性差异。',
    lead: '厘清流媒体版权地区判定机制，按观影与出海创作需求合理选择解锁节点。',
    relatedHubs: [
      { label: '原生IP与家宽IP专题', href: '/routes/native-ip-and-residential-ip/' },
      { label: '2027高速机场推荐', href: '/ranking/2027-fast-airports/' },
      { label: 'AI 网络专题', href: '/ai/' },
    ],
  },
  guides: {
    key: 'guides',
    eyebrow: 'BEGINNER GUIDES · 新手网络知识',
    label: '网络知识',
    title: '机场新手入门与选购基础知识库',
    seoTitle: '机场是什么？怎么购买、注册、使用及订阅倍率全解｜2027机场推荐',
    description: '零基础读懂机场是什么、如何安全注册购买、订阅链接与节点含义、1倍倍率与高倍率区别以及流量不够用时的优化策略。',
    lead: '用清晰无门槛的语言讲透所有基础概念，帮助新手少走弯路、避免低价与倍率陷阱。',
    relatedHubs: [
      { label: '全平台客户端教程', href: '/clients/' },
      { label: '故障排查手册', href: '/faq/' },
      { label: '2027机场排行榜', href: '/ranking/' },
    ],
  },
  faq: {
    key: 'faq',
    eyebrow: 'TROUBLESHOOTING · 故障排查手册',
    label: '故障排查',
    title: '机场连接故障、节点超时与DNS问题排查中心',
    seoTitle: '机场连不上、节点超时、订阅失效、DNS泄露与晚高峰卡顿排查｜2027机场推荐',
    description: '系统化定位并解决机场连接失败、节点全红超时、订阅链接更新失败、DNS 污染泄露以及晚高峰速度骤降等常见网络问题。',
    lead: '按“本地网络 → 客户端内核 → 订阅配置 → 节点线路”四层排错顺序快速恢复稳定连接。',
    relatedHubs: [
      { label: '全平台客户端教程', href: '/clients/' },
      { label: '线路技术专题', href: '/routes/' },
      { label: '新手入门知识', href: '/guides/' },
    ],
  },
};

export const clusterKeys = Object.keys(clusters) as ClusterKey[];
