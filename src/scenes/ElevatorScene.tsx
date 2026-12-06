import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import type { Match, Effect } from '../content/epoca'

// Mini-jogo: 5 rondas de 12s (~60s). Escolhe a frase certa para o pitch.
const rounds = [
  { good: 'Olá, sou o Ramalho e resolvo problemas.', bad: ['Ainda não preparei nada.', 'Posso ver os slides primeiro?'] },
  { good: 'Construímos hardware que as pessoas sentem.', bad: ['Isto devia estar a funcionar.', 'Já foi pior, juro.'] },
  { good: 'Entrega no prazo, com café incluído.', bad: ['Posso pedir mais um dia?', 'O Excel está quase pronto.'] },
  { good: 'A tua ideia sobe comigo, andar a andar.', bad: ['Desculpa, esqueci-me do que ia dizer.', 'Alguém tem uma ficha?'] },
  { good: 'Fecha o negócio no último andar.', bad: ['Isto tem WiFi?', 'Falta-me o carregador.'] },
] // [TODO] ajustar frases às piadas reais

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)

export function ElevatorScene({ match, onFinish }: { match: Match; onFinish: (e: Effect, goal: boolean) => void }) {
  const [started, setStarted] = useState(false)
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(12)
  const done = round >= rounds.length

  useEffect(() => {
    if (!started || done) return
    const id = setInterval(() => setTime((t) => t - 1), 1000)
    return () => clearInterval(id)
  }, [started, done, round])

  useEffect(() => {
    if (started && !done && time <= 0) { setRound((r) => r + 1); setTime(12) }
  }, [time, started, done])

  const pick = (good: boolean) => { if (good) setScore((s) => s + 1); setRound((r) => r + 1); setTime(12) }
  const options = !done ? shuffle([rounds[round].good, ...rounds[round].bad]) : []
  const [opts, setOpts] = useState<string[]>([])
  useEffect(() => { setOpts(options) }, [round]) // eslint-disable-line

  return (
    <div className="flex h-full flex-col gap-4 bg-gradient-to-b from-zinc-900 to-zinc-700 p-5">
      <h2 className="text-3xl font-black">{match.title}</h2>
      {!started ? (
        <>
          <p className="rounded-xl bg-black/30 p-4 text-sm">{match.intro}</p>
          <p className="text-sm">{match.question}</p>
          <button onClick={() => setStarted(true)} className="rounded-xl bg-lime-400 py-4 font-extrabold text-black">ENTRAR NO ELEVADOR</button>
        </>
      ) : !done ? (
        <>
          <div className="flex items-center justify-between">
            <motion.div key={round} initial={{ y: 20 }} animate={{ y: 0 }} className="text-5xl font-black text-lime-300">Piso {round + 1}</motion.div>
            <div className="text-3xl font-black tabular-nums">{time}s</div>
          </div>
          <div className="flex flex-col gap-3">
            {opts.map((o) => (
              <button key={o} onClick={() => pick(o === rounds[round].good)} className="rounded-xl border border-white/30 bg-white/10 p-4 text-left font-bold active:scale-95">{o}</button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="text-2xl font-black">{score >= 4 ? 'Pitch perfeito! 🏆' : score >= 2 ? 'Pitch aceitável.' : 'O elevador ficou parado no 1.º piso.'}</p>
          <p className="text-sm text-white/70">{score}/5 frases certas.</p>
          {match.star && <div className="text-sm">⭐ {match.star}</div>}
          {match.clown && <div className="text-sm">🤡 {match.clown}</div>}
          <button onClick={() => onFinish({ slides: score, moral: score * 3, reunioes: 1 }, score >= 3)} className="rounded-xl bg-lime-400 py-4 font-extrabold text-black">Próximo jogo →</button>
        </>
      )}
    </div>
  )
}
