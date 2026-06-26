// ─── Pricing Configuration Matrix ─────────────────────────────────────
// All pricing values are computed dynamically from this single source of truth.
// No UI values are hardcoded anywhere in the component tree.

export type Currency = 'INR' | 'USD' | 'EUR';
export type BillingCycle = 'monthly' | 'annual';
export type Tier = 'starter' | 'pro' | 'enterprise';

export interface TierConfig {
  name: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface PricingMatrix {
  basePrices: Record<Tier, Record<Currency, number>>;
  annualDiscountMultiplier: number;
  currencySymbols: Record<Currency, string>;
  currencyLocales: Record<Currency, string>;
  regionalTariffVariables: Record<Currency, number>;
  tiers: Record<Tier, TierConfig>;
}

export const PRICING_MATRIX: PricingMatrix = {
  // ─── Base Monthly Rates ────────────────────────────────────────────
  basePrices: {
    starter: {
      USD: 29,
      INR: 2399,
      EUR: 27,
    },
    pro: {
      USD: 79,
      INR: 6499,
      EUR: 73,
    },
    enterprise: {
      USD: 199,
      INR: 16499,
      EUR: 184,
    },
  },

  // ─── Flat 20% Annual Discount ──────────────────────────────────────
  annualDiscountMultiplier: 0.80,

  // ─── Currency Display Config ───────────────────────────────────────
  currencySymbols: {
    USD: '$',
    INR: '₹',
    EUR: '€',
  },

  currencyLocales: {
    USD: 'en-US',
    INR: 'en-IN',
    EUR: 'de-DE',
  },

  // ─── Regional Tariff Variables ─────────────────────────────────────
  // Applied as a multiplier to account for regional pricing adjustments
  regionalTariffVariables: {
    USD: 1.0,
    INR: 1.0,
    EUR: 1.02, // Minor EU regulatory surcharge
  },

  // ─── Tier Feature Definitions ──────────────────────────────────────
  tiers: {
    starter: {
      name: 'Starter',
      description: 'Perfect for small teams getting started with data automation.',
      cta: 'Start Free Trial',
      features: [
        'Up to 10,000 records/month',
        '3 automated pipelines',
        'Basic AI transformations',
        'Email support',
        'Single workspace',
      ],
    },
    pro: {
      name: 'Pro',
      description: 'For growing teams that need powerful automation at scale.',
      cta: 'Start Free Trial',
      highlighted: true,
      features: [
        'Up to 500,000 records/month',
        '25 automated pipelines',
        'Advanced AI models',
        'Priority support',
        'Team collaboration',
        'Custom integrations',
        'Real-time monitoring',
      ],
    },
    enterprise: {
      name: 'Enterprise',
      description: 'Full-scale automation for data-intensive organizations.',
      cta: 'Contact Sales',
      features: [
        'Unlimited records',
        'Unlimited pipelines',
        'Custom AI model training',
        'Dedicated account manager',
        'SSO & RBAC',
        'SLA guarantee (99.99%)',
        'On-premise deployment',
        'Audit logs & compliance',
      ],
    },
  },
};

// ─── Price Computation Engine ──────────────────────────────────────────
// Computes the final price using the matrix values. Never returns hardcoded strings.

export function computePrice(
  tier: Tier,
  currency: Currency,
  cycle: BillingCycle
): number {
  const basePrice = PRICING_MATRIX.basePrices[tier][currency];
  const tariff = PRICING_MATRIX.regionalTariffVariables[currency];
  const discount = cycle === 'annual' ? PRICING_MATRIX.annualDiscountMultiplier : 1.0;

  return Math.round(basePrice * tariff * discount);
}

export function formatPrice(amount: number, currency: Currency): string {
  const locale = PRICING_MATRIX.currencyLocales[currency];
  const symbol = PRICING_MATRIX.currencySymbols[currency];

  // Use Intl.NumberFormat for proper locale-aware formatting
  const formatter = new Intl.NumberFormat(locale, {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return `${symbol}${formatter.format(amount)}`;
}

export function getFormattedPrice(
  tier: Tier,
  currency: Currency,
  cycle: BillingCycle
): string {
  const amount = computePrice(tier, currency, cycle);
  return formatPrice(amount, currency);
}

export function getAnnualSavings(tier: Tier, currency: Currency): string {
  const monthly = computePrice(tier, currency, 'monthly');
  const annual = computePrice(tier, currency, 'annual');
  const savings = (monthly * 12) - (annual * 12);
  return formatPrice(savings, currency);
}

// ─── Available Currencies for UI ───────────────────────────────────────
export const AVAILABLE_CURRENCIES: { code: Currency; label: string; symbol: string }[] = [
  { code: 'USD', label: 'USD', symbol: '$' },
  { code: 'INR', label: 'INR', symbol: '₹' },
  { code: 'EUR', label: 'EUR', symbol: '€' },
];

// ─── Tier Order for Rendering ──────────────────────────────────────────
export const TIER_ORDER: Tier[] = ['starter', 'pro', 'enterprise'];
