import { features } from '../data/content'
import Icon from './Icon'
import Reveal from './Reveal'

export default function Features() {
  return (
    <section className="section" id="recursos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Recursos</span>
          <h2>Tudo o que o seu financeiro precisa, sem complicação</h2>
          <p>Ferramentas pensadas para quem não tem tempo a perder com burocracia.</p>
        </div>
        <div className="grid-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <article className="card feature">
                <span className="feature-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
