import { steps } from '../data/content'
import Reveal from './Reveal'

export default function HowItWorks() {
  return (
    <section className="section section-alt" id="como-funciona">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Como funciona</span>
          <h2>Do cadastro ao controle total em 3 passos</h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <li className="step">
                <span className="step-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
