import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'

// Marcador oscila na baliza; toca-se para rematar. Zona de golo mais estreita = mais difícil.
export function Penalty({ difficulty, onDone }: { difficulty: 1 | 2 | 3; onDone: (goal: boolean) => void }) {
  const [pos, setPos] = useState(0) // 0..1
  const [result, setResult] = useState<null | boolean>(null)
  const posRef = useRef(0)
  const stopped = useRef(false)
  const zone = { 1: 0.4, 2: 0.28, 3: 0.18 }[difficulty]
  const speed = { 1: 0.9, 2: 1.3, 3: 1.8 }[difficulty]

  useEffect(() => {
    let raf = 0
    const t0 = performance.now()
    const loop = (t: number) => {
      if (stopped.current) return
      const x = (Math.sin(((t - t0) / 1000) * speed * Math.PI) + 1) / 2
      posRef.current = x
      setPos(x)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [speed])

  const shoot = () => {
    if (stopped.current) return
    stopped.current = true
    const goal = Math.abs(posRef.current - 0.5) <= zone / 2
    setResult(goal)
    if (goal) confetti({ particleCount: 90, spread: 70, origin: { y: 0.7 } })
    setTimeout(() => onDone(goal), 1400)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-white/70">Penálti! Toca quando a bola estiver na zona verde.</p>
      <div className="relative h-16 w-full max-w-sm rounded-lg border-2 border-white/70 bg-white/10">
        <div className="absolute inset-y-0 rounded bg-lime-400/40" style={{ left: `${(0.5 - zone / 2) * 100}%`, width: `${zone * 100}%` }} />
        <div className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow" style={{ left: `${pos * 100}%` }}>⚽</div>
      </div>
      {result === null ? (
        <button onClick={shoot} className="w-full max-w-sm rounded-xl bg-lime-400 py-4 text-lg font-extrabold text-black active:scale-95">REMATAR</button>
      ) : (
        <div className="text-2xl font-black">{result ? '⚽ GOLOOOO!' : '🧤 Defendeu o guarda-redes!'}</div>
      )}
    </div>
  )
}
