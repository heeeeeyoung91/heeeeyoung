import { useState } from 'react'
import { Button } from './components/Button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-lg bg-surface-subtle text-fg">
      <h1 className="text-3xl font-bold tracking-tight">Vite + React + Tailwind</h1>
      <Button onClick={() => setCount((c) => c + 1)}>count is {count}</Button>
    </main>
  )
}

export default App
