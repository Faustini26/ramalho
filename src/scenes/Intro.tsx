import { motion } from 'motion/react'
import { player, season } from '../content/epoca'

export function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="pitch flex h-full flex-col items-center justify-center gap-6 p-6 text-center">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-xs tracking-[0.3em] text-lime-300">
        TRANSMISSÃO EM DIRETO · JUNITEC FC
      </motion.div>
      <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}>
        <div className="text-7xl font-black text-lime-300">#{player.number}</div>
        <div className="text-4xl font-black">{player.name}</div>
        <div className="mt-2 text-white/60">{season}</div>
      </motion.div>
      <p className="max-w-xs text-sm text-white/70">Estatísticas automáticas sobre ti. Sim, é irónico. Boa sorte.</p>
      <button onClick={onStart} className="rounded-xl bg-lime-400 px-10 py-4 text-lg font-extrabold text-black active:scale-95">COMEÇAR A ÉPOCA</button>
      <div className="text-[11px] text-white/40">Powered by {player.startup}™</div>
    </div>
  )
}
