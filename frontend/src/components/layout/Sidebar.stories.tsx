import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WorkspaceProvider } from '../../context/WorkspaceProvider'
import { Sidebar } from './Sidebar'

const meta = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    function WithProviders(Story) {
      const [queryClient] = useState(
        () =>
          new QueryClient({
            defaultOptions: {
              queries: {
                retry: false,
              },
            },
          }),
      )

      return (
        <QueryClientProvider client={queryClient}>
          <WorkspaceProvider>
            <div className="h-dvh w-full max-w-96 bg-surface">
              <Story />
            </div>
          </WorkspaceProvider>
        </QueryClientProvider>
      )
    },
  ],
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const LayerSelection: Story = {
  play: async ({ canvas, userEvent }) => {
    const voronoi = canvas.getByRole('checkbox', {
      name: 'Voronoi territories',
    })

    const delaunay = canvas.getByRole('checkbox', {
      name: 'Delaunay triangulation',
    })

    const coverage = canvas.getByRole('checkbox', {
      name: 'Coverage radius',
    })

    await expect(voronoi).toBeChecked()
    await expect(delaunay).not.toBeChecked()
    await expect(coverage).not.toBeChecked()

    await userEvent.click(voronoi)
    await userEvent.click(delaunay)
    await userEvent.click(coverage)

    await expect(voronoi).not.toBeChecked()
    await expect(delaunay).toBeChecked()
    await expect(coverage).toBeChecked()
  },
}
