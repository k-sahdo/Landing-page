import { logos } from '../data/content'

export default function Logos() {
  return (
    <section className="logos" aria-label="Negócios que usam a Kalil">
      <div className="container">
        <p>Mais de 12 mil negócios confiam na Kalil</p>
        <ul>{logos.map((l) => <li key={l}>{l}</li>)}</ul>
      </div>
    </section>
  )
}
