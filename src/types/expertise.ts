export interface ExpertiseGroup {
  readonly id: string;
  readonly title: string;
  readonly emphasis: 'primary' | 'secondary';
  readonly items: readonly string[];
}
