import { describe, expect, it } from 'vite-plus/test'
import { greet } from '../src/index.ts'

describe('greet', () => {
  it('returns a greeting', () => {
    expect(greet('World')).toBe('Hello, World')
  })
})
