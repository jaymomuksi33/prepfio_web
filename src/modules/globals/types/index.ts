export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

/** A single link inside a Courses mega-menu group. `meta` is the optional small-caps tag. */
export interface CourseMenuLink {
  readonly label: string;
  readonly href: string;
  readonly meta: string;
}

/**
 * One column/family in the Courses mega-menu. `icon` is a bounded key
 * (book | activity | stethoscope | award | graduation | heart) resolved to a
 * Lucide component in the view layer. `hubHref` is optional — when set, the
 * group label becomes a link to the family hub.
 */
export interface CourseMenuGroup {
  readonly label: string;
  readonly icon: string;
  readonly hubHref: string;
  readonly links: readonly CourseMenuLink[];
}

/** The editable flagship promo card rendered inside the Courses dropdown. */
export interface CourseMenuFeatured {
  readonly eyebrow: string;
  readonly href: string;
  readonly title: string;
  readonly titleAccent: string;
  readonly description: string;
  readonly ctaLabel: string;
}

export interface CourseMenu {
  readonly groups: readonly CourseMenuGroup[];
  readonly featured: CourseMenuFeatured;
}

/** Footer social profile. `platform` is a bounded key mapped to an icon in code. */
export interface SocialLink {
  readonly platform: string;
  readonly href: string;
}

/** Analytics/pixel IDs entered in the CP. Empty string = disabled. */
export interface TrackingConfig {
  readonly gtmId: string;
  readonly ga4Id: string;
  readonly metaPixelId: string;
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
  readonly courseMenu: CourseMenu;
  readonly hero: HeroContent;
  readonly footer: {
    readonly description: string;
    readonly columns: readonly FooterColumn[];
    readonly legal: string;
    readonly social: readonly SocialLink[];
  };
  readonly tracking: TrackingConfig;
}

/**
 * Site-wide SEO defaults from the `seo` global. Empty strings / empty arrays
 * mean "unset in the CP" — callers fall back to code-level defaults
 * (SITE_LOCALE, the root OG image, etc.) rather than emitting blanks.
 */
export interface SeoGlobals {
  /** OG locale, e.g. `en_US`. Empty when unset. */
  readonly locale: string;
  /** Parsed from the comma-separated `seo_keywords` field. */
  readonly keywords: readonly string[];
  /** Restricted to the two card types the metadata builder supports. */
  readonly twitterCard?: 'summary' | 'summary_large_image';
  /** X/Twitter handles (as entered — normalization happens in buildMetadata). */
  readonly twitterSite: string;
  readonly twitterCreator: string;
  /** Organization entity for schema.org Organization / publisher / provider. */
  readonly organization: OrganizationInfo;
}

/**
 * Organization fields from the `seo` global, used to build the site-wide
 * schema.org Organization node (and the publisher/provider references that
 * point at it). Empty strings / arrays mean "unset in the CP".
 */
export interface OrganizationInfo {
  readonly name: string;
  /** Logo asset URL (≥112×112 for Google). Empty when unset. */
  readonly logo: string;
  readonly email: string;
  readonly phone: string;
  /** Free-text address (the CP field is a single textarea). */
  readonly address: string;
  /** Social profile URLs → schema.org `sameAs`. */
  readonly sameAs: readonly string[];
}
