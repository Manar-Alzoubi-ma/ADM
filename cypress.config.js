import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
  },
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
    },
    // use the default support file in cypress/support/component.js
    supportFile: 'cypress/support/component.js',
  },
})
