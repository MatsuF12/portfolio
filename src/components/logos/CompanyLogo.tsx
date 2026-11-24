import { companies } from '@/content/companies';
import type { CompanyId } from '@/types/company';
import { ExperianLogo } from './ExperianLogo';
import { JamesTipLogo } from './JamesTipLogo';
import type { LogoProps } from './logo.types';
import { StefaniniLogo } from './StefaniniLogo';
import { Wordmark } from './Wordmark';
import { WorkanaLogo } from './WorkanaLogo';

interface CompanyLogoProps extends LogoProps {
  readonly companyId: CompanyId;
}

export function CompanyLogo({ companyId, ...props }: CompanyLogoProps) {
  switch (companyId) {
    case 'serasa-experian':
      return <ExperianLogo {...props} />;
    case 'stefanini':
      return <StefaniniLogo {...props} />;
    case 'james-tip':
      return <JamesTipLogo {...props} />;
    case 'workana':
      return <WorkanaLogo {...props} />;
    default:
      return (
        <Wordmark
          name={companies[companyId].name}
          className={props.className}
        />
      );
  }
}
