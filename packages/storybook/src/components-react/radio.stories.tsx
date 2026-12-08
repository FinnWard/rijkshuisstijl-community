import { Radio, type RadioProps } from '@rijkshuisstijl-community/components-react';
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
import { Meta, StoryObj } from '@storybook/react-vite';
import clsx from 'clsx';
import readme from './radio.md?raw';

interface RadioStoryArgs extends RadioProps {
  focus?: boolean;
  focusVisible?: boolean;
  active?: boolean;
}

const meta = {
  title: 'Radio Button',
  id: 'rhc-radio',
  component: Radio,
  render: ({ active, focus, focusVisible, name, ...args }: RadioStoryArgs) => (
    <Radio
      aria-label="radio-label"
      name={name || undefined}
      className={clsx({
        'utrecht-radio-button--active': active,
        'utrecht-radio-button--focus': focus,
        'utrecht-radio-button--focus-visible': focusVisible,
      })}
      onChange={() => {}}
      {...args}
    />
  ),
  args: {
    checked: false,
    disabled: false,
    active: false,
    focus: false,
    focusVisible: false,
    invalid: false,
    name: '',
  },

  argTypes: {
    checked: {
      description: 'Checked',
      control: 'boolean',
    },
    disabled: {
      description: 'Disabled',
      control: 'boolean',
    },
    active: {
      description: 'Active',
      control: 'boolean',
      table: {
        category: 'Demo',
      },
    },
    focus: {
      description: 'Focus',
      control: 'boolean',
      table: {
        category: 'Demo',
      },
    },
    focusVisible: {
      description: 'Focus-visible',
      control: 'boolean',
      table: {
        category: 'Demo',
      },
    },
    invalid: {
      description: 'Invalid',
      control: 'boolean',
      table: {
        category: 'Demo',
      },
    },
    name: {
      description: 'Radio group name. Use the same name for each radio in a group.',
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
      'Dit component is overgenomen van de Gemeente Utrecht (daar heet het RadioButton), met styling van de Rijkshuisstijl Community.',
    github:
      'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/radio-react/src/Radio.tsx',
    website: 'https://rijkshuisstijl-community.nl/radio-button/',
  },
} satisfies Meta<RadioStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = {
  args: {
    active: true,
    focus: true,
  },
  parameters: {
    docs: {
      description: {
        story: `When the component is \`active\`, it always has \`focus\` too. Test these states together for accurate results.`,
      },
    },
  },
};

export const Hover: Story = {
  parameters: {
    pseudo: { hover: true },
  },
};

export const Focus: Story = {
  parameters: {
    pseudo: { focus: true },
  },
};

export const FocusVisible: Story = {
  parameters: {
    pseudo: { focus: true, focusVisible: true },
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Invalid: Story = {
  args: {
    invalid: true,
  },
};
