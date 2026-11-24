import type { CompanyId } from '@/types/company';

export interface ProjectLayer {
  readonly label: string;
  readonly nodes: readonly string[];
}

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly companyId?: CompanyId;
  readonly overview: string;
  readonly challenge: string;
  readonly approach: string;
  readonly contributions: readonly string[];
  readonly stack: readonly string[];
  readonly layers: readonly ProjectLayer[];
}
