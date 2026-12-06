import { useState } from 'react'
import { initialStats, matches, type Effect, type StatKey } from './content/epoca'
import { StatsPanel } from './components/StatsPanel'
import { Intro } from './scenes/Intro'
import { MatchScene } from './scenes/MatchScene'
import { ElevatorScene } from './scenes/ElevatorScene'
import { CardScene } from './scenes/CardScene'

// stage: -1 = intro, 0..n-1 = jogos, n = carta FUT
export default function App() {
  const [stage, setStage] = useState(-1)
  const [stats, setStats] = useState<Record<StatKey, number>>(initialStats)

  const finish = (effect: Effect, goal: boolean) => {
    setStats((s) => {
      const next = { ...s }
      for (const k of Object.keys(effect) as StatKey[]) next[k] += effect[k] ?? 0
      if (goal) next.golos += 1
      return next
    })
    setStage((n) => n + 1)
  }

  const match = matches[stage]
  return (
    <div className="mx-auto flex h-full max-w-md flex-col">
      {stage >= 0 && <StatsPanel stats={stats} />}
      <div className="min-h-0 flex-1">
        {stage === -1 && <Intro onStart={() => setStage(0)} />}
        {match?.kind === 'match' && <MatchScene key={match.id} match={match} onFinish={finish} />}
        {match?.kind === 'elevator' && <ElevatorScene key={match.id} match={match} onFinish={finish} />}
        {stage === matches.length && <CardScene stats={stats} />}
      </div>
    </div>
  )
}
