import { useEffect, useState } from 'react'
import { stats } from '../data/content'
import { useInView } from '../hooks/useInView'

function Counter({ to, decimals = 0, run }: { to: number; decimals?: number; run: boolean }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(to)
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1400, 1)
      setV(to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, to])
  return <>{v.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>
}

export default function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  return (
    <section className="stats">
      <div className="container stats-grid" ref={ref}>
        {stats.map((s) => (
          <div key={s.label}>
            <strong><Counter to={s.value} decimals={s.decimals} run={inView} />{s.suffix}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
