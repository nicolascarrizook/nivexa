import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { useState } from 'react';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'The size of the modal',
    },
    isOpen: {
      control: 'boolean',
      description: 'Whether the modal is open',
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Default Modal"
        >
          <p className="text-gray-400">
            This is a default modal with a title and close button.
          </p>
        </Modal>
      </>
    );
  },
};

export const WithFooter: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal with Footer</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Confirm Action"
          footer={
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Confirm
              </Button>
            </div>
          }
        >
          <p className="text-gray-400">
            Are you sure you want to proceed with this action?
          </p>
        </Modal>
      </>
    );
  },
};

export const FormModal: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Form Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Advanced Options"
          footer={
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Apply Changes
              </Button>
            </div>
          }
        >
          <div className="space-y-4">
            <Input
              label="Placement Group"
              placeholder="Enter placement group"
              fullWidth
            />
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider block mb-1">
                Monitoring Level
              </label>
              <select className="w-full bg-transparent border border-gray-700/50 text-gray-200 px-3 py-1.5 rounded focus:border-red-500/50 focus:outline-none transition-all duration-150">
                <option>Basic</option>
                <option>Detailed</option>
              </select>
            </div>
            <Input
              label="Instance Name"
              placeholder="my-instance-01"
              helperText="Use lowercase letters, numbers, and hyphens only"
              fullWidth
            />
          </div>
        </Modal>
      </>
    );
  },
};

export const SmallModal: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Small Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Quick Action"
          size="sm"
          footer={
            <div className="flex justify-end gap-3">
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                OK
              </Button>
            </div>
          }
        >
          <p className="text-gray-400">
            Action completed successfully.
          </p>
        </Modal>
      </>
    );
  },
};

export const LargeModal: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Large Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Instance Configuration"
          size="lg"
          footer={
            <div className="flex justify-between">
              <Button variant="link">Reset to defaults</Button>
              <div className="flex gap-3">
                <Button variant="ghost" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => setIsOpen(false)}>
                  Launch Instance
                </Button>
              </div>
            </div>
          }
        >
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Instance Name" placeholder="my-instance-01" fullWidth />
              <Input label="Instance Type" placeholder="t2.micro" fullWidth />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Region" value="us-east-1" disabled fullWidth />
              <Input label="Availability Zone" placeholder="us-east-1a" fullWidth />
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider block mb-2">
                Security Groups
              </label>
              <div className="border border-gray-700/50 rounded p-3 space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-600" />
                  <span className="text-sm text-gray-400">default</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-600" />
                  <span className="text-sm text-gray-400">web-server</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-600" />
                  <span className="text-sm text-gray-400">database</span>
                </label>
              </div>
            </div>
          </div>
        </Modal>
      </>
    );
  },
};