import { formatConfig, lintConfig, stagedConfig } from '@repo/vite-plus-config'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  fmt: formatConfig,
  lint: lintConfig,
  run: {
    cache: true,
  },
  staged: stagedConfig,
})
