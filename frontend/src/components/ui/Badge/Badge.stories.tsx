import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Badge } from './Badge'

const meta = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    children: 'Retail',
  },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Neutral: Story = {}

export const Accent: Story = {
  args: {
    variant: 'accent',
    children: 'Nearest branch',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Nearest branch')).toBeVisible()
  },
}

export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Active',
  },
}

export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'Limited coverage',
  },
}

export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Inactive',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Retail</Badge>
      <Badge variant="accent">Nearest branch</Badge>
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Limited coverage</Badge>
      <Badge variant="danger">Inactive</Badge>
    </div>
  ),
}
