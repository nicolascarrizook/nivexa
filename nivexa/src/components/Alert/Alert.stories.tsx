import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from './Alert';
import { useState } from 'react';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'warning', 'error', 'info'],
      description: 'The visual style of the alert',
    },
    dismissible: {
      control: 'boolean',
      description: 'Whether the alert can be dismissed',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '500px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    variant: 'info',
    children: 'This is an informational message about your AWS resources.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Your instance has been successfully launched.',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'Your free tier usage is at 85% for this month.',
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    children: 'Failed to connect to the database. Please check your configuration.',
  },
};

export const WithTitle: Story = {
  args: {
    variant: 'warning',
    title: 'Scheduled Maintenance',
    children: 'System maintenance is scheduled for Sunday, 2:00 AM - 6:00 AM UTC.',
  },
};

export const Dismissible: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    
    if (!show) {
      return (
        <button 
          onClick={() => setShow(true)}
          className="px-4 py-2 bg-gray-700 text-gray-200 rounded hover:bg-gray-600 transition-colors"
        >
          Show Alert Again
        </button>
      );
    }
    
    return (
      <Alert
        variant="info"
        dismissible
        onDismiss={() => setShow(false)}
      >
        This alert can be dismissed by clicking the × button.
      </Alert>
    );
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Alert variant="info">
        Info: General information about your resources
      </Alert>
      <Alert variant="success">
        Success: Operation completed successfully
      </Alert>
      <Alert variant="warning">
        Warning: Please review this important notice
      </Alert>
      <Alert variant="error">
        Error: An error occurred during the operation
      </Alert>
    </div>
  ),
};