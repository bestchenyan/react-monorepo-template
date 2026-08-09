export const generatedIgnores = ['**/coverage/**', '**/dist/**', '**/*.d.{ts,cts,mts}']

export const externalIgnores = ['**/.agents/**', '**/node_modules/**', '**/public/vendor/**']

export const lintIgnores = [...generatedIgnores, ...externalIgnores]

export const formatIgnores = [...generatedIgnores, ...externalIgnores, 'pnpm-lock.yaml']
