import { useState } from 'react'
import { faqs } from '../data/content'
import Icon from './Icon'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section" id="faq">
      <div className="container narrow">
        <div className="section-head">
          <span className="eyebrow">Dúvidas</span>
          <h2>Perguntas frequentes</h2>
        </div>
        <div className="faq">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    {f.q}
                    <Icon name="plus" size={20} />
                  </button>
                </h3>
                <div className="faq-panel" id={`faq-${i}`} role="region">
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
