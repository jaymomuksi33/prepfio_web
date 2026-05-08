export type StatFormat = 'number' | 'percent' | 'rating';

export interface Stat {
  readonly id: string;
  readonly value: number;
  readonly suffix: string;
  readonly format: StatFormat;
  readonly label: string;
}
