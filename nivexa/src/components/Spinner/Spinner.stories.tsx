import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './Spinner';

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'The size of the spinner',
    },
    color: {
      control: 'select',
      options: ['primary', 'white', 'gray'],
      description: 'The color of the spinner',
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'md',
    color: 'primary',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
  },
};

export const White: Story = {
  args: {
    color: 'white',
  },
  decorators: [
    (Story) => (
      <div className="bg-gray-800 p-8 rounded">
        <Story />
      </div>
    ),
  ],
};

export const Gray: Story = {
  args: {
    color: 'gray',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  ),
};

export const InButton: Story = {
  render: () => (
    <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded transition-colors duration-150 flex items-center gap-2">
      <Spinner size="sm" color="white" />
      <span>Loading...</span>
    </button>
  ),
};

export const InlineText: Story = {
  render: () => (
    <div className="text-gray-400">
      <p className="flex items-center gap-2">
        <Spinner size="sm" color="gray" />
        <span>Loading your instances...</span>
      </p>
    </div>
  ),
};