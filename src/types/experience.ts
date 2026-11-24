import type { CompanyId } from '@/types/company';

export interface ExperienceEntry {
  readonly companyId: CompanyId;
  readonly roles: readonly string[];
  /** Year or year range, such as "2022" or "2022 to 2025". */
  readonly period: string;
  readonly location?: string;
  readonly focus: readonly string[];
}
