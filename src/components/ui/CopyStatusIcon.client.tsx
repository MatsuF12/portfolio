'use client';

import { CheckIcon } from '@/components/ui/icons/CheckIcon';
import { CopyIcon } from '@/components/ui/icons/CopyIcon';
import {
  inlineIconAccentClassName,
  inlineIconClassName,
} from '@/components/ui/icons/inlineIcon';

export function CopyStatusIcon({ copied }: { readonly copied: boolean }) {
  return copied ? (
    <CheckIcon className={inlineIconAccentClassName} />
  ) : (
    <CopyIcon className={inlineIconClassName} />
  );
}
