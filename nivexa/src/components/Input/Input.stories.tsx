import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    fullWidth: {
      control: 'boolean',
      description: 'Whether the input takes full width',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
      description: 'The input type',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'name@example.com',
    type: 'email',
  },
};

export const WithError: Story = {
  args: {
    label: 'Password',
    type: 'password',
    error: 'Password must be at least 8 characters',
    value: '123',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Instance Name',
    placeholder: 'my-instance-01',
    helperText: 'Use lowercase letters, numbers, and hyphens only',
  },
};

export const FullWidth: Story = {
  args: {
    label: 'Search',
    placeholder: 'Find applications...',
    fullWidth: true,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '400px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Disabled: Story = {
  args: {
    label: 'Region',
    value: 'us-east-1',
    disabled: true,
  },
};

export const AllStates: Story = {
  render: () => (
    <div className="space-y-4" style={{ width: '300px' }}>
      <Input placeholder="Default state" />
      <Input placeholder="With label" label="Field Label" />
      <Input 
        label="Error state" 
        error="This field is required" 
        value="invalid"
      />
      <Input 
        label="With helper text" 
        helperText="Additional information" 
        placeholder="Enter value"
      />
      <Input 
        label="Disabled" 
        value="Disabled value" 
        disabled 
      />
      <Input 
        label="Full width" 
        placeholder="Takes full container width" 
        fullWidth 
      />
    </div>
  ),
};