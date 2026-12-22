import { brands } from '../brands/index';

export interface CouponRule {
  title: string;
  formula: string;
  appliesTo: string;
  exclusion: string;
  disclaimer: string;
}

export interface BrandCoupon {
  id: string;
  brandSlug: string;
  brandName: string;
  editorialRank: number;
  code: string | null;
  discountLabel: string;
  discountRate: number;
  monthlyEligible: boolean;
  annualStackable: boolean;
  annualSmallPackExcluded: boolean;
  status: 'active' | 'pending';
  lastUpdated: string;
  note: string;
}

export const confirmedCouponPolicy: CouponRule = {
  title: '2027机场推荐通用优惠码折扣规则',
  formula: '普通套餐优惠价 = 原价 × 0.8；年付小包 = 维持原价',
  appliesTo: '普通月付套餐允许使用8折优惠码；普通年付套餐允许在年付价格基础上折上折（× 0.8）。',
  exclusion: '年付小包（低价轻量年付套餐）不参与优惠码活动，结账维持原价。',
  disclaimer: '所有优惠活动与实际支付价格均以服务商官网结账页面实时显示为准。',
};

export const brandCoupons: BrandCoupon[] = brands.map((brand) => ({
  id: `coupon-${brand.slug}`,
  brandSlug: brand.slug,
  brandName: brand.name,
  editorialRank: brand.editorialRank,
  code: brand.couponCode,
  discountLabel: '8折优惠（× 0.8）',
  discountRate: 0.8,
  monthlyEligible: true,
  annualStackable: true,
  annualSmallPackExcluded: true,
  status: brand.couponCode ? 'active' : 'pending',
  lastUpdated: brand.lastUpdated,
  note: brand.couponCode
    ? '普通月付及普通年付可用，年付小包不参与'
    : '折扣规则已确认（普通套餐8折、年付可折上折、年付小包不参与），优惠码原文待核实后填入',
}));
