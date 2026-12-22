import { brands } from '../brands/index';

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

/**
 * 动态套餐数据库：
 * 按已收录品牌动态生成标准套餐结构（月付标准、年付标准、年付小包、不限时流量包）。
 * 由于当前工作区尚未导入各品牌原始官方价目表，价格与流量字段严格标注为 null（页面展示“待核实”），
 * 绝不虚构任何价格或流量数字；一旦填入原始数值，系统将自动按已确认公式计算8折优惠价与每GB成本。
 */
export const packages: PackageRecord[] = brands.flatMap((brand) => {
  const templates: Array<{
    suffix: string;
    packageName: string;
    billingCycle: BillingCycle;
    billingCycleLabel: string;
    isAnnual: boolean;
    isUnlimitedTime: boolean;
    isAnnualSmallPack: boolean;
    couponEligible: boolean;
    note: string;
  }> = [
    {
      suffix: 'monthly-std',
      packageName: '普通月付套餐',
      billingCycle: 'monthly',
      billingCycleLabel: '月付',
      isAnnual: false,
      isUnlimitedTime: false,
      isAnnualSmallPack: false,
      couponEligible: true,
      note: '支持8折优惠码（原价 × 0.8）；具体流量与价格待核实',
    },
    {
      suffix: 'annual-std',
      packageName: '普通年付套餐',
      billingCycle: 'annual',
      billingCycleLabel: '年付',
      isAnnual: true,
      isUnlimitedTime: false,
      isAnnualSmallPack: false,
      couponEligible: true,
      note: '支持8折优惠码折上折（年付标价 × 0.8）；具体流量与价格待核实',
    },
    {
      suffix: 'annual-mini',
      packageName: '年付小包',
      billingCycle: 'annual',
      billingCycleLabel: '年付小包',
      isAnnual: true,
      isUnlimitedTime: false,
      isAnnualSmallPack: true,
      couponEligible: false,
      note: '年付小包不参与优惠码活动，维持原价；具体流量与价格待核实',
    },
    {
      suffix: 'onetime-pack',
      packageName: '不限时流量包',
      billingCycle: 'one-time',
      billingCycleLabel: '不限时',
      isAnnual: false,
      isUnlimitedTime: true,
      isAnnualSmallPack: false,
      couponEligible: true,
      note: '按需核实是否上架及是否适用优惠码；具体流量与价格待核实',
    },
  ];

  return templates.map((tpl) => {
    const originalPrice: number | null = null;
    const trafficGb: number | null = null;
    const discountedPrice = calculateDiscountedPrice(
      originalPrice,
      tpl.isAnnualSmallPack,
      tpl.couponEligible,
      0.8
    );
    return {
      id: `${brand.slug}-${tpl.suffix}`,
      brandSlug: brand.slug,
      brandName: brand.name,
      packageName: tpl.packageName,
      originalPrice,
      discountedPrice,
      trafficGb,
      trafficLabel: '待核实',
      billingCycle: tpl.billingCycle,
      billingCycleLabel: tpl.billingCycleLabel,
      isAnnual: tpl.isAnnual,
      isUnlimitedTime: tpl.isUnlimitedTime,
      isAnnualSmallPack: tpl.isAnnualSmallPack,
      couponEligible: tpl.couponEligible,
      discountRate: tpl.isAnnualSmallPack || !tpl.couponEligible ? 1 : 0.8,
      costPerGb: calculateCostPerGb(discountedPrice, trafficGb),
      verificationStatus: 'pending' as const,
      note: tpl.note,
      lastUpdated: brand.lastUpdated,
    };
  });
});

export function getPackagesByBrand(brandSlug: string): PackageRecord[] {
  return packages.filter((p) => p.brandSlug === brandSlug);
}
