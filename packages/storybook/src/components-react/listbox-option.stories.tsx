import { Listbox, ListboxOption } from '@rijkshuisstijl-community/components-react';
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
import { Meta, StoryObj } from '@storybook/react-vite';
import readme from './listbox-option.md?raw';

const meta = {
  title: 'Listbox/Listbox Option',
  id: 'rhc-listbox-option',
  component: ListboxOption,
  args: {
    children: 'Option #1',
    disabled: false,
    'aria-label': 'Listbox option example',
  },
  parameters: {
    docs: {
      description: {
        component: mergeMarkdown([readme]),
      },
    },
    github:
      'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/listbox-react/src/Listbox.tsx',
    componentOrigin:
      'Dit component is overgenomen van de Gemeente Utrecht, met styling van de Rijkshuisstijl Community.',
  },
  render: (args) => (
    <Listbox aria-label="Listbox example">
      <ListboxOption {...args} />
    </Listbox>
  ),
} as Meta<typeof ListboxOption>;

type Story = StoryObj<typeof meta>;
export default meta;

export const Default: Story = {};

export const ListboxItemSelected: Story = {
  args: {
    selected: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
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
};

export const FocusVisible: Story = {
  parameters: {
    pseudo: { focusVisible: true },
  },
};

export const SelectedHover: Story = {
  args: {
    selected: true,
  },
  parameters: {
    pseudo: { hover: true },
  },
};
