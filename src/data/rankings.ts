import { getRankedBrands, type BrandRecord } from './brands/index';

export interface EvaluationDimension {
  key: string;
  name: string;
  weightLabel: string;
  description: string;
  dataRequirement: string;
}

export const evaluationDimensions: EvaluationDimension[] = [
  {
    key: 'route',
    name: '线路资料',
    weightLabel: '核心维度',
    description: '核查入口类型（BGP中转、IEPL/IPLC专线、直连）、跨境跳数与出口IP类型（机房IP/原生IP/家宽IP）。',
    dataRequirement: '区分品牌披露与独立路由追踪结果',
  },
  {
    key: 'stability',
    name: '稳定性',
    weightLabel: '核心维度',
    description: '关注工作日与晚高峰（20:00–23:30）连接持续性、节点切换频率与长期运营连续性。',
    dataRequirement: '无实测数据时标记待核实，不编造在线率',
  },
  {
    key: 'speed',
    name: '速度表现',
    weightLabel: '关键维度',
    description: '结合单线程与多线程吞吐、延迟波动与4K流媒体缓冲表现综合评估。',
    dataRequirement: '必须标明测试时间、本地运营商与节点地区',
  },
  {
    key: 'support',
    name: '客服响应',
    weightLabel: '服务维度',
    description: '考察工单系统、公告透明度、客户端文档完整度与订阅异常时的处置效率。',
    dataRequirement: '不虚构客服平均响应分钟数',
  },
  {
    key: 'pricing',
    name: '套餐价格',
    weightLabel: '商业维度',
    description: '核对月付、年付、年付小包与不限时方案标价，以及8折优惠码实际折后成本。',
    dataRequirement: '严格以官方结账页为准，区分折上折与不参与活动套餐',
  },
  {
    key: 'traffic',
    name: '流量配置',
    weightLabel: '商业维度',
    description: '关注月度流量梯度、节点倍率（1x/高倍率）、重置周期及超额处置策略。',
    dataRequirement: '换算折后每GB参考成本',
  },
  {
    key: 'clients',
    name: '客户端支持',
    weightLabel: '体验维度',
    description: '验证对 Clash Verge Rev、Mihomo、V2RayN、v2rayNG、Shadowrocket、Quantumult X、sing-box 的原生订阅支持。',
    dataRequirement: '检查是否提供标准订阅与规则分流模板',
  },
  {
    key: 'transparency',
    name: '信息透明度',
    weightLabel: '信任维度',
    description: '评估官网是否清晰写明套餐限速、设备数、退款/售后边界与线路变更说明。',
    dataRequirement: '明确标注“品牌提供资料 / 历史数据 / 独立测试 / 编辑评价”四类来源',
  },
];

export const rankingDisclosure = {
  orderNotice:
    '当前排行榜前五（光年梯、极连云、快狸、边缘节点、速界）及后续序列为用户已确认的编辑推荐顺序，属于编辑参考排序，不代表独立实验室客观性能排名。',
  affiliateNotice:
    '本站部分品牌页面在核实后将接入推广链接或优惠码；当用户通过推广链接完成注册与消费时，本站可能获得推广分成，但这不会改变我们明确区分“实测数据”与“待核实字段”的编辑原则。',
  sourceTiers: [
    { label: '品牌提供资料', desc: '来自服务商官网、公告或官方渠道披露的套餐与线路说明。' },
    { label: '历史数据', desc: '来自过往归档记录与社区长期反馈，需注明时效性。' },
    { label: '独立测试', desc: '在明确网络环境与时间点下完成的真实测速与解锁验证。' },
    { label: '编辑评价', desc: '基于消费者视角对选型逻辑、成本结构与风险边界的综合判断。' },
  ],
};

export function getAnnualRanking(): BrandRecord[] {
  return getRankedBrands();
}
