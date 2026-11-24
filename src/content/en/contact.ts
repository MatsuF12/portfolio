import type { ContactContent } from '@/types/content';

// TODO(fabio): rewrite in your own voice
export const contact = {
  headingLines: ['Have a frontend that', 'should be faster and more reliable?'],
  body: 'I am open to frontend and full stack roles. Email is the quickest way to reach me.',
  prompts: {
    afterPerformance: 'Want the same attention to rendering on your product?',
    afterWork: 'A role where this kind of work matters? Let us talk.',
  },
} as const satisfies ContactContent;
