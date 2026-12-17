import { testimonials } from '../data/content'
import Reveal from './Reveal'

export default function Testimonials() {
  return (
    <section className="section" id="depoimentos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Depoimentos</span>
          <h2>Quem usa, recomenda</h2>
        </div>
        <div className="grid-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="card testimonial">
                <div className="stars" aria-label="5 de 5 estrelas">★★★★★</div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <span className="avatar" aria-hidden="true">{t.initials}</span>
                  <span><b>{t.name}</b><small>{t.role}</small></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
