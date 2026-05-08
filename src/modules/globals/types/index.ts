export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

export interface HeroContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly headlineAccent: string;
  readonly subheadline: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly secondaryHref: string;
  readonly trust: readonly { readonly icon: string; readonly text: string }[];
}

export interface SiteGlobals {
  readonly brand: {
    readonly name: string;
    readonly mark: string;
    readonly tagline: string;
    readonly contactEmail: string;
  };
  readonly nav: readonly NavLink[];
  readonly hero: HeroContent;
  readonly footer: {
    readonly description: string;
    readonly columns: readonly FooterColumn[];
    readonly legal: string;
  };
}
