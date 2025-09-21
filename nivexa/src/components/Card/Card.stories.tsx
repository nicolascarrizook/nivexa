import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["flat", "gradient", "elevated"],
      description: "The visual style of the card",
    },
    padding: {
      control: "select",
      options: ["none", "sm", "md", "lg"],
      description: "The padding inside the card",
    },
    hoverable: {
      control: "boolean",
      description: "Whether the card has a hover effect",
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Flat: Story = {
  args: {
    variant: "flat",
    children: (
      <div>
        <h3 className="text-lg font-light text-gray-200 mb-2">Flat Card</h3>
        <p className="text-sm text-gray-400">
          This is a flat card with minimal styling
        </p>
      </div>
    ),
  },
};

export const Gradient: Story = {
  args: {
    variant: "gradient",
    children: (
      <div>
        <h3 className="text-lg font-light text-gray-200 mb-2">Gradient Card</h3>
        <p className="text-sm text-gray-400">
          This card has a subtle gradient background
        </p>
      </div>
    ),
  },
};

export const Elevated: Story = {
  args: {
    variant: "elevated",
    children: (
      <div>
        <h3 className="text-lg font-light text-gray-200 mb-2">Elevated Card</h3>
        <p className="text-sm text-gray-400">
          This card has a shadow for elevation
        </p>
      </div>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    variant: "flat",
    hoverable: true,
    children: (
      <div>
        <h3 className="text-lg font-light text-gray-200 mb-2">
          Hoverable Card
        </h3>
        <p className="text-sm text-gray-400">
          Hover over this card to see it lift
        </p>
      </div>
    ),
  },
};

export const MetricCard: Story = {
  args: {
    variant: "flat",
    hoverable: true,
    padding: "md",
    children: (
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          Active Users
        </p>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-light text-gray-100">2,543</span>
          <span className="text-xs text-green-400">+12%</span>
        </div>
        <div className="w-full h-1 bg-gray-800/50 rounded-full overflow-hidden mt-3">
          <div
            className="h-full bg-gradient-to-r from-red-500/50 to-red-500/30 transition-all duration-300"
            style={{ width: "70%" }}
          />
        </div>
      </div>
    ),
  },
};

export const ServiceCard: Story = {
  args: {
    variant: "flat",
    padding: "md",
    children: (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-light text-gray-200 flex items-center gap-2">
            <span className="text-base">⋮⋮</span>
            Recently visited
            <span className="text-xs text-gray-500">Info</span>
          </h2>
          <button className="text-gray-500 hover:text-gray-300">⋮</button>
        </div>
        <div className="space-y-1">
          {["AppSync", "Cognito", "DynamoDB"].map((service, index) => (
            <button
              key={index}
              className="w-full text-left px-3 py-2 rounded hover:bg-white/5 transition-colors flex items-center gap-3 group"
            >
              <span className="text-xs text-red-400">●</span>
              <span className="text-sm text-gray-400 group-hover:text-gray-200 font-light">
                {service}
              </span>
            </button>
          ))}
        </div>
      </div>
    ),
  },
};
