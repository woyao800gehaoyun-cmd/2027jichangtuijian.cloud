export type BillingCycle = 'monthly' | 'quarterly' | 'annual' | 'one-time';

export interface PackageRecord {
  id: string;
  brandSlug: string;
  brandName: string;
  packageName: string;
  originalPrice: number | null;
  discountedPrice: number | null;
  trafficGb: number | null;
  trafficLabel: string;
  billingCycle: BillingCycle;
  billingCycleLabel: string;
  isAnnual: boolean;
  isUnlimitedTime: boolean;
  isAnnualSmallPack: boolean;
  couponEligible: boolean;
  discountRate: number;
  costPerGb: number | null;
  recommended?: boolean;
  verificationStatus: 'verified' | 'pending';
  note: string;
  lastUpdated: string;
}

/**
 * 已确认的折扣计算公式：
 * - 普通月付套餐：允许使用8折优惠码 -> originalPrice * 0.8
 * - 普通年付套餐：允许折上折 -> originalPrice * 0.8
 * - 年付小包：不参与优惠码活动 -> 维持原价
 * - 实际支付价格以服务商结账页面为准
 */
export function calculateDiscountedPrice(
  originalPrice: number | null,
  isAnnualSmallPack: boolean,
  couponEligible = true,
  discountRate = 0.8
): number | null {
  if (originalPrice === null || !Number.isFinite(originalPrice) || originalPrice < 0) {
    return null;
  }
  if (isAnnualSmallPack || !couponEligible) {
    return Number(originalPrice.toFixed(2));
  }
  return Number((originalPrice * discountRate).toFixed(2));
}

export function calculateCostPerGb(price: number | null, trafficGb: number | null): number | null {
  if (price === null || trafficGb === null || trafficGb <= 0) {
    return null;
  }
  return Number((price / trafficGb).toFixed(4));
}

export function formatPrice(price: number | null): string {
  if (price === null) return '待核实';
  return `¥${price.toFixed(2)}`;
}

export function formatCostPerGb(cost: number | null): string {
  if (cost === null) return '待核实';
  return `¥${cost.toFixed(3)}/GB`;
}

interface RawPlan {
  brandSlug: string;
  brandName: string;
  packageName: string;
  originalPrice: number;
  trafficGb: number;
  trafficLabel: string;
  billingCycle: BillingCycle;
  isAnnualSmallPack?: boolean;
  couponEligible?: boolean;
  recommended?: boolean;
  note: string;
}

const cycleLabelMap: Record<BillingCycle, string> = {
  monthly: '月付',
  quarterly: '季付',
  annual: '年付',
  'one-time': '不限时',
};

const rawPlans: RawPlan[] = [
  // 1. 光年梯 (GNT80)
  { brandSlug: 'guangnianti', brandName: '光年梯', packageName: '基础套餐', originalPrice: 18, trafficGb: 120, trafficLabel: '120GB/月', billingCycle: 'monthly', note: '用码 GNT80 享 8 折，普通年付可折上折' },
  { brandSlug: 'guangnianti', brandName: '光年梯', packageName: '晋级版', originalPrice: 34, trafficGb: 220, trafficLabel: '220GB/月', billingCycle: 'monthly', note: '用码 GNT80 享 8 折，适合高频办公/AI主力' },
  { brandSlug: 'guangnianti', brandName: '光年梯', packageName: '专业版', originalPrice: 68, trafficGb: 450, trafficLabel: '450GB/月', billingCycle: 'monthly', note: '用码 GNT80 享 8 折，中重度影音与开发适用' },
  { brandSlug: 'guangnianti', brandName: '光年梯', packageName: '至尊版', originalPrice: 130, trafficGb: 1024, trafficLabel: '1TB/月', billingCycle: 'monthly', note: '用码 GNT80 享 8 折，大流量重度主力' },
  { brandSlug: 'guangnianti', brandName: '光年梯', packageName: '限时年付小包（主推）', originalPrice: 89, trafficGb: 600, trafficLabel: '50GB/月（全年600GB）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, recommended: true, note: '主推套餐；年付小包不参与优惠码，维持原价 ¥89' },
  { brandSlug: 'guangnianti', brandName: '光年梯', packageName: '不限时套餐（主推）', originalPrice: 89, trafficGb: 200, trafficLabel: '200GB 用完为止', billingCycle: 'one-time', couponEligible: true, recommended: true, note: '主推不限时流量包；用码 GNT80 试算 8 折，以结账页为准' },

  // 2. 极连云 (JLY888)
  { brandSlug: 'jilianyun', brandName: '极连云', packageName: '基础套餐', originalPrice: 18, trafficGb: 100, trafficLabel: '100GB/月', billingCycle: 'monthly', note: '用码 JLY888 享 8 折，普通年付可折上折' },
  { brandSlug: 'jilianyun', brandName: '极连云', packageName: '进阶套餐', originalPrice: 32, trafficGb: 200, trafficLabel: '200GB/月', billingCycle: 'monthly', note: '用码 JLY888 享 8 折，日常与开发主力档' },
  { brandSlug: 'jilianyun', brandName: '极连云', packageName: '旗舰套餐', originalPrice: 60, trafficGb: 500, trafficLabel: '500GB/月', billingCycle: 'monthly', note: '用码 JLY888 享 8 折，500G 档单价优势明显' },
  { brandSlug: 'jilianyun', brandName: '极连云', packageName: '尊享套餐', originalPrice: 122, trafficGb: 1024, trafficLabel: '1TB/月', billingCycle: 'monthly', note: '用码 JLY888 享 8 折，1T 大流量主力' },
  { brandSlug: 'jilianyun', brandName: '极连云', packageName: '不限时套餐', originalPrice: 399, trafficGb: 600, trafficLabel: '600GB 用完为止', billingCycle: 'one-time', couponEligible: true, note: '不限时大流量包；用码 JLY888 试算 8 折，以结账页为准' },
  { brandSlug: 'jilianyun', brandName: '极连云', packageName: '限时年付套餐（首推）', originalPrice: 96, trafficGb: 720, trafficLabel: '60GB/月（全年720GB）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, recommended: true, note: '首推年付限时小包；不参与优惠码活动，维持原价 ¥96' },

  // 3. 快狸 (kl888)
  { brandSlug: 'kuaili', brandName: '快狸', packageName: '基础套餐', originalPrice: 15, trafficGb: 50, trafficLabel: '50GB/月', billingCycle: 'monthly', note: '用码 kl888 享 8 折，低门槛轻量入门' },
  { brandSlug: 'kuaili', brandName: '快狸', packageName: '小狸', originalPrice: 22, trafficGb: 100, trafficLabel: '100GB/月', billingCycle: 'monthly', note: '用码 kl888 享 8 折，普通年付可折上折' },
  { brandSlug: 'kuaili', brandName: '快狸', packageName: '灵狸', originalPrice: 35, trafficGb: 250, trafficLabel: '250GB/月', billingCycle: 'monthly', recommended: true, note: '用码 kl888 享 8 折，250G 档位实用均衡' },
  { brandSlug: 'kuaili', brandName: '快狸', packageName: '夜狸', originalPrice: 95, trafficGb: 500, trafficLabel: '500GB/月', billingCycle: 'monthly', note: '用码 kl888 享 8 折' },
  { brandSlug: 'kuaili', brandName: '快狸', packageName: '天狸', originalPrice: 180, trafficGb: 1024, trafficLabel: '1TB/月', billingCycle: 'monthly', note: '用码 kl888 享 8 折' },

  // 4. 边缘节点 (xk808)
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', packageName: '极界·标准套餐', originalPrice: 23.5, trafficGb: 120, trafficLabel: '120GB/月', billingCycle: 'monthly', note: '用码 xk808 享 8 折，普通年付可折上折' },
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', packageName: '极界·专享套餐', originalPrice: 35, trafficGb: 200, trafficLabel: '200GB/月', billingCycle: 'monthly', recommended: true, note: '用码 xk808 享 8 折，200G 办公与开发常用档' },
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', packageName: '极界·进阶套餐', originalPrice: 50, trafficGb: 250, trafficLabel: '250GB/月', billingCycle: 'monthly', note: '用码 xk808 享 8 折' },
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', packageName: '极界·高级套餐', originalPrice: 100, trafficGb: 499, trafficLabel: '499GB/月', billingCycle: 'monthly', note: '用码 xk808 享 8 折' },
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', packageName: '限时年付', originalPrice: 89, trafficGb: 45, trafficLabel: '45GB（年付，是否月重置以官网为准）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, note: '年付小包不参与优惠码，维持原价 ¥89' },

  // 5. 速界 (sujie888)
  { brandSlug: 'sujie', brandName: '速界', packageName: '基础套餐', originalPrice: 15, trafficGb: 50, trafficLabel: '50GB/月', billingCycle: 'monthly', note: '用码 sujie888 享 8 折，轻量入门试水' },
  { brandSlug: 'sujie', brandName: '速界', packageName: '极速版', originalPrice: 25, trafficGb: 130, trafficLabel: '130GB/月', billingCycle: 'monthly', recommended: true, note: '用码 sujie888 享 8 折，日常主力常用档' },
  { brandSlug: 'sujie', brandName: '速界', packageName: '超速版', originalPrice: 50, trafficGb: 260, trafficLabel: '260GB/月', billingCycle: 'monthly', note: '用码 sujie888 享 8 折' },
  { brandSlug: 'sujie', brandName: '速界', packageName: '光速版', originalPrice: 99, trafficGb: 550, trafficLabel: '550GB/月', billingCycle: 'monthly', note: '用码 sujie888 享 8 折' },
  { brandSlug: 'sujie', brandName: '速界', packageName: '跃迁版', originalPrice: 200, trafficGb: 1024, trafficLabel: '1TB/月', billingCycle: 'monthly', note: '用码 sujie888 享 8 折' },

  // 6. 神行加速 (sx0077)
  { brandSlug: 'shenxingjiasu', brandName: '神行加速', packageName: '神行·性价比包', originalPrice: 19.88, trafficGb: 100, trafficLabel: '100GB/月', billingCycle: 'monthly', note: '用码 sx0077 享 8 折' },
  { brandSlug: 'shenxingjiasu', brandName: '神行加速', packageName: '神行·基础包', originalPrice: 24.88, trafficGb: 150, trafficLabel: '150GB/月', billingCycle: 'monthly', note: '用码 sx0077 享 8 折' },
  { brandSlug: 'shenxingjiasu', brandName: '神行加速', packageName: '神行·进阶包', originalPrice: 38.88, trafficGb: 300, trafficLabel: '300GB/月', billingCycle: 'monthly', note: '用码 sx0077 享 8 折' },
  { brandSlug: 'shenxingjiasu', brandName: '神行加速', packageName: '神行·尊享包', originalPrice: 68.88, trafficGb: 666, trafficLabel: '666GB/月', billingCycle: 'monthly', recommended: true, note: '用码 sx0077 享 8 折，大流量每GB成本突出' },
  { brandSlug: 'shenxingjiasu', brandName: '神行加速', packageName: '神行-年付特惠版', originalPrice: 96, trafficGb: 720, trafficLabel: '60GB/月（全年720GB）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, note: '年付小包不参与优惠码，维持原价 ¥96' },

  // 7. 云界线 (yjx888)
  { brandSlug: 'yunjiexian', brandName: '云界线', packageName: '性价包', originalPrice: 19.88, trafficGb: 100, trafficLabel: '100GB/月', billingCycle: 'monthly', note: '用码 yjx888 享 8 折' },
  { brandSlug: 'yunjiexian', brandName: '云界线', packageName: '基础包', originalPrice: 24.88, trafficGb: 150, trafficLabel: '150GB/月', billingCycle: 'monthly', note: '用码 yjx888 享 8 折' },
  { brandSlug: 'yunjiexian', brandName: '云界线', packageName: '进阶包', originalPrice: 38.88, trafficGb: 300, trafficLabel: '300GB/月', billingCycle: 'monthly', recommended: true, note: '用码 yjx888 享 8 折' },
  { brandSlug: 'yunjiexian', brandName: '云界线', packageName: '旗舰包', originalPrice: 68.88, trafficGb: 520, trafficLabel: '520GB/月', billingCycle: 'monthly', note: '用码 yjx888 享 8 折' },
  { brandSlug: 'yunjiexian', brandName: '云界线', packageName: '年付特惠', originalPrice: 96, trafficGb: 720, trafficLabel: '60GB/月（全年720GB）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, note: '年付小包不参与优惠码，维持原价 ¥96' },

  // 8. 榴莲云 (ll88)
  { brandSlug: 'liulianyun', brandName: '榴莲云', packageName: '小榴莲', originalPrice: 24, trafficGb: 140, trafficLabel: '140GB/月', billingCycle: 'monthly', note: '用码 ll88 享 8 折' },
  { brandSlug: 'liulianyun', brandName: '榴莲云', packageName: '好榴莲', originalPrice: 40, trafficGb: 260, trafficLabel: '260GB/月', billingCycle: 'monthly', note: '用码 ll88 享 8 折' },
  { brandSlug: 'liulianyun', brandName: '榴莲云', packageName: '猫山王', originalPrice: 60, trafficGb: 420, trafficLabel: '420GB/月', billingCycle: 'monthly', note: '用码 ll88 享 8 折' },
  { brandSlug: 'liulianyun', brandName: '榴莲云', packageName: '大黑刺', originalPrice: 100, trafficGb: 800, trafficLabel: '800GB/月', billingCycle: 'monthly', recommended: true, note: '用码 ll88 享 8 折，800G 大流量档' },
  { brandSlug: 'liulianyun', brandName: '榴莲云', packageName: '金枕小包·年付特惠版', originalPrice: 96, trafficGb: 720, trafficLabel: '60GB/月（全年720GB）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, note: '年付小包不参与优惠码，维持原价 ¥96' },

  // 9. 环球梯 (hq66)
  { brandSlug: 'huanqiuti', brandName: '环球梯', packageName: '环球轻享', originalPrice: 19, trafficGb: 110, trafficLabel: '110GB/月', billingCycle: 'monthly', note: '用码 hq66 享 8 折' },
  { brandSlug: 'huanqiuti', brandName: '环球梯', packageName: '环球畅享', originalPrice: 29, trafficGb: 200, trafficLabel: '200GB/月', billingCycle: 'monthly', note: '用码 hq66 享 8 折' },
  { brandSlug: 'huanqiuti', brandName: '环球梯', packageName: '环球畅游', originalPrice: 39, trafficGb: 280, trafficLabel: '280GB/月', billingCycle: 'monthly', note: '用码 hq66 享 8 折' },
  { brandSlug: 'huanqiuti', brandName: '环球梯', packageName: '环球进阶', originalPrice: 52, trafficGb: 420, trafficLabel: '420GB/月', billingCycle: 'monthly', recommended: true, note: '用码 hq66 享 8 折，中档单价实惠' },
  { brandSlug: 'huanqiuti', brandName: '环球梯', packageName: '环球学生套餐', originalPrice: 96, trafficGb: 720, trafficLabel: '60GB/月（全年720GB）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, note: '年付小包不参与优惠码，维持原价 ¥96' },

  // 10. 大佬云 (dly88)
  { brandSlug: 'dalaoyun', brandName: '大佬云', packageName: '财云·福利版', originalPrice: 19.99, trafficGb: 100, trafficLabel: '100GB/月', billingCycle: 'monthly', note: '用码 dly88 享 8 折' },
  { brandSlug: 'dalaoyun', brandName: '大佬云', packageName: '初云·进阶版', originalPrice: 25, trafficGb: 150, trafficLabel: '150GB/月', billingCycle: 'monthly', note: '用码 dly88 享 8 折' },
  { brandSlug: 'dalaoyun', brandName: '大佬云', packageName: '凌云·基础版', originalPrice: 43, trafficGb: 300, trafficLabel: '300GB/月', billingCycle: 'monthly', note: '用码 dly88 享 8 折' },
  { brandSlug: 'dalaoyun', brandName: '大佬云', packageName: '御云·高级版', originalPrice: 73, trafficGb: 600, trafficLabel: '600GB/月', billingCycle: 'monthly', recommended: true, note: '用码 dly88 享 8 折' },
  { brandSlug: 'dalaoyun', brandName: '大佬云', packageName: '限时福利小包', originalPrice: 96, trafficGb: 720, trafficLabel: '60GB/月（全年720GB）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, note: '年付小包不参与优惠码，维持原价 ¥96' },

  // 11. 闪电鼠 (sd88)
  { brandSlug: 'shandianshu', brandName: '闪电鼠', packageName: '闪电鼠·性价版', originalPrice: 19.88, trafficGb: 100, trafficLabel: '100GB/月', billingCycle: 'monthly', note: '用码 sd88 享 8 折' },
  { brandSlug: 'shandianshu', brandName: '闪电鼠', packageName: '闪电鼠·进阶版', originalPrice: 24.88, trafficGb: 150, trafficLabel: '150GB/月', billingCycle: 'monthly', note: '用码 sd88 享 8 折' },
  { brandSlug: 'shandianshu', brandName: '闪电鼠', packageName: '闪电鼠·疾速版', originalPrice: 38.88, trafficGb: 250, trafficLabel: '250GB/月', billingCycle: 'monthly', note: '用码 sd88 享 8 折' },
  { brandSlug: 'shandianshu', brandName: '闪电鼠', packageName: '闪电鼠·雷霆版', originalPrice: 68.88, trafficGb: 500, trafficLabel: '500GB/月', billingCycle: 'monthly', note: '用码 sd88 享 8 折' },
  { brandSlug: 'shandianshu', brandName: '闪电鼠', packageName: '限时钜惠小包', originalPrice: 96, trafficGb: 720, trafficLabel: '60GB/月（全年720GB）', billingCycle: 'annual', isAnnualSmallPack: true, couponEligible: false, note: '年付小包不参与优惠码，维持原价 ¥96' },
];

export const packages: PackageRecord[] = rawPlans.map((raw, idx) => {
  const isAnnualSmallPack = Boolean(raw.isAnnualSmallPack);
  const couponEligible = raw.couponEligible ?? !isAnnualSmallPack;
  const discountedPrice = calculateDiscountedPrice(raw.originalPrice, isAnnualSmallPack, couponEligible, 0.8);
  return {
    id: `${raw.brandSlug}-plan-${idx + 1}`,
    brandSlug: raw.brandSlug,
    brandName: raw.brandName,
    packageName: raw.packageName,
    originalPrice: raw.originalPrice,
    discountedPrice,
    trafficGb: raw.trafficGb,
    trafficLabel: raw.trafficLabel,
    billingCycle: raw.billingCycle,
    billingCycleLabel: isAnnualSmallPack ? '年付小包' : cycleLabelMap[raw.billingCycle],
    isAnnual: raw.billingCycle === 'annual',
    isUnlimitedTime: raw.billingCycle === 'one-time',
    isAnnualSmallPack,
    couponEligible,
    discountRate: isAnnualSmallPack || !couponEligible ? 1 : 0.8,
    costPerGb: calculateCostPerGb(discountedPrice, raw.trafficGb),
    recommended: raw.recommended,
    verificationStatus: 'verified',
    note: raw.note,
    lastUpdated: '2026-12-22',
  };
});

export function getPackagesByBrand(brandSlug: string): PackageRecord[] {
  return packages.filter((p) => p.brandSlug === brandSlug);
}
