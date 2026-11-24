export type CompanyId =
  'stefanini' | 'alume' | 'serasa-experian' | 'james-tip' | 'workana';

export interface Company {
  readonly id: CompanyId;
  readonly name: string;
  
  readonly image?: string;
  
  readonly experienceImageObjectPosition?: string;
}
