import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Card } from './Card'

const meta = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    className: 'w-72 max-w-full',
    children: 'Card content',
  },
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Card content')).toBeInTheDocument()
  },
}

export const Metric: Story = {
  args: {
    children: (
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted">Nearest branch</p>

        <p className="text-2xl font-semibold text-primary">
          1.2 km
        </p>

        <p className="text-xs text-muted">
          Distance from selected location
        </p>
      </div>
    ),
  },
}

export const BranchDetails: Story = {
  args: {
    children: (
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold text-primary">
          Zara — Alexanderplatz
        </h3>

        <p className="text-xs text-muted">
          Berlin, Germany
        </p>

        <p className="text-sm font-medium text-accent">
          1.2 km away
        </p>
      </div>
    ),
  },
}
