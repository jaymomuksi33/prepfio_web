export type FeatureIcon =
  | 'target'
  | 'brain'
  | 'video'
  | 'trend'
  | 'book'
  | 'mobile'
  | 'shield'
  | 'clock'
  | 'sparkle'
  | 'users'
  | 'award';

export interface Feature {
  readonly id: string;
  readonly icon: FeatureIcon;
  readonly title: string;
  readonly body: string;
}
