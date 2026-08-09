import { greet } from '@repo/shared'
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <h1>{greet('React Monorepo')}</h1>
      <p>Vite+ · pnpm workspace · apps/web + packages/shared</p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        count is {count}
      </button>
    </main>
  )
}
