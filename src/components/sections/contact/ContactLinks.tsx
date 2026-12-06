import { ContactEmailRow } from '@/components/sections/contact/ContactEmailRow.client';
import { Fit } from '@/components/ui/Fit';
import { ExternalLinkIcon } from '@/components/ui/icons/ExternalLinkIcon';
import { inlineIconClassName } from '@/components/ui/icons/inlineIcon';
import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';
import { newTabLinkProps, opensInNewTabHref } from '@/lib/isExternalHref';
import { profileEmailAddress } from '@/lib/profileEmail';

export function ContactLinks() {
  const { links, opensInNewTab, emailCopyAction, emailCopied } =
    getContent().ui;
  const emailAddress = profileEmailAddress();

  return (
    <ul>
      {profile.links.map(({ id, href, display }) => {
        const newTab = opensInNewTabHref(href);

        if (id === 'email') {
          return (
            <li key={id} className="border-line border-t last:border-b">
              <ContactEmailRow
                address={emailAddress}
                copyLabel={emailCopyAction}
                copiedLabel={emailCopied}
                fieldLabel={<Fit>{links[id]}</Fit>}
                display={display ?? emailAddress}
              />
            </li>
          );
        }

        const valueSuffix = newTab ? (
          <>
            <ExternalLinkIcon className={inlineIconClassName} />
            <span className="sr-only">{opensInNewTab}</span>
          </>
        ) : undefined;

        return (
          <li key={id} className="border-line border-t last:border-b">
            <a
              href={href}
              {...newTabLinkProps(href)}
              className="group grid items-baseline gap-1 py-5 transition-colors duration-300 md:grid-cols-[6rem_1fr] md:gap-4"
            >
              <span className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase">
                <Fit>{links[id]}</Fit>
              </span>
              <span className="font-display w-fit max-w-full text-xl font-bold tracking-tight xl:text-3xl">
                <Fit
                  inline
                  suffix={valueSuffix}
                  wrapClassName="decoration-accent underline-offset-8 transition-colors duration-300 group-hover:text-accent group-hover:underline"
                >
                  {display ?? links.resumeDisplay}
                </Fit>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
