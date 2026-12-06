import { player, statLabels, type StatKey } from '../content/epoca'

export function StatsPanel({ stats }: { stats: Record<StatKey, number> }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-black/40 px-3 py-2 text-[11px] backdrop-blur">
      <span className="font-bold tracking-wider text-lime-300">{player.startup.toUpperCase()}</span>
      <div className="flex gap-3">
        {(Object.keys(statLabels) as StatKey[]).map((k) => (
          <div key={k} className="text-center leading-tight">
            <div className="text-sm font-bold tabular-nums">{stats[k]}</div>
            <div className="text-[9px] uppercase text-white/50">{statLabels[k].split(' ')[0]}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
