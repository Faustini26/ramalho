import { useState } from 'react'
import { motion } from 'motion/react'
import type { Match, Option, Effect } from '../content/epoca'
import { Penalty } from '../components/Penalty'

type Phase = 'intro' | 'choose' | 'result' | 'penalty' | 'end'

export function MatchScene({ match, onFinish }: { match: Match; onFinish: (effect: Effect, goal: boolean) => void }) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [opt, setOpt] = useState<Option | null>(null)
  const [goal, setGoal] = useState(false)

  return (
    <div className="pitch flex h-full flex-col gap-4 overflow-y-auto p-5">
      <div className="text-xs tracking-widest text-lime-300">{match.minute.toUpperCase()}</div>
      <h2 className="text-3xl font-black leading-tight">{match.title}</h2>
      <div className="text-sm text-white/60">vs {match.opponent}</div>

      <motion.p key={phase} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl bg-black/30 p-4 text-sm leading-relaxed">
        {phase === 'intro' && match.intro}
        {phase === 'choose' && match.question}
        {phase === 'result' && opt?.result}
        {phase === 'end' && (goal ? 'Golo! Sobe nas estatísticas.' : 'Falhou, mas a época continua.')}
      </motion.p>

      {phase === 'intro' && <Btn onClick={() => setPhase('choose')}>Apitar o início</Btn>}
      {phase === 'choose' && (
        <div className="flex flex-col gap-3">
          {match.options.map((o) => (
            <Btn key={o.label} secondary onClick={() => { setOpt(o); setPhase('result') }}>{o.label}</Btn>
          ))}
        </div>
      )}
      {phase === 'result' && <Btn onClick={() => setPhase('penalty')}>Ir para o penálti</Btn>}
      {phase === 'penalty' && opt && (
        <Penalty difficulty={opt.difficulty} onDone={(g) => { setGoal(g); setPhase('end') }} />
      )}
      {phase === 'end' && opt && (
        <>
          {(match.star || match.clown) && (
            <div className="space-y-1 text-sm">
              {match.star && <div>⭐ {match.star}</div>}
              {match.clown && <div>🤡 {match.clown}</div>}
            </div>
          )}
          <Btn onClick={() => onFinish(opt.effect, goal)}>Próximo jogo →</Btn>
        </>
      )}
    </div>
  )
}

function Btn({ children, onClick, secondary }: { children: React.ReactNode; onClick: () => void; secondary?: boolean }) {
  return (
    <button onClick={onClick} className={`rounded-xl px-5 py-4 text-left font-bold active:scale-95 ${secondary ? 'border border-white/30 bg-white/10' : 'bg-lime-400 text-center text-black'}`}>
      {children}
    </button>
  )
}
