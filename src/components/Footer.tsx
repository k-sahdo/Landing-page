import { navLinks } from '../data/content'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Logo />
          <p>Finanças simples para pequenos negócios.</p>
        </div>
        <nav aria-label="Rodapé">{navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} Kalil. Todos os direitos reservados. Conteúdo fictício para demonstração.</div>
    </footer>
  )
}
