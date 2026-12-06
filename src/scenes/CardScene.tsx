import { useRef } from 'react'
import { toPng } from 'html-to-image'
import { player, season, reportLines, type StatKey } from '../content/epoca'

const clamp = (n: number) => Math.max(40, Math.min(99, Math.round(n)))

export function CardScene({ stats }: { stats: Record<StatKey, number> }) {
  const ref = useRef<HTMLDivElement>(null)
  const attrs = [
    ['PIT', clamp(70 + stats.slides * 4 + stats.moral / 5)],
    ['XLS', clamp(60 + stats.slides * 5)],
    ['CAF', clamp(50 + stats.cafes * 5)],
    ['REU', clamp(50 + stats.reunioes * 6)],
    ['FIN', clamp(55 + stats.golos * 10)],
    ['PON', 61], // [TODO] piada: pontualidade
  ] as const
  const ovr = clamp(attrs.reduce((s, [, v]) => s + v, 0) / attrs.length)

  const save = async () => {
    if (!ref.current) return
    const url = await toPng(ref.current, { pixelRatio: 2 })
    const a = document.createElement('a')
    a.download = 'ramalho-carta-fut.png'
    a.href = url
    a.click()
  }

  return (
    <div className="pitch flex h-full flex-col items-center gap-4 overflow-y-auto p-5">
      <div ref={ref} className="w-72 rounded-3xl bg-gradient-to-b from-yellow-300 to-yellow-600 p-5 text-black shadow-2xl">
        <div className="flex justify-between">
          <div>
            <div className="text-5xl font-black leading-none">{ovr}</div>
            <div className="text-sm font-bold">{player.position}</div>
          </div>
          <div className="text-right text-xs font-bold">{season}<br />JUNITEC FC</div>
        </div>
        <div className="my-4 flex h-32 items-center justify-center rounded-xl bg-black/10 text-6xl">🧑‍💼</div>
        {/* TODO: trocar pelo retrato real em public/fotos */}
        <div className="border-b border-black/30 pb-1 text-center text-2xl font-black">{player.short}</div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {attrs.map(([k, v]) => (
            <div key={k}><span className="text-xl font-black">{v}</span> <span className="text-xs font-bold">{k}</span></div>
          ))}
        </div>
        <div className="mt-3 text-center text-[10px] font-bold opacity-70">Powered by {player.startup}™</div>
      </div>
      <div className="w-72 rounded-xl bg-black/40 p-3 text-xs">
        <div className="mb-1 font-bold text-lime-300">RELATÓRIO DE FIM DE ÉPOCA</div>
        <div>Golos: {stats.golos} · Cafés: {stats.cafes} · Reuniões: {stats.reunioes}</div>
        {reportLines.map((l) => <div key={l} className="mt-1 text-white/70">• {l}</div>)}
      </div>
      <button onClick={save} className="w-72 rounded-xl bg-lime-400 py-4 font-extrabold text-black active:scale-95">GUARDAR CARTA (PNG)</button>
    </div>
  )
}
