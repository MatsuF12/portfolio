import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';
import { cn } from '@/lib/cn';
import { newTabLinkProps } from '@/lib/isExternalHref';
import { profileEmailAddress } from '@/lib/profileEmail';
import { actionControlClassName } from './actionControl';
import { CopyEmailButton } from './CopyEmailButton.client';
import { Fit } from './Fit';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import { inlineIconClassName } from './icons/inlineIcon';
import { SectionFrame, sectionSurfaceClassName } from './Section';
import { sectionPaddingCompactClassName } from './sectionSpacing';

interface ContactCtaProps {
  readonly text: string;
}

export function ContactCta({ text }: ContactCtaProps) {
  const { links, opensInNewTab, emailCopyAction, emailCopied } =
    getContent().ui;
  const resume = profile.links.find(({ id }) => id === 'resume');
  const emailAddress = profileEmailAddress();

  return (
    <aside className={sectionSurfaceClassName}>
      <AtmosphereFill />
      <SectionFrame className={sectionPaddingCompactClassName}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="font-display max-w-[28rem] text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            <Fit>{text}</Fit>
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            {emailAddress && (
              <CopyEmailButton
                address={emailAddress}
                copyLabel={emailCopyAction}
                copiedLabel={emailCopied}
                className={cn(
                  actionControlClassName,
                  'text-ink hover:text-accent underline-offset-4 hover:underline',
                )}
              >
                <Fit inline>{links.email}</Fit>
              </CopyEmailButton>
            )}
            {resume && (
              <a
                href={resume.href}
                {...newTabLinkProps(resume.href)}
                className={cn(
                  actionControlClassName,
                  'text-ink hover:text-accent underline-offset-4 hover:underline',
                )}
              >
                <Fit
                  inline
                  suffix={
                    <>
                      <ExternalLinkIcon className={inlineIconClassName} />
                      <span className="sr-only">{opensInNewTab}</span>
                    </>
                  }
                >
                  {links.resume}
                </Fit>
              </a>
            )}
          </p>
        </div>
      </SectionFrame>
    </aside>
  );
}
