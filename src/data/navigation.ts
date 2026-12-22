import { getRankedBrands } from './brands/index';

export interface NavItem {
  label: string;
  href: string;
  children?: Array<{ label: string; href: string }>;
}

const brandReviewMenu = getRankedBrands().map((b) => ({
  label: `No.${String(b.editorialRank).padStart(2, '0')} ${b.name} 深度测评`,
  href: b.reviewUrl,
}));

export const primaryNav: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '2027机场推荐',
    href: '/ranking/',
    children: [
      { label: '2027机场推荐排行榜', href: '/ranking/2027-airport-ranking/' },
      { label: '2027稳定机场推荐', href: '/ranking/2027-stable-airports/' },
      { label: '2027高速机场推荐', href: '/ranking/2027-fast-airports/' },
      { label: '2027性价比机场推荐', href: '/ranking/2027-value-airports/' },
      { label: '2027便宜机场推荐', href: '/ranking/2027-budget-airports/' },
      { label: '2027梯子推荐总览', href: '/ranking/2027-proxy-recommendations/' },
    ],
  },
  {
    label: '机场排行榜',
    href: '/ranking/',
    children: [
      { label: '年度综合排行榜', href: '/ranking/' },
      { label: '品牌横向对比', href: '/comparisons/' },
      { label: '光年梯 vs 极连云', href: '/comparisons/guangnianti-vs-jilianyun/' },
      { label: '光年梯 vs 快狸', href: '/comparisons/guangnianti-vs-kuaili/' },
    ],
  },
  {
    label: '品牌测评',
    href: '/reviews/',
    children: [
      { label: '全部品牌深度测评（总览）', href: '/reviews/' },
      ...brandReviewMenu,
    ],
  },
  {
    label: '机场数据库',
    href: '/brands/',
    children: [
      { label: '全部品牌档案', href: '/brands/' },
      { label: '套餐与每GB对比', href: '/pricing/' },
      { label: '优惠码与8折规则', href: '/coupons/' },
    ],
  },
  {
    label: '套餐价格',
    href: '/pricing/',
    children: [
      { label: '全站套餐价格表', href: '/pricing/' },
      { label: '优惠码与折扣计算', href: '/coupons/' },
      { label: '年付机场套餐对比', href: '/comparisons/annual-airport-plans/' },
      { label: '不限时流量机场对比', href: '/comparisons/unlimited-time-traffic-plans/' },
    ],
  },
  {
    label: '线路与协议',
    href: '/routes/',
    children: [
      { label: '线路技术专题', href: '/routes/' },
      { label: 'IEPL与IPLC专线解析', href: '/routes/iepl-iplc-dedicated-lines/' },
      { label: 'BGP中转与直连对比', href: '/routes/bgp-relay-vs-direct/' },
      { label: '原生IP与家宽IP指南', href: '/routes/native-ip-and-residential-ip/' },
      { label: '代理协议知识库', href: '/protocols/' },
    ],
  },
  {
    label: '客户端教程',
    href: '/clients/',
    children: [
      { label: '全平台客户端中心', href: '/clients/' },
      { label: 'Windows · Clash Verge Rev / V2RayN', href: '/clients/windows-clash-verge-rev-v2rayn/' },
      { label: 'macOS · Clash / Mihomo / sing-box', href: '/clients/macos-clash-mihomo-singbox/' },
      { label: 'Android · v2rayNG / FlClash', href: '/clients/android-v2rayng-flclash/' },
      { label: 'iOS · Shadowrocket / Quantumult X', href: '/clients/ios-shadowrocket-quantumultx-stash/' },
      { label: 'Linux · Mihomo / sing-box', href: '/clients/linux-mihomo-singbox/' },
    ],
  },
  {
    label: 'AI指南',
    href: '/ai/',
    children: [
      { label: 'AI网络环境专题', href: '/ai/' },
      { label: 'ChatGPT与OpenAI机场指南', href: '/ai/chatgpt-openai-network-guide/' },
      { label: 'Claude与Codex稳定线路指南', href: '/ai/claude-codex-network-guide/' },
      { label: 'Gemini网络问题排查', href: '/ai/gemini-network-troubleshooting/' },
      { label: '流媒体解锁专题', href: '/streaming/' },
    ],
  },
  {
    label: '网络知识',
    href: '/guides/',
    children: [
      { label: '新手入门知识库', href: '/guides/' },
      { label: '机场是什么与选购指南', href: '/guides/what-is-airport-and-buying-guide/' },
      { label: '订阅、节点与倍率详解', href: '/guides/subscription-nodes-and-multiplier/' },
      { label: '故障排查手册', href: '/faq/' },
    ],
  },
];
