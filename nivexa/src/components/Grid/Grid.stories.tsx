import type { Meta, StoryObj } from '@storybook/react';
import { Grid, GridItem } from './Grid';
import { Card } from '../Card/Card';
import { Badge } from '../Badge/Badge';

const meta = {
  title: 'Layout/Grid',
  component: Grid,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    gap: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl'],
      description: 'Gap between grid items',
    },
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ResponsiveGrid: Story = {
  args: {
    cols: { default: 1, sm: 2, md: 3, lg: 4 },
    gap: 'md',
    children: (
      <>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <Card key={item} variant="flat" hoverable>
            <h3 className="text-lg font-light text-gray-200 mb-2">Item {item}</h3>
            <p className="text-sm text-gray-400">
              Responsive grid item that adapts to screen size
            </p>
          </Card>
        ))}
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="min-h-screen bg-gray-900 p-6">
        <div className="mb-6">
          <Badge variant="info">Resize browser to see responsive behavior</Badge>
        </div>
        <Story />
      </div>
    ),
  ],
};

export const DashboardLayout: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 p-6">
      <Grid cols={{ default: 1, lg: 3 }} gap="lg">
        <GridItem span={{ default: 1, lg: 2 }}>
          <Card variant="flat">
            <h3 className="text-lg font-light text-gray-200 mb-4">Main Content</h3>
            <div className="h-64 bg-gray-800/30 rounded flex items-center justify-center">
              <span className="text-gray-500">Spans 2 columns on desktop</span>
            </div>
          </Card>
        </GridItem>
        
        <GridItem>
          <Card variant="flat">
            <h3 className="text-lg font-light text-gray-200 mb-4">Sidebar</h3>
            <div className="space-y-2">
              <div className="p-2 bg-gray-800/30 rounded text-sm text-gray-400">Widget 1</div>
              <div className="p-2 bg-gray-800/30 rounded text-sm text-gray-400">Widget 2</div>
              <div className="p-2 bg-gray-800/30 rounded text-sm text-gray-400">Widget 3</div>
            </div>
          </Card>
        </GridItem>
        
        <GridItem span={{ default: 1, lg: 3 }}>
          <Card variant="flat">
            <h3 className="text-lg font-light text-gray-200 mb-4">Full Width Section</h3>
            <div className="h-32 bg-gray-800/30 rounded flex items-center justify-center">
              <span className="text-gray-500">Spans all columns</span>
            </div>
          </Card>
        </GridItem>
      </Grid>
    </div>
  ),
};

export const MetricsGrid: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 p-6">
      <Grid cols={{ default: 1, sm: 2, lg: 4 }} gap="md">
        {[
          { label: 'Active Users', value: '2,543', change: '+12%', trend: 'up' },
          { label: 'API Calls', value: '89.2K', change: '+5%', trend: 'up' },
          { label: 'Storage Used', value: '4.7 TB', change: '-2%', trend: 'down' },
          { label: 'Response Time', value: '124ms', change: '-8%', trend: 'down' },
          { label: 'Error Rate', value: '0.03%', change: '-15%', trend: 'down' },
          { label: 'Uptime', value: '99.99%', change: '0%', trend: 'stable' },
          { label: 'Requests/sec', value: '1,234', change: '+3%', trend: 'up' },
          { label: 'Active Sessions', value: '432', change: '+7%', trend: 'up' },
        ].map((stat, index) => (
          <Card key={index} variant="flat" hoverable>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{stat.label}</p>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-light text-gray-100">{stat.value}</span>
              <span className={`text-xs ${
                stat.trend === 'up' ? 'text-green-400' : 
                stat.trend === 'down' ? 'text-red-400' : 
                'text-gray-400'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="mt-3 h-1 bg-gray-800/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-red-500/50 to-red-500/30"
                style={{ width: `${60 + index * 5}%` }}
              />
            </div>
          </Card>
        ))}
      </Grid>
    </div>
  ),
};

export const VariableGaps: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 p-6 space-y-12">
      {(['none', 'sm', 'md', 'lg', 'xl'] as const).map((gap) => (
        <div key={gap}>
          <h3 className="text-lg font-light text-gray-200 mb-4">Gap: {gap}</h3>
          <Grid cols={{ default: 1, md: 3 }} gap={gap}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Card key={item} variant="gradient">
                <p className="text-sm text-gray-400">Item {item}</p>
              </Card>
            ))}
          </Grid>
        </div>
      ))}
    </div>
  ),
};

export const MobileFirst: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="mb-6 space-y-2">
        <h2 className="text-xl font-light text-gray-200">Mobile-First Responsive Grid</h2>
        <div className="flex flex-wrap gap-2">
          <Badge variant="info">Mobile: 1 col</Badge>
          <Badge variant="info">Tablet: 2 cols</Badge>
          <Badge variant="info">Desktop: 3 cols</Badge>
          <Badge variant="info">Large: 4 cols</Badge>
        </div>
      </div>
      
      <Grid cols={{ default: 1, sm: 2, lg: 3, xl: 4 }} gap="md">
        {Array.from({ length: 12 }, (_, i) => (
          <Card key={i} variant="flat">
            <div className="aspect-square bg-gradient-to-br from-red-500/20 to-red-600/10 rounded flex items-center justify-center">
              <span className="text-2xl font-light text-gray-400">{i + 1}</span>
            </div>
          </Card>
        ))}
      </Grid>
    </div>
  ),
};