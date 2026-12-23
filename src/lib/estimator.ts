export type EstimatorPackage = {
  id: string;
  name: string;
  kind: "website" | "monthly" | "bundle";
  listPrice: number;
  price: number;
  listPriceLabel: string;
  priceLabel: string;
  isMonthly?: boolean;
  isPlus?: boolean;
  popular?: boolean;
  highlight?: boolean;
  badge?: string;
  minDays: number;
  maxDays: number;
  bestFor: string;
  description: string;
  features: string[];
  bonusNote?: string;
};

export type EstimatorAddOn = {
  id: string;
  name: string;
  price: number;
  isMonthly?: boolean;
  extraMinDays: number;
  extraMaxDays: number;
  description: string;
};

export type EstimateCalculation = {
  pkg: EstimatorPackage;
  selectedAddOns: EstimatorAddOn[];
  packagePrice: number;
  addOnTotal: number;
  total: number;
  listTotal: number;
  savings: number;
  minDays: number;
  maxDays: number;
};

/**
 * Pure calculation helper for the project estimate planner.
 * Guarantees total === founding package price + sum(selected add-on prices).
 */
export function calculateEstimate(
  pkg: EstimatorPackage,
  allAddOns: readonly EstimatorAddOn[],
  selectedAddOnIds: readonly string[]
): EstimateCalculation {
  const idSet = new Set(selectedAddOnIds);
  const selectedAddOns = allAddOns.filter((addon) => idSet.has(addon.id));
  const addOnTotal = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);
  const packagePrice = pkg.price;
  const total = packagePrice + addOnTotal;
  const listTotal = pkg.listPrice + addOnTotal;
  const savings = Math.max(0, listTotal - total);
  const minDays = pkg.minDays + selectedAddOns.reduce((sum, a) => sum + a.extraMinDays, 0);
  const maxDays = pkg.maxDays + selectedAddOns.reduce((sum, a) => sum + a.extraMaxDays, 0);

  return {
    pkg,
    selectedAddOns,
    packagePrice,
    addOnTotal,
    total,
    listTotal,
    savings,
    minDays,
    maxDays: Math.max(minDays, maxDays),
  };
}
