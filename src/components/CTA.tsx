import { useState, type FormEvent } from 'react'
import Icon from './Icon'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const [touched, setTouched] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (valid) setDone(true)
  }

  return (
    <section className="cta" id="cta">
      <div className="container">
        <h2>Pronto para ter o controle do seu caixa?</h2>
        <p>Crie sua conta em 2 minutos e teste todos os recursos por 14 dias.</p>
        {done ? (
          <p className="success" role="status"><Icon name="check" size={20} /> Pronto! Enviamos o link de acesso para {email}.</p>
        ) : (
          <form onSubmit={submit} noValidate>
            <label className="sr-only" htmlFor="email">Seu melhor e-mail</label>
            <input id="email" type="email" placeholder="Seu melhor e-mail" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)} aria-invalid={touched && !valid} aria-describedby="email-err" autoComplete="email" />
            <button className="btn btn-light btn-lg" type="submit">Criar conta grátis</button>
            <p id="email-err" className="err" role="alert">{touched && !valid ? 'Digite um e-mail válido, como nome@empresa.com' : ''}</p>
          </form>
        )}
      </div>
    </section>
  )
}
