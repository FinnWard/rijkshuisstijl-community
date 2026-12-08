'use client';

import {
  Heading,
  Link,
  OrderedList,
  Paragraph,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  UnorderedList,
} from '@rijkshuisstijl-community/components-react';
import Markdown from 'markdown-to-jsx';
import { ComponentProps } from 'react';
import { slugifyHeading } from './slugifyHeading';

interface ComponentGuidelinesProps {
  markdown: string;
}

const H2 = ({ children, id }: ComponentProps<'h2'>) => (
  <Heading className="page-body-main-heading" id={id} level={3}>
    {children}
  </Heading>
);

const H3 = ({ children, id }: ComponentProps<'h3'>) => (
  <Heading className="rhc-component-guidelines__subheading" id={id} level={4}>
    {children}
  </Heading>
);

/**
 * Toont de algemene documentatie (richtlijnen) van een component.
 * De inhoud komt uit `src/content/componenten/<slug>.md`, zie CONTRIBUTING.md.
 */
export const ComponentGuidelines = ({ markdown }: ComponentGuidelinesProps) => (
  <div className="rhc-component-guidelines">
    <Markdown
      options={{
        forceBlock: true,
        slugify: (input) => slugifyHeading(input),
        wrapper: null,
        overrides: {
          h2: { component: H2 },
          h3: { component: H3 },
          p: { component: Paragraph },
          a: { component: Link },
          ul: { component: UnorderedList },
          ol: { component: OrderedList },
          table: { component: Table },
          thead: { component: TableHeader },
          tbody: { component: TableBody },
          tr: { component: TableRow },
          th: { component: TableHeaderCell },
          td: { component: TableCell },
        },
      }}
    >
      {markdown}
    </Markdown>
  </div>
);
