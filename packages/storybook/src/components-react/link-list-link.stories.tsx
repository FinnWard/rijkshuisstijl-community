import { Icon, LinkList, LinkListLink } from '@rijkshuisstijl-community/components-react';
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
import { Meta, StoryObj } from '@storybook/react-vite';
import readme from './link-list-link.md?raw';

const meta = {
  title: 'Link List/Link List Link',
  id: 'rijkshuisstijl-link-list-link',
  component: LinkListLink,
  args: {
    children: 'Label',
    href: '#',
    icon: <Icon icon="chevron-right" />,
  },
  argTypes: {
    href: {
      type: { name: 'string', required: true },
      table: {
        category: 'HTML attribute',
      },
    },
  },
  parameters: {
    docs: {
      description: {
        component: mergeMarkdown([readme]),
      },
    },
    // TODO: add Figma and NL DesignSystem links
    componentOrigin:
      'Dit component is overgenomen van de Gemeente Utrecht. De design tokens kunnen waar nodig door de Rijkshuisstijl Community worden overschreven.',
    github:
      'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/link-list-react/src/LinkList.tsx',
    website: 'https://rijkshuisstijl-community.nl/link-list/',
  },
  render: (args) => (
    <LinkList>
      <LinkListLink {...args} />
    </LinkList>
  ),
} satisfies Meta<typeof LinkListLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoIcon: Story = {
  args: {
    icon: undefined,
  },
};

export const Hover: Story = {
  parameters: {
    pseudo: { hover: true },
  },
};

export const Active: Story = {
  parameters: {
    pseudo: { active: true },
  },
};

export const Focus: Story = {
  parameters: {
    pseudo: { focus: true },
  },
  args: {},
};

export const Visited: Story = {
  parameters: {
    pseudo: { visited: true },
  },
};
