export function accordionIds(sectionId: string) {
  const base = `accordion-${sectionId}`;
  return {
    buttonId: `${base}-trigger`,
    panelId: `${base}-panel`,
  } as const;
}
