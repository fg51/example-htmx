import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'

import { mockApi } from './src/api/mock'


export default defineConfig({
  plugins: [solid(), mockApi()],
})
