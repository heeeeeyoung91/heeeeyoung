import type { Preview } from '@storybook/react'
import '../src/index.css'

const preview: Preview = {
  // Storybook 8: enable autodocs globally here.
  // (`docs.autodocs` in main.ts is deprecated.)
  tags: ['autodocs'],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
