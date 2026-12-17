import { useState } from 'react'
import { plans } from '../data/content'
import Icon from './Icon'
import Reveal from './Reveal'

export default function Pricing() {
  const [annual, setAnnual] = useState(true)
  return (
    <section className="section section-alt" id="precos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Preços</span>
          <h2>Planos que cabem no seu bolso</h2>
          <p>Comece grátis e evolua quando fizer sentido.</p>
          <div className="toggle" role="group" aria-label="Período de cobrança">
            <button className={!annual ? 'on' : ''} aria-pressed={!annual} onClick={() => setAnnual(false)}>Mensal</button>
            <button className={annual ? 'on' : ''} aria-pressed={annual} onClick={() => setAnnual(true)}>Anual <em>−20%</em></button>
          </div>
        </div>
        <div className="grid-3 pricing">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <article className={`card plan ${p.highlight ? 'is-highlight' : ''}`}>
                {p.highlight && <span className="plan-badge">Mais popular</span>}
                <h3>{p.name}</h3>
                <p className="tagline">{p.tagline}</p>
                <p className="price"><span>R$</span><strong>{annual ? p.annual : p.monthly}</strong><small>/mês</small></p>
                <ul>
                  {p.features.map((f) => <li key={f}><Icon name="check" size={18} />{f}</li>)}
                </ul>
                <a className={`btn ${p.highlight ? 'btn-primary' : 'btn-outline'} btn-block`} href="#cta">{p.cta}</a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
