import { ActionGroup, Button } from '@rijkshuisstijl-community/components-react';
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
import { Meta, StoryObj } from '@storybook/react-vite';
import readme from './action-group.md?raw';

const meta = {
  title: 'Action Group',
  id: 'rhc-action-group',
  component: ActionGroup,
  argTypes: {
    direction: {
      description: 'Layout of the action group',
      control: 'select',
      options: ['column', 'row', 'column-stretch'],
    },
  },
  parameters: {
    docs: {
      description: {
        component: mergeMarkdown([readme]),
      },
    },
    nldesignsystem: 'https://www.nldesignsystem.nl/action-group/',
    github:
      'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/action-group-react/src/ActionGroup.tsx',
    website: 'https://rijkshuisstijl-community.nl/action-group/',
    figma:
      'https://www.figma.com/design/Q5Imc7Xi9KnBQhcYI3Hytj/NL-Design-System---RHC-Bibliotheek?node-id=4626-10492&p=f&t=FF0eLCbwS26n6eDF-0',
    componentOrigin:
      'Dit component is overgenomen van de Gemeente Utrecht (daar heet het ButtonGroup), met styling van de Rijkshuisstijl Community.',
  },
} as Meta<typeof ActionGroup>;

export default meta;

type Story = StoryObj<typeof ActionGroup>;

export const Row: Story = {
  args: {
    children: [
      <Button key="primary-action-button" purpose="primary">
        Save and continue
      </Button>,
      <Button key="secondary-action-button" purpose="secondary">
        Back
      </Button>,
    ],
  },
};

export const Column: Story = {
  args: {
    direction: 'column',
    children: [
      <Button key="primary-action-button" purpose="primary">
        Save and continue
      </Button>,
      <Button key="secondary-action-button" purpose="secondary">
        Back
      </Button>,
    ],
  },
};

export const ColumnStretch: Story = {
  args: {
    direction: 'column-stretch',
    children: [
      <Button key="primary-action-button" purpose="primary">
        Save and continue
      </Button>,
      <Button key="secondary-action-button" purpose="secondary">
        Back
      </Button>,
    ],
  },
};
