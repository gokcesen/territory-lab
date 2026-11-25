import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { LocateFixed, Layers, Plus, Minus } from 'lucide-react'
import { IconButton } from './IconButton'

const meta = {
  title: 'UI/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    label: 'Use my location',
    icon: <LocateFixed size={18} />,
  },
} satisfies Meta<typeof IconButton>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', {
      name: 'Use my location',
    })

    await expect(button).toBeInTheDocument()
    await expect(button).toHaveAccessibleName('Use my location')
  },
}

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', {
      name: 'Use my location',
    })

    await expect(button).toBeDisabled()
  },
}

export const MapControls: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <IconButton label="Zoom in" icon={<Plus size={18} />} />
      <IconButton label="Zoom out" icon={<Minus size={18} />} />
      <IconButton label="Map layers" icon={<Layers size={18} />} />
      <IconButton label="Use my location" icon={<LocateFixed size={18} />} />
    </div>
  ),
}

export const Clickable: Story = {
  args: {
    onClick: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', {
      name: 'Use my location',
    })

    await userEvent.click(button)

    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}
