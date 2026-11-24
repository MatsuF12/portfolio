export type CompanyId =
  'stefanini' | 'alume' | 'serasa-experian' | 'james-tip' | 'workana';

export interface Company {
  readonly id: CompanyId;
  readonly name: string;
  /** Picture under public/, shown with the company's experience entry. */
  readonly image?: string;
  /** Overrides the experience preset `object-position` when crop is tight. */
  readonly experienceImageObjectPosition?: string;
}
