import Icon from './Icon'

const bars = [38, 52, 44, 66, 58, 78, 70, 92]

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill"><span className="dot" /> Novo: cobranças por WhatsApp</span>
          <h1>Finanças simples para quem <span className="grad">faz o negócio acontecer</span></h1>
          <p className="lead">Fluxo de caixa, cobranças e relatórios em um só lugar. Menos planilha, mais tempo para o que importa: crescer.</p>
          <div className="hero-cta">
            <a className="btn btn-primary btn-lg" href="#precos">Começar grátis <Icon name="arrow" size={18} /></a>
            <a className="btn btn-outline btn-lg" href="#como-funciona">Ver como funciona</a>
          </div>
          <ul className="trust">
            <li><Icon name="check" size={16} /> Sem cartão de crédito</li>
            <li><Icon name="check" size={16} /> 14 dias grátis</li>
            <li><Icon name="check" size={16} /> Cancele quando quiser</li>
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="card dash">
            <div className="dash-top">
              <div>
                <small>Saldo em caixa</small>
                <strong>R$ 48.320,90</strong>
              </div>
              <span className="badge-up">▲ 12,4%</span>
            </div>
            <div className="bars">
              {bars.map((h, i) => (
                <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }} className={i === bars.length - 1 ? 'is-last' : ''} />
              ))}
            </div>
            <div className="dash-rows">
              <div><span className="ico in">+</span> Pedido #1042 <b>+ R$ 1.280</b></div>
              <div><span className="ico out">−</span> Fornecedor Moinho <b>− R$ 640</b></div>
            </div>
          </div>
          <div className="card float float-a"><span className="ico in">✓</span><div><b>Cobrança paga</b><small>Studio Aurora · agora</small></div></div>
          <div className="card float float-b"><span className="ico warn">!</span><div><b>Caixa apertado</b><small>Previsto para dia 24</small></div></div>
        </div>
      </div>
    </section>
  )
}
