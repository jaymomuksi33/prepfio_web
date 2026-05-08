export type PricingTerm = '30' | '90';

export interface PricingPlan {
  readonly id: string;
  readonly term: PricingTerm;
  readonly name: string;
  readonly price: number;
  readonly description: string;
  readonly popular: boolean;
  readonly highlight: string | null;
  readonly features: readonly string[];
}
