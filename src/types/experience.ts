import type { CompanyId } from '@/types/company';

export interface ExperienceEntry {
  readonly companyId: CompanyId;
  readonly roles: readonly string[];
  
  readonly period: string;
  readonly location?: string;
  readonly focus: readonly string[];
}
