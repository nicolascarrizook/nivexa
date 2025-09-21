import type { Meta, StoryObj } from '@storybook/react';
import { useState, useEffect } from 'react';
import { Card, Badge, Container } from '../components';

const meta = {
  title: 'Foundation/Breakpoints',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
};

const BreakpointIndicator = () => {
  const { width } = useWindowSize();
  
  const getCurrentBreakpoint = () => {
    if (width >= 2560) return '4xl';
    if (width >= 1920) return '3xl';
    if (width >= 1536) return '2xl';
    if (width >= 1280) return 'xl';
    if (width >= 1024) return 'lg';
    if (width >= 768) return 'md';
    if (width >= 640) return 'sm';
    if (width >= 480) return 'xs';
    return 'mobile';
  };
  
  const breakpoint = getCurrentBreakpoint();
  
  return (
    <div className="fixed top-4 right-4 z-50">
      <Card variant="elevated">
        <div className="space-y-2">
          <div className="text-sm text-gray-400">Current Breakpoint</div>
          <div className="text-2xl font-light text-gray-100">{breakpoint}</div>
          <div className="text-xs text-gray-500">{width}px</div>
        </div>
      </Card>
    </div>
  );
};

export const BreakpointOverview: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 p-6">
      <BreakpointIndicator />
      
      <Container maxWidth="2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-light text-gray-200 mb-4">AWS-Style Breakpoints</h1>
          <p className="text-gray-400 mb-6">
            Resize your browser to see how content adapts at different breakpoints
          </p>
        </div>
        
        <div className="space-y-6">
          <Card variant="flat">
            <h2 className="text-xl font-light text-gray-200 mb-4">Standard Breakpoints</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'xs', size: '480px', color: 'bg-gray-700' },
                { name: 'sm', size: '640px', color: 'bg-gray-600' },
                { name: 'md', size: '768px', color: 'bg-blue-600' },
                { name: 'lg', size: '1024px', color: 'bg-green-600' },
                { name: 'xl', size: '1280px', color: 'bg-yellow-600' },
                { name: '2xl', size: '1536px', color: 'bg-orange-600' },
                { name: '3xl', size: '1920px', color: 'bg-red-600' },
                { name: '4xl', size: '2560px', color: 'bg-purple-600' },
              ].map((bp) => (
                <div key={bp.name} className="text-center">
                  <div className={`h-16 ${bp.color} rounded mb-2 opacity-75`} />
                  <div className="text-sm font-normal text-gray-200">{bp.name}</div>
                  <div className="text-xs text-gray-500">{bp.size}</div>
                </div>
              ))}
            </div>
          </Card>
          
          <Card variant="flat">
            <h2 className="text-xl font-light text-gray-200 mb-4">Responsive Visibility</h2>
            <div className="space-y-4">
              <div className="block xs:hidden">
                <Badge variant="error">Visible only on mobile (&lt; 480px)</Badge>
              </div>
              <div className="hidden xs:block sm:hidden">
                <Badge variant="warning">Visible only on xs (480px - 639px)</Badge>
              </div>
              <div className="hidden sm:block md:hidden">
                <Badge variant="warning">Visible only on sm (640px - 767px)</Badge>
              </div>
              <div className="hidden md:block lg:hidden">
                <Badge variant="info">Visible only on md (768px - 1023px)</Badge>
              </div>
              <div className="hidden lg:block xl:hidden">
                <Badge variant="success">Visible only on lg (1024px - 1279px)</Badge>
              </div>
              <div className="hidden xl:block 2xl:hidden">
                <Badge variant="success">Visible only on xl (1280px - 1535px)</Badge>
              </div>
              <div className="hidden 2xl:block 3xl:hidden">
                <Badge variant="default">Visible only on 2xl (1536px - 1919px)</Badge>
              </div>
              <div className="hidden 3xl:block">
                <Badge variant="default">Visible only on 3xl+ (1920px+)</Badge>
              </div>
            </div>
          </Card>
          
          <Card variant="flat">
            <h2 className="text-xl font-light text-gray-200 mb-4">Device Categories</h2>
            <div className="space-y-3">
              <div className="mobile:block hidden sm:hidden">
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded">
                  <span className="text-red-400">📱 Mobile View (max 639px)</span>
                </div>
              </div>
              <div className="hidden sm:block lg:hidden">
                <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded">
                  <span className="text-yellow-400">📱 Tablet View (640px - 1023px)</span>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded">
                  <span className="text-green-400">🖥️ Desktop View (1024px+)</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  ),
};

export const ResponsiveTypography: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 p-6">
      <Container maxWidth="xl">
        <Card variant="flat">
          <h2 className="text-xl font-light text-gray-200 mb-6">Responsive Typography</h2>
          
          <div className="space-y-6">
            <div>
              <p className="text-xs text-gray-500 mb-2">Heading</p>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-light text-gray-100">
                Responsive Heading Text
              </h1>
            </div>
            
            <div>
              <p className="text-xs text-gray-500 mb-2">Subheading</p>
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-gray-200">
                Responsive Subheading
              </h2>
            </div>
            
            <div>
              <p className="text-xs text-gray-500 mb-2">Body Text</p>
              <p className="text-sm sm:text-base lg:text-lg text-gray-400">
                This body text adapts its size based on the screen size. On mobile it's smaller 
                for better readability, and on desktop it's larger for improved legibility at 
                distance.
              </p>
            </div>
            
            <div>
              <p className="text-xs text-gray-500 mb-2">Small Text</p>
              <p className="text-xs sm:text-sm lg:text-base text-gray-500">
                Small text also scales responsively to maintain hierarchy
              </p>
            </div>
          </div>
        </Card>
      </Container>
    </div>
  ),
};

export const ResponsiveSpacing: Story = {
  render: () => (
    <div className="min-h-screen bg-gray-900 p-2 sm:p-4 md:p-6 lg:p-8 xl:p-12">
      <Container maxWidth="xl">
        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          <Card variant="flat">
            <div className="p-2 sm:p-4 md:p-6 lg:p-8">
              <h2 className="text-xl font-light text-gray-200 mb-4">Responsive Padding</h2>
              <p className="text-sm text-gray-400">
                This card's padding increases with screen size: 8px → 16px → 24px → 32px
              </p>
            </div>
          </Card>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 md:gap-6 lg:gap-8">
            <Card variant="gradient">
              <p className="text-sm text-gray-400">Responsive gap between cards</p>
            </Card>
            <Card variant="gradient">
              <p className="text-sm text-gray-400">Gap increases with screen size</p>
            </Card>
          </div>
          
          <Card variant="flat">
            <div className="space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-6">
              <div className="h-12 bg-gray-800/50 rounded" />
              <div className="h-12 bg-gray-800/50 rounded" />
              <div className="h-12 bg-gray-800/50 rounded" />
            </div>
          </Card>
        </div>
      </Container>
    </div>
  ),
};