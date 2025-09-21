import type { Meta, StoryObj } from '@storybook/react';
import { Container } from './Container';
import { Card } from '../Card/Card';

const meta = {
  title: 'Layout/Container',
  component: Container,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    maxWidth: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl', '3xl', 'full'],
      description: 'Maximum width of the container',
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Responsive padding',
    },
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    maxWidth: 'xl',
    padding: 'md',
    children: (
      <div className="py-8">
        <Card variant="flat">
          <h2 className="text-lg font-light text-gray-200 mb-4">Container Content</h2>
          <p className="text-sm text-gray-400">
            This content is wrapped in a responsive container. Resize your browser to see how the padding and max-width adapt.
          </p>
        </Card>
      </div>
    ),
  },
  decorators: [
    (Story) => (
      <div className="min-h-screen bg-gray-900">
        <Story />
      </div>
    ),
  ],
};

export const AllSizes: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 space-y-8 py-8">
      {(['sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const).map((size) => (
        <Container key={size} maxWidth={size} padding="md">
          <Card variant="flat">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-light text-gray-200">Max Width: {size}</h3>
              <span className="text-xs text-gray-500">
                {size === 'sm' && '640px'}
                {size === 'md' && '768px'}
                {size === 'lg' && '1024px'}
                {size === 'xl' && '1280px'}
                {size === '2xl' && '1536px'}
                {size === '3xl' && '1920px'}
              </span>
            </div>
          </Card>
        </Container>
      ))}
    </div>
  ),
};

export const ResponsivePadding: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 space-y-8 py-8">
      {(['none', 'sm', 'md', 'lg'] as const).map((padding) => (
        <Container key={padding} maxWidth="xl" padding={padding}>
          <Card variant="gradient">
            <h3 className="text-base font-light text-gray-200 mb-2">
              Padding: {padding}
            </h3>
            <p className="text-sm text-gray-400">
              Resize your browser to see responsive padding adjustments
            </p>
          </Card>
        </Container>
      ))}
    </div>
  ),
};

export const NestedContainers: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 py-8">
      <Container maxWidth="3xl" padding="lg">
        <Card variant="flat" className="mb-6">
          <h2 className="text-xl font-light text-gray-200 mb-2">Outer Container (3xl)</h2>
          <p className="text-sm text-gray-400">This is the main container with max-width 1920px</p>
        </Card>
        
        <Container maxWidth="lg" padding="none">
          <Card variant="gradient">
            <h3 className="text-lg font-light text-gray-200 mb-2">Inner Container (lg)</h3>
            <p className="text-sm text-gray-400">Nested container with max-width 1024px</p>
          </Card>
        </Container>
      </Container>
    </div>
  ),
};