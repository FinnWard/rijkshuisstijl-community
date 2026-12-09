/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import {
  type AccordionProviderProps,
  Accordion as UtrechtAccordion,
  AccordionSection as UtrechtAccordionSection,
} from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps, createRef, type KeyboardEvent, type RefObject, useRef, useState } from 'react';

export type {
  AccordionProps,
  AccordionProviderProps,
  AccordionSectionProps,
  AccordionSectionProviderProps,
} from '@utrecht/component-library-react';

export const Accordion = ({ className, ...restProps }: ComponentProps<typeof UtrechtAccordion>) => (
  // The Utrecht Accordion replaces its own class name when it gets a `className`, so we pass it along
  <UtrechtAccordion className={clsx('utrecht-accordion', 'rhc-accordion', className)} {...restProps} />
);

Accordion.displayName = 'Accordion';

export const AccordionSection = ({ className, ...restProps }: ComponentProps<typeof UtrechtAccordionSection>) => (
  <UtrechtAccordionSection className={clsx('rhc-accordion__section', className)} {...restProps} />
);

AccordionSection.displayName = 'AccordionSection';

type SectionRef = RefObject<HTMLDivElement | null>;

/**
 * Renders an accordion from a list of sections, and keeps track of which sections are expanded.
 * Supports keyboard navigation between the sections with the arrow keys, Home and End.
 *
 * Same behaviour as the Utrecht `AccordionProvider`, but built from the rhc `Accordion` and `AccordionSection`.
 */
export const AccordionProvider = ({ sections, icon, heading, headingLevel }: AccordionProviderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [sectionsState, setSectionsState] = useState(sections);
  const [refs] = useState(() => sections.map(() => createRef<HTMLDivElement>()));
  const [buttonRefs] = useState(() => sections.map(() => createRef<HTMLButtonElement>()));
  const [activeElement, setActiveElement] = useState<SectionRef | null>(null);

  const focusSection = (index: number) => buttonRefs[index]?.current?.focus();

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const activeIndex = activeElement ? refs.indexOf(activeElement as RefObject<HTMLDivElement>) : -1;
    switch (event.code) {
      case 'End': {
        focusSection(buttonRefs.length - 1);
        break;
      }
      case 'Home': {
        focusSection(0);
        break;
      }
      case 'ArrowDown': {
        if (activeIndex >= 0) focusSection(activeIndex + 1);
        break;
      }
      case 'ArrowUp': {
        if (activeIndex >= 0) focusSection(activeIndex - 1);
        break;
      }
      default: {
        // Do not `preventDefault()`
        return;
      }
    }
    // Prevent scrolling the page
    event.preventDefault();
  };

  const handleActivate = (sectionRef: SectionRef) => {
    const activatedIndex = refs.indexOf(sectionRef as RefObject<HTMLDivElement>);
    setSectionsState(
      sectionsState.map((section, index) =>
        index === activatedIndex ? { ...section, expanded: !section.expanded } : section,
      ),
    );
  };

  // The sections are one level below the heading of the accordion, if it has one
  const headingOffset = heading ? 1 : 0;
  const sectionHeadingLevel = typeof headingLevel === 'number' ? headingLevel + headingOffset : undefined;

  return (
    <Accordion heading={heading} headingLevel={headingLevel} ref={ref} onKeyDown={handleKeyDown}>
      {sectionsState.map((section, index) => (
        <AccordionSection
          headingLevel={sectionHeadingLevel}
          {...section}
          buttonRef={buttonRefs[index]}
          icon={icon}
          key={index}
          ref={refs[index]}
          onActivate={handleActivate}
          onButtonBlur={() => setActiveElement(null)}
          onButtonFocus={setActiveElement}
        >
          {section.body}
        </AccordionSection>
      ))}
    </Accordion>
  );
};

AccordionProvider.displayName = 'AccordionProvider';
