import { formatIgnores } from './ignores.ts'

export const formatConfig = {
  ignorePatterns: formatIgnores,
  singleQuote: true,
  semi: false,
  sortImports: {
    groups: [
      'type-import',
      ['type-parent', 'type-sibling', 'type-index', 'type-internal'],
      'value-builtin',
      'value-external',
      ['value-internal', 'value-subpath'],
      ['value-parent', 'value-sibling', 'value-index'],
      ['side_effect_style', 'side_effect'],
      'unknown',
    ],
    newlinesBetween: false,
    sortSideEffects: false,
  },
  sortPackageJson: true,
}
