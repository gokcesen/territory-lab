import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Search } from 'lucide-react'
import { Input } from './Input'

const meta = {
  title: 'UI/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    label: 'Brand',
    placeholder: 'Search for a brand...',
  },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithIcon: Story = {
  args: {
    leadingIcon: <Search size={16} />,
  },
}

export const WithHelperText: Story = {
  args: {
    helperText: 'Enter a brand name to find nearby branches.',
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Brand' })

    await expect(input).toHaveAccessibleDescription('Enter a brand name to find nearby branches.')
  },
}

export const Error: Story = {
  args: {
    defaultValue: 'Z',
    error: 'Please enter at least 2 characters.',
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Brand' })

    await expect(input).toBeInvalid()
    await expect(input).toHaveAccessibleDescription('Please enter at least 2 characters.')
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Brand' })

    await expect(input).toBeDisabled()
  },
}

export const Uncontrolled: Story = {
  args: {
    defaultValue: 'Zara',
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Brand' })

    await expect(input).toHaveValue('Zara')

    await userEvent.clear(input)
    await userEvent.type(input, 'IKEA')

    await expect(input).toHaveValue('IKEA')
  },
}

export const Controlled: Story = {
  render: function ControlledInput(args) {
    const [value, setValue] = useState('')

    return (
      <div className="flex w-72 flex-col gap-3">
        <Input {...args} value={value} onChange={(event) => setValue(event.target.value)} />

        <p className="text-sm text-muted">Current value: {value}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Brand' })

    await userEvent.type(input, 'Subway')

    await expect(input).toHaveValue('Subway')
    await expect(canvas.getByText('Current value: Subway')).toBeInTheDocument()
  },
}
