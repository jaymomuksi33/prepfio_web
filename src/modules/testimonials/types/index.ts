export interface Testimonial {
  readonly id: string;
  readonly name: string;
  /**
   * Optional role/location line, e.g. "ADN student, San Antonio, TX" or
   * "FNP-BC, Phoenix, AZ". Per landing-page-blueprint.md Block 6.
   */
  readonly role?: string;
  readonly exam: string;
  readonly quote: string;
  readonly score: string;
  readonly initial: string;
  readonly photo: string | null;
}
