import type { Meta, StoryObj } from '@storybook/react';
import { LoadingBlock } from './LoadingBlock';
import { Card } from '../Card/Card';
import { useState, useEffect } from 'react';

const meta = {
  title: 'Components/LoadingBlock',
  component: LoadingBlock,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    loading: {
      control: 'boolean',
      description: 'Whether to show the loading state',
    },
    message: {
      control: 'text',
      description: 'Loading message to display',
    },
    fullScreen: {
      control: 'boolean',
      description: 'Whether to cover the full screen',
    },
    overlay: {
      control: 'boolean',
      description: 'Whether to overlay on top of content',
    },
    spinnerSize: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Size of the spinner',
    },
  },
} satisfies Meta<typeof LoadingBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    loading: true,
    message: 'Loading your data...',
    children: <div>Content will appear here</div>,
  },
};

export const WithContent: Story = {
  render: () => {
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 2000);
      return () => clearTimeout(timer);
    }, []);
    
    return (
      <div style={{ width: '400px' }}>
        <LoadingBlock loading={loading} message="Fetching instances...">
          <Card variant="flat">
            <h3 className="text-lg font-light text-gray-200 mb-2">Instance Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Type:</span>
                <span className="text-sm text-gray-300">t2.micro</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Region:</span>
                <span className="text-sm text-gray-300">us-east-1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Status:</span>
                <span className="text-sm text-green-400">Running</span>
              </div>
            </div>
          </Card>
        </LoadingBlock>
      </div>
    );
  },
};

export const Overlay: Story = {
  args: {
    loading: true,
    overlay: true,
    message: 'Updating...',
    children: (
      <Card variant="flat">
        <div className="p-4">
          <h3 className="text-lg font-light text-gray-200 mb-2">Background Content</h3>
          <p className="text-sm text-gray-400">
            This content is visible but overlayed with a loading indicator.
          </p>
        </div>
      </Card>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '400px', height: '200px' }}>
        <Story />
      </div>
    ),
  ],
};

export const NoMessage: Story = {
  args: {
    loading: true,
    message: '',
    children: <div>Content</div>,
  },
};

export const SmallSpinner: Story = {
  args: {
    loading: true,
    spinnerSize: 'sm',
    message: 'Please wait...',
    minHeight: '100px',
    children: <div>Content</div>,
  },
};

export const SimulatedLoading: Story = {
  render: () => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<string[]>([]);
    
    const fetchData = () => {
      setLoading(true);
      setData([]);
      setTimeout(() => {
        setData(['Instance-1', 'Instance-2', 'Instance-3']);
        setLoading(false);
      }, 2000);
    };
    
    return (
      <div style={{ width: '400px' }}>
        <button 
          onClick={fetchData}
          className="mb-4 bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded transition-colors duration-150"
        >
          Fetch Instances
        </button>
        
        <LoadingBlock loading={loading} message="Fetching AWS instances...">
          <Card variant="flat">
            {data.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Click the button to load instances
              </p>
            ) : (
              <div className="space-y-2">
                <h3 className="text-lg font-light text-gray-200 mb-3">Active Instances</h3>
                {data.map((instance, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-800/30 rounded">
                    <span className="text-sm text-gray-300">{instance}</span>
                    <span className="text-xs text-green-400">● Running</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </LoadingBlock>
      </div>
    );
  },
};

export const FullScreen: Story = {
  render: () => {
    const [loading, setLoading] = useState(false);
    
    return (
      <>
        <button 
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 3000);
          }}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded transition-colors duration-150"
        >
          Show Full Screen Loading
        </button>
        
        <LoadingBlock 
          loading={loading} 
          fullScreen 
          message="Initializing AWS Console..."
        >
          <div />
        </LoadingBlock>
      </>
    );
  },
};