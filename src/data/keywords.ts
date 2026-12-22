export type SearchIntent = 'informational' | 'commercial' | 'comparative' | 'transactional' | 'navigational';
export type KeywordPriority = 'P0' | 'P1' | 'P2';
export type KeywordStatus = 'mapped' | 'published' | 'planned';

export interface KeywordRecord {
  keyword: string;
  category: string;
  intent: SearchIntent;
  targetUrl: string;
  contentType: string;
  priority: KeywordPriority;
  relatedKeywords: string[];
  status: KeywordStatus;
  lastUpdated: string;
}

const UPDATED = '2026-12-22';

function makeGroup(
  category: string,
  items: Array<[string, SearchIntent, string, string, KeywordPriority, string[]]>
): KeywordRecord[] {
  return items.map(([keyword, intent, targetUrl, contentType, priority, relatedKeywords]) => ({
    keyword,
    category,
    intent,
    targetUrl,
    contentType,
    priority,
    relatedKeywords,
    status: 'published',
    lastUpdated: UPDATED,
  }));
}

export const keywords: KeywordRecord[] = [
  // 08.1 年度关键词
  ...makeGroup('年度关键词', [
    ['2027机场推荐', 'commercial', '/', '首页', 'P0', ['2027机场排行榜', '2027梯子推荐', '机场推荐']],
    ['2027机场排行榜', 'commercial', '/ranking/2027-airport-ranking/', '年度排行专题', 'P0', ['2027机场排名', '2027机场推荐']],
    ['2027机场排名', 'commercial', '/ranking/2027-airport-ranking/', '年度排行专题', 'P0', ['2027机场排行榜', '机场排名']],
    ['2027机场测评', 'comparative', '/reviews/', '品牌测评中心', 'P0', ['2027机场评测', '机场测评']],
    ['2027机场评测', 'comparative', '/reviews/', '品牌测评中心', 'P1', ['2027机场测评', '机场评测']],
    ['2027机场对比', 'comparative', '/comparisons/', '品牌对比中心', 'P0', ['机场对比', '光年梯和极连云哪个好']],
    ['2027机场大全', 'navigational', '/brands/', '品牌数据库', 'P1', ['机场大全', '机场品牌']],
    ['2027梯子推荐', 'commercial', '/ranking/2027-proxy-recommendations/', '年度梯子专题', 'P0', ['2027梯子排行榜', '2027机场推荐']],
    ['2027梯子排行榜', 'commercial', '/ranking/2027-proxy-recommendations/', '年度梯子专题', 'P1', ['2027梯子推荐', '2027机场排行榜']],
    ['2027稳定机场', 'commercial', '/ranking/2027-stable-airports/', '稳定机场专题', 'P0', ['稳定机场推荐', '2027机场推荐']],
    ['2027性价比机场', 'commercial', '/ranking/2027-value-airports/', '性价比专题', 'P0', ['性价比机场', '2027便宜机场']],
    ['2027高速机场', 'commercial', '/ranking/2027-fast-airports/', '高速机场专题', 'P1', ['高速机场', '低延迟机场']],
    ['2027便宜机场', 'commercial', '/ranking/2027-budget-airports/', '便宜机场专题', 'P1', ['便宜机场', '低价机场']],
    ['2027AI机场推荐', 'commercial', '/ai/', 'AI专题中心', 'P0', ['AI机场推荐', 'ChatGPT机场推荐']],
  ]),

  // 08.2 核心机场关键词
  ...makeGroup('核心机场关键词', [
    ['机场推荐', 'commercial', '/', '首页', 'P0', ['2027机场推荐', '稳定机场推荐']],
    ['机场排行', 'commercial', '/ranking/', '排行榜中心', 'P0', ['机场排名', '机场排行榜']],
    ['机场排名', 'commercial', '/ranking/', '排行榜中心', 'P0', ['机场排行', '2027机场排名']],
    ['机场排行榜', 'commercial', '/ranking/', '排行榜中心', 'P0', ['2027机场排行榜', '机场排行']],
    ['机场评测', 'comparative', '/reviews/', '品牌测评中心', 'P0', ['机场测评', '2027机场测评']],
    ['机场测评', 'comparative', '/reviews/', '品牌测评中心', 'P0', ['机场评测', '品牌深度测评']],
    ['机场对比', 'comparative', '/comparisons/', '品牌对比中心', 'P0', ['2027机场对比', '机场套餐对比']],
    ['机场导航', 'navigational', '/brands/', '品牌数据库', 'P1', ['机场大全', '机场品牌']],
    ['机场大全', 'navigational', '/brands/', '品牌数据库', 'P1', ['2027机场大全', '机场服务商']],
    ['机场品牌', 'navigational', '/brands/', '品牌数据库', 'P1', ['光年梯', '极连云', '快狸']],
    ['机场服务商', 'commercial', '/brands/', '品牌数据库', 'P1', ['机场品牌', '机场购买指南']],
    ['机场购买指南', 'informational', '/guides/what-is-airport-and-buying-guide/', '新手选购指南', 'P0', ['机场怎么购买', '机场选择指南']],
    ['机场选择指南', 'informational', '/guides/what-is-airport-and-buying-guide/', '新手选购指南', 'P0', ['机场怎么选择', '机场购买指南']],
  ]),

  // 08.3 稳定性关键词
  ...makeGroup('稳定性关键词', [
    ['稳定机场', 'commercial', '/ranking/2027-stable-airports/', '稳定机场专题', 'P0', ['2027稳定机场', '稳定机场推荐']],
    ['稳定机场推荐', 'commercial', '/ranking/2027-stable-airports/', '稳定机场专题', 'P0', ['稳定机场', '长期稳定机场']],
    ['长期稳定机场', 'commercial', '/ranking/2027-stable-airports/', '稳定机场专题', 'P1', ['靠谱机场', '稳定机场推荐']],
    ['靠谱机场', 'commercial', '/ranking/2027-stable-airports/', '稳定机场专题', 'P1', ['长期稳定机场', '稳定机场']],
    ['高速机场', 'commercial', '/ranking/2027-fast-airports/', '高速机场专题', 'P0', ['2027高速机场', '低延迟机场']],
    ['低延迟机场', 'commercial', '/ranking/2027-fast-airports/', '高速机场专题', 'P1', ['高速机场', 'IEPL机场']],
    ['晚高峰稳定机场', 'commercial', '/ranking/2027-stable-airports/', '稳定机场专题', 'P0', ['机场晚高峰为什么卡', 'IEPL机场']],
    ['节点稳定机场', 'commercial', '/ranking/2027-stable-airports/', '稳定机场专题', 'P2', ['稳定机场', '网络稳定机场']],
    ['网络稳定机场', 'commercial', '/ranking/2027-stable-airports/', '稳定机场专题', 'P2', ['节点稳定机场', '机场线路稳定性']],
    ['机场线路稳定性', 'informational', '/routes/bgp-relay-vs-direct/', '线路技术专题', 'P1', ['中转线路', 'IEPL机场']],
  ]),

  // 08.4 商业关键词
  ...makeGroup('商业关键词', [
    ['便宜机场', 'commercial', '/ranking/2027-budget-airports/', '便宜机场专题', 'P0', ['低价机场', '性价比机场']],
    ['低价机场', 'commercial', '/ranking/2027-budget-airports/', '便宜机场专题', 'P1', ['便宜机场', '平价机场']],
    ['一元机场', 'commercial', '/ranking/2027-budget-airports/', '便宜机场专题', 'P1', ['一分机场', '便宜机场']],
    ['一分机场', 'commercial', '/ranking/2027-budget-airports/', '便宜机场专题', 'P2', ['一元机场', '低价机场']],
    ['性价比机场', 'commercial', '/ranking/2027-value-airports/', '性价比专题', 'P0', ['2027性价比机场', '平价机场']],
    ['平价机场', 'commercial', '/ranking/2027-value-airports/', '性价比专题', 'P1', ['性价比机场', '学生机场']],
    ['学生机场', 'commercial', '/ranking/2027-budget-airports/', '便宜机场专题', 'P1', ['平价机场', '便宜机场']],
    ['大流量机场', 'commercial', '/comparisons/monthly-traffic-plans-comparison/', '月流量对比专题', 'P1', ['机场套餐价格', '不同月流量套餐对比']],
    ['月付机场', 'commercial', '/pricing/', '套餐价格中心', 'P0', ['机场月付还是年付', '机场套餐价格']],
    ['季付机场', 'commercial', '/pricing/', '套餐价格中心', 'P2', ['月付机场', '年付机场']],
    ['年付机场', 'commercial', '/comparisons/annual-airport-plans/', '年付对比专题', 'P0', ['年付机场套餐对比', '机场月付还是年付']],
    ['不限时机场', 'commercial', '/comparisons/unlimited-time-traffic-plans/', '不限时对比专题', 'P0', ['永久流量机场', '不限时流量机场对比']],
    ['永久流量机场', 'commercial', '/comparisons/unlimited-time-traffic-plans/', '不限时对比专题', 'P1', ['不限时机场', '按量计费机场']],
    ['机场套餐价格', 'commercial', '/pricing/', '套餐价格中心', 'P0', ['每GB成本', '机场优惠码']],
    ['机场优惠码', 'transactional', '/coupons/', '优惠码专题', 'P0', ['机场折扣码', '机场优惠码怎么使用']],
    ['机场折扣码', 'transactional', '/coupons/', '优惠码专题', 'P1', ['机场优惠码', '机场活动']],
    ['机场活动', 'transactional', '/coupons/', '优惠码专题', 'P2', ['机场优惠码', '8折优惠码']],
  ]),

  // 08.5 线路关键词
  ...makeGroup('线路关键词', [
    ['中转机场', 'informational', '/routes/bgp-relay-vs-direct/', '线路对比专题', 'P0', ['中转线路', 'BGP机场']],
    ['BGP机场', 'informational', '/routes/bgp-relay-vs-direct/', '线路对比专题', 'P0', ['BGP线路', '中转机场']],
    ['直连机场', 'informational', '/routes/bgp-relay-vs-direct/', '线路对比专题', 'P1', ['直连线路', '线路对比']],
    ['IEPL机场', 'commercial', '/routes/iepl-iplc-dedicated-lines/', '专线解析专题', 'P0', ['IPLC机场', '专线机场']],
    ['IPLC机场', 'commercial', '/routes/iepl-iplc-dedicated-lines/', '专线解析专题', 'P0', ['IEPL机场', '国际专线机场']],
    ['专线机场', 'commercial', '/routes/iepl-iplc-dedicated-lines/', '专线解析专题', 'P0', ['IEPL机场', 'IPLC机场']],
    ['国际专线机场', 'commercial', '/routes/iepl-iplc-dedicated-lines/', '专线解析专题', 'P1', ['专线机场', 'IEPL机场']],
    ['中转线路', 'informational', '/routes/bgp-relay-vs-direct/', '线路对比专题', 'P1', ['中转机场', '线路选择']],
    ['BGP线路', 'informational', '/routes/bgp-relay-vs-direct/', '线路对比专题', 'P1', ['BGP机场', '多线BGP']],
    ['直连线路', 'informational', '/routes/bgp-relay-vs-direct/', '线路对比专题', 'P2', ['直连机场', '线路对比']],
    ['线路选择', 'informational', '/routes/', '线路专题中心', 'P1', ['线路对比', 'IEPL机场']],
    ['线路对比', 'comparative', '/routes/bgp-relay-vs-direct/', '线路对比专题', 'P1', ['线路选择', '中转线路']],
  ]),

  // 08.6 IP关键词
  ...makeGroup('IP关键词', [
    ['原生IP机场', 'commercial', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P0', ['原生IP节点', '流媒体解锁机场']],
    ['家宽IP机场', 'commercial', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P0', ['住宅IP机场', '静态住宅IP']],
    ['住宅IP机场', 'commercial', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P0', ['家宽IP机场', 'ISP IP']],
    ['静态住宅IP', 'informational', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P1', ['住宅IP节点', 'ISP IP']],
    ['ISP IP', 'informational', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P1', ['双ISP住宅IP', '机房IP']],
    ['机房IP', 'informational', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P1', ['数据中心IP', '纯净IP']],
    ['纯净IP', 'informational', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P1', ['原生IP节点', 'AI网络环境']],
    ['原生IP节点', 'informational', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P1', ['原生IP机场', 'Netflix机场']],
    ['住宅IP节点', 'informational', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P1', ['家宽IP机场', '机场出口IP']],
    ['机场出口IP', 'informational', '/routes/native-ip-and-residential-ip/', 'IP专题文章', 'P1', ['机房IP', '纯净IP']],
  ]),

  // 08.7 协议关键词
  ...makeGroup('协议关键词', [
    ['SS机场', 'informational', '/protocols/ss-ssr-v2ray-trojan-guide/', '经典协议专题', 'P1', ['Shadowsocks机场', 'SSR机场']],
    ['SSR机场', 'informational', '/protocols/ss-ssr-v2ray-trojan-guide/', '经典协议专题', 'P2', ['SS机场', 'Shadowsocks机场']],
    ['Shadowsocks机场', 'informational', '/protocols/ss-ssr-v2ray-trojan-guide/', '经典协议专题', 'P1', ['SS机场', 'Trojan机场']],
    ['V2Ray机场', 'informational', '/protocols/ss-ssr-v2ray-trojan-guide/', '经典协议专题', 'P0', ['VMess机场', 'VLESS机场']],
    ['Trojan机场', 'informational', '/protocols/ss-ssr-v2ray-trojan-guide/', '经典协议专题', 'P0', ['VLESS机场', 'V2Ray机场']],
    ['VLESS机场', 'informational', '/protocols/vless-hysteria2-tuic-singbox/', '现代协议专题', 'P0', ['VMess机场', 'Reality协议']],
    ['VMess机场', 'informational', '/protocols/ss-ssr-v2ray-trojan-guide/', '经典协议专题', 'P1', ['V2Ray机场', 'VLESS机场']],
    ['Hysteria2机场', 'informational', '/protocols/vless-hysteria2-tuic-singbox/', '现代协议专题', 'P0', ['TUIC机场', 'QUIC代理协议']],
    ['TUIC机场', 'informational', '/protocols/vless-hysteria2-tuic-singbox/', '现代协议专题', 'P1', ['Hysteria2机场', 'sing-box机场']],
    ['sing-box机场', 'informational', '/protocols/vless-hysteria2-tuic-singbox/', '现代协议专题', 'P0', ['sing-box客户端', 'Hysteria2机场']],
  ]),

  // 08.8 Windows关键词
  ...makeGroup('Windows关键词', [
    ['Windows机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P0', ['Windows机场客户端', 'Windows梯子']],
    ['Windows机场客户端', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P0', ['Clash Verge Rev机场', 'V2RayN机场']],
    ['Windows梯子', 'commercial', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P1', ['Windows机场', 'Clash机场']],
    ['Clash机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P0', ['Clash Verge机场', 'Clash Meta机场']],
    ['Clash for Windows机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P1', ['Clash Verge Rev机场', 'Mihomo机场']],
    ['Clash Verge机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P1', ['Clash Verge Rev机场', 'Clash Meta机场']],
    ['Clash Verge Rev机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P0', ['Mihomo机场', 'FlClash机场']],
    ['Clash Meta机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P1', ['Mihomo机场', 'Clash Verge Rev机场']],
    ['Mihomo机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P1', ['Clash Meta机场', 'Mihomo Party']],
    ['V2RayN机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P0', ['Windows机场客户端', 'sing-box核心']],
    ['FlClash机场', 'informational', '/clients/windows-clash-verge-rev-v2rayn/', 'Windows客户端专题', 'P1', ['FlClash安卓', 'FlClash Mac']],
  ]),

  // 08.9 Mac关键词
  ...makeGroup('Mac关键词', [
    ['Mac机场', 'informational', '/clients/macos-clash-mihomo-singbox/', 'macOS客户端专题', 'P0', ['Mac梯子', 'macOS机场客户端']],
    ['Mac梯子', 'commercial', '/clients/macos-clash-mihomo-singbox/', 'macOS客户端专题', 'P1', ['Mac机场', 'Clash Mac']],
    ['macOS机场客户端', 'informational', '/clients/macos-clash-mihomo-singbox/', 'macOS客户端专题', 'P0', ['Clash Verge Rev Mac', 'Mihomo Party']],
    ['Clash Mac', 'informational', '/clients/macos-clash-mihomo-singbox/', 'macOS客户端专题', 'P1', ['Clash Verge Rev Mac', 'Mac机场']],
    ['Clash Verge Rev Mac', 'informational', '/clients/macos-clash-mihomo-singbox/', 'macOS客户端专题', 'P0', ['Mihomo Party', 'FlClash Mac']],
    ['Mihomo Party', 'informational', '/clients/macos-clash-mihomo-singbox/', 'macOS客户端专题', 'P1', ['Clash Verge Rev Mac', 'Mihomo机场']],
    ['sing-box Mac', 'informational', '/clients/macos-clash-mihomo-singbox/', 'macOS客户端专题', 'P1', ['sing-box机场', 'macOS机场客户端']],
    ['FlClash Mac', 'informational', '/clients/macos-clash-mihomo-singbox/', 'macOS客户端专题', 'P2', ['FlClash机场', 'Clash Verge Rev Mac']],
  ]),

  // 08.10 Android关键词
  ...makeGroup('Android关键词', [
    ['Android机场', 'informational', '/clients/android-v2rayng-flclash/', 'Android客户端专题', 'P0', ['安卓机场推荐', '安卓机场客户端']],
    ['安卓机场推荐', 'commercial', '/clients/android-v2rayng-flclash/', 'Android客户端专题', 'P0', ['安卓梯子', 'v2rayNG机场']],
    ['安卓梯子', 'commercial', '/clients/android-v2rayng-flclash/', 'Android客户端专题', 'P1', ['安卓机场推荐', 'Android机场']],
    ['安卓机场客户端', 'informational', '/clients/android-v2rayng-flclash/', 'Android客户端专题', 'P0', ['v2rayNG机场', 'FlClash安卓']],
    ['v2rayNG机场', 'informational', '/clients/android-v2rayng-flclash/', 'Android客户端专题', 'P0', ['安卓机场客户端', 'Clash Meta安卓']],
    ['Clash Meta安卓', 'informational', '/clients/android-v2rayng-flclash/', 'Android客户端专题', 'P1', ['FlClash安卓', 'v2rayNG机场']],
    ['FlClash安卓', 'informational', '/clients/android-v2rayng-flclash/', 'Android客户端专题', 'P1', ['FlClash机场', 'sing-box安卓']],
    ['sing-box安卓', 'informational', '/clients/android-v2rayng-flclash/', 'Android客户端专题', 'P1', ['sing-box机场', 'v2rayNG机场']],
  ]),

  // 08.11 iOS关键词
  ...makeGroup('iOS关键词', [
    ['iOS机场', 'informational', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P0', ['iPhone机场', '苹果机场推荐']],
    ['iPhone机场', 'informational', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P1', ['iOS机场', '小火箭机场']],
    ['苹果机场推荐', 'commercial', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P0', ['苹果梯子', 'Shadowrocket机场']],
    ['苹果梯子', 'commercial', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P1', ['苹果机场推荐', 'iOS机场']],
    ['Shadowrocket机场', 'informational', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P0', ['小火箭机场', 'Quantumult X机场']],
    ['小火箭机场', 'informational', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P0', ['Shadowrocket机场', 'iOS机场']],
    ['Quantumult X机场', 'informational', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P1', ['Stash机场', 'Shadowrocket机场']],
    ['Stash机场', 'informational', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P1', ['ClashMi机场', 'Quantumult X机场']],
    ['ClashMi机场', 'informational', '/clients/ios-shadowrocket-quantumultx-stash/', 'iOS客户端专题', 'P2', ['Stash机场', 'Shadowrocket机场']],
  ]),

  // 08.12 Linux关键词
  ...makeGroup('Linux关键词', [
    ['Linux机场', 'informational', '/clients/linux-mihomo-singbox/', 'Linux客户端专题', 'P1', ['Linux梯子', 'Linux机场客户端']],
    ['Linux梯子', 'commercial', '/clients/linux-mihomo-singbox/', 'Linux客户端专题', 'P2', ['Linux机场', 'Ubuntu代理客户端']],
    ['Linux机场客户端', 'informational', '/clients/linux-mihomo-singbox/', 'Linux客户端专题', 'P1', ['Mihomo Linux', 'sing-box Linux']],
    ['Ubuntu代理客户端', 'informational', '/clients/linux-mihomo-singbox/', 'Linux客户端专题', 'P1', ['Linux Clash', 'Linux机场客户端']],
    ['Linux Clash', 'informational', '/clients/linux-mihomo-singbox/', 'Linux客户端专题', 'P1', ['Mihomo Linux', 'Clash Verge Rev']],
    ['Mihomo Linux', 'informational', '/clients/linux-mihomo-singbox/', 'Linux客户端专题', 'P1', ['Linux Clash', 'sing-box Linux']],
    ['sing-box Linux', 'informational', '/clients/linux-mihomo-singbox/', 'Linux客户端专题', 'P1', ['Mihomo Linux', 'TUN模式']],
  ]),

  // 08.13 AI关键词
  ...makeGroup('AI关键词', [
    ['AI机场推荐', 'commercial', '/ai/', 'AI专题中心', 'P0', ['2027AI机场推荐', 'ChatGPT机场推荐']],
    ['ChatGPT机场推荐', 'commercial', '/ai/chatgpt-openai-network-guide/', 'ChatGPT专题', 'P0', ['OpenAI机场', 'ChatGPT连接失败']],
    ['Claude机场推荐', 'commercial', '/ai/claude-codex-network-guide/', 'Claude与Codex专题', 'P0', ['Claude无法访问', 'AI稳定线路']],
    ['Gemini机场推荐', 'commercial', '/ai/gemini-network-troubleshooting/', 'Gemini专题', 'P0', ['Gemini网络问题', 'AI机场推荐']],
    ['Codex机场推荐', 'commercial', '/ai/claude-codex-network-guide/', 'Claude与Codex专题', 'P1', ['Claude机场推荐', 'OpenAI机场']],
    ['OpenAI机场', 'commercial', '/ai/chatgpt-openai-network-guide/', 'ChatGPT专题', 'P0', ['ChatGPT机场推荐', 'AI网络环境']],
    ['AI稳定线路', 'informational', '/ai/claude-codex-network-guide/', 'Claude与Codex专题', 'P1', ['AI网络环境', '纯净IP']],
    ['AI网络环境', 'informational', '/ai/chatgpt-openai-network-guide/', 'ChatGPT专题', 'P1', ['AI稳定线路', '原生IP机场']],
    ['ChatGPT连接失败', 'informational', '/ai/chatgpt-openai-network-guide/', 'ChatGPT专题', 'P0', ['ChatGPT机场推荐', 'DNS问题']],
    ['Claude无法访问', 'informational', '/ai/claude-codex-network-guide/', 'Claude与Codex专题', 'P0', ['Claude机场推荐', '家宽IP机场']],
    ['Gemini网络问题', 'informational', '/ai/gemini-network-troubleshooting/', 'Gemini专题', 'P1', ['Gemini机场推荐', '地区限制排查']],
  ]),

  // 08.14 流媒体关键词
  ...makeGroup('流媒体关键词', [
    ['Netflix机场', 'commercial', '/streaming/netflix-disney-youtube-tiktok-guide/', '流媒体专题', 'P0', ['流媒体解锁机场', '原生IP机场']],
    ['Disney+机场', 'commercial', '/streaming/netflix-disney-youtube-tiktok-guide/', '流媒体专题', 'P1', ['Netflix机场', '流媒体节点']],
    ['YouTube机场', 'commercial', '/streaming/netflix-disney-youtube-tiktok-guide/', '流媒体专题', 'P1', ['4K流媒体机场', '高速机场']],
    ['TikTok机场', 'commercial', '/streaming/netflix-disney-youtube-tiktok-guide/', '流媒体专题', 'P0', ['家宽IP机场', '流媒体地区限制']],
    ['流媒体解锁机场', 'commercial', '/streaming/netflix-disney-youtube-tiktok-guide/', '流媒体专题', 'P0', ['Netflix机场', '原生IP节点']],
    ['流媒体节点', 'informational', '/streaming/netflix-disney-youtube-tiktok-guide/', '流媒体专题', 'P1', ['流媒体解锁机场', 'DNS解锁']],
    ['流媒体地区限制', 'informational', '/streaming/netflix-disney-youtube-tiktok-guide/', '流媒体专题', 'P1', ['Netflix机场', 'TikTok机场']],
  ]),

  // 08.15 新手问题与故障排查关键词
  ...makeGroup('新手问题关键词', [
    ['机场是什么', 'informational', '/guides/what-is-airport-and-buying-guide/', '新手入门专题', 'P0', ['机场怎么使用', '机场怎么购买']],
    ['机场怎么购买', 'informational', '/guides/what-is-airport-and-buying-guide/', '新手入门专题', 'P0', ['机场购买指南', '机场怎么注册']],
    ['机场怎么注册', 'informational', '/guides/what-is-airport-and-buying-guide/', '新手入门专题', 'P1', ['机场怎么购买', '机场怎么使用']],
    ['机场怎么使用', 'informational', '/guides/what-is-airport-and-buying-guide/', '新手入门专题', 'P0', ['机场订阅是什么', '客户端教程']],
    ['机场订阅是什么', 'informational', '/guides/subscription-nodes-and-multiplier/', '订阅与倍率专题', 'P0', ['机场节点是什么', '订阅失效怎么办']],
    ['机场节点是什么', 'informational', '/guides/subscription-nodes-and-multiplier/', '订阅与倍率专题', 'P1', ['机场订阅是什么', '机场倍率是什么意思']],
    ['机场倍率是什么意思', 'informational', '/guides/subscription-nodes-and-multiplier/', '订阅与倍率专题', 'P0', ['机场1倍倍率是什么意思', '机场流量不够怎么办']],
    ['机场1倍倍率是什么意思', 'informational', '/guides/subscription-nodes-and-multiplier/', '订阅与倍率专题', 'P1', ['机场倍率是什么意思', '流量计算']],
    ['机场怎么选择', 'informational', '/guides/what-is-airport-and-buying-guide/', '新手入门专题', 'P0', ['机场选择指南', '机场月付还是年付']],
    ['机场月付还是年付', 'comparative', '/comparisons/annual-airport-plans/', '年付对比专题', 'P0', ['年付机场', '月付机场']],
    ['机场流量不够怎么办', 'informational', '/guides/subscription-nodes-and-multiplier/', '订阅与倍率专题', 'P1', ['机场倍率是什么意思', '不限时机场']],
    ['机场为什么连接不上', 'informational', '/faq/connection-timeout-and-subscription-fix/', '故障排查手册', 'P0', ['机场节点超时怎么办', 'DNS问题']],
    ['机场节点超时怎么办', 'informational', '/faq/connection-timeout-and-subscription-fix/', '故障排查手册', 'P0', ['机场为什么连接不上', '订阅失效']],
    ['机场晚高峰为什么卡', 'informational', '/faq/peak-hour-lag-and-dns-troubleshooting/', '晚高峰与DNS排查', 'P0', ['晚高峰稳定机场', '中转线路']],
    ['机场优惠码怎么使用', 'informational', '/coupons/', '优惠码专题', 'P0', ['机场优惠码', '年付小包规则']],
  ]),

  // 08.16 品牌词与对比词扩展
  ...makeGroup('品牌与对比关键词', [
    ['光年梯测评', 'comparative', '/reviews/guangnianti-review/', '品牌深度测评', 'P0', ['光年梯', '光年梯和极连云哪个好']],
    ['极连云测评', 'comparative', '/reviews/jilianyun-review/', '品牌深度测评', 'P0', ['极连云', '光年梯和极连云哪个好']],
    ['快狸测评', 'comparative', '/reviews/kuaili-review/', '品牌深度测评', 'P0', ['快狸', '光年梯和快狸哪个好']],
    ['边缘节点测评', 'comparative', '/reviews/bianyuanjiedian-review/', '品牌深度测评', 'P1', ['边缘节点', '边缘节点和速界哪个好']],
    ['速界测评', 'comparative', '/reviews/sujie-review/', '品牌深度测评', 'P1', ['速界', '边缘节点和速界哪个好']],
    ['神行加速测评', 'comparative', '/reviews/shenxingjiasu-review/', '品牌深度测评', 'P1', ['神行加速', '2027机场测评']],
    ['云界线测评', 'comparative', '/reviews/yunjiexian-review/', '品牌深度测评', 'P1', ['云界线', '2027机场测评']],
    ['榴莲云测评', 'comparative', '/reviews/liulianyun-review/', '品牌深度测评', 'P1', ['榴莲云', '2027机场测评']],
    ['环球梯测评', 'comparative', '/reviews/huanqiuti-review/', '品牌深度测评', 'P1', ['环球梯', '2027机场测评']],
    ['大佬云测评', 'comparative', '/reviews/dalaoyun-review/', '品牌深度测评', 'P1', ['大佬云', '2027机场测评']],
    ['闪电鼠测评', 'comparative', '/reviews/shandianshu-review/', '品牌深度测评', 'P1', ['闪电鼠', '2027机场测评']],
    ['光年梯和极连云哪个好', 'comparative', '/comparisons/guangnianti-vs-jilianyun/', '品牌对比文章', 'P0', ['光年梯测评', '极连云测评']],
    ['光年梯和快狸哪个好', 'comparative', '/comparisons/guangnianti-vs-kuaili/', '品牌对比文章', 'P0', ['光年梯测评', '快狸测评']],
    ['极连云和快狸哪个好', 'comparative', '/comparisons/jilianyun-vs-kuaili/', '品牌对比文章', 'P1', ['极连云测评', '快狸测评']],
    ['边缘节点和速界哪个好', 'comparative', '/comparisons/bianyuanjiedian-vs-sujie/', '品牌对比文章', 'P1', ['边缘节点测评', '速界测评']],
    ['年付机场套餐对比', 'comparative', '/comparisons/annual-airport-plans/', '套餐对比文章', 'P0', ['年付机场', '机场月付还是年付']],
    ['不限时流量机场对比', 'comparative', '/comparisons/unlimited-time-traffic-plans/', '套餐对比文章', 'P0', ['不限时机场', '永久流量机场']],
    ['不同月流量套餐对比', 'comparative', '/comparisons/monthly-traffic-plans-comparison/', '套餐对比文章', 'P1', ['大流量机场', '机场套餐价格']],
  ]),
];

export function getKeywordsByCategory(): Record<string, KeywordRecord[]> {
  return keywords.reduce<Record<string, KeywordRecord[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}
