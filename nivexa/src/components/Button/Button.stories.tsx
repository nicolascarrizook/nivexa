import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "link"],
      description: "The visual style of the button",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "The size of the button",
    },
    disabled: {
      control: "boolean",
      description: "Whether the button is disabled",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: "Launch Instance",
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    children: "Create Bucket",
    variant: "secondary",
  },
};

export const Ghost: Story = {
  args: {
    children: "Advanced Options",
    variant: "ghost",
  },
};

export const Link: Story = {
  args: {
    children: "View all services →",
    variant: "link",
  },
};

export const Small: Story = {
  args: {
    children: "+ Add widgets",
    variant: "primary",
    size: "sm",
  },
};

export const Large: Story = {
  args: {
    children: "Create Application",
    variant: "primary",
    size: "lg",
  },
};

export const Disabled: Story = {
  args: {
    children: "Disabled Button",
    variant: "primary",
    disabled: true,
  },
};

export const AllVariants: Story = {
  args: {
    children: "Button",
    variant: "primary",
    size: "md",
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>
      <div className="flex gap-2">
        <Button variant="primary" size="sm">
          Small
        </Button>
        <Button variant="primary" size="md">
          Medium
        </Button>
        <Button variant="primary" size="lg">
          Large
        </Button>
      </div>
    </div>
  ),
};
