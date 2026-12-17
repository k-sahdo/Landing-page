export const navLinks = [
  { href: '#recursos', label: 'Recursos' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#precos', label: 'Preços' },
  { href: '#faq', label: 'Dúvidas' },
]

export const logos = ['Padaria Trigo & Cia', 'Studio Aurora', 'Oficina Rápida', 'Café Sertão', 'Fit Bairro', 'Papelaria Nuvem']

export interface Feature {
  icon: 'chart' | 'bell' | 'link' | 'shield' | 'file' | 'spark'
  title: string
  text: string
}

export const features: Feature[] = [
  { icon: 'chart', title: 'Fluxo de caixa em tempo real', text: 'Veja entradas, saídas e projeção dos próximos 90 dias em uma única tela, sem planilhas.' },
  { icon: 'bell', title: 'Cobranças automáticas', text: 'Envie lembretes por WhatsApp e e-mail antes e depois do vencimento. Receba até 32% mais rápido.' },
  { icon: 'link', title: 'Conciliação bancária', text: 'Conecte seus bancos e deixe a Kalil casar cada lançamento com a nota ou cobrança certa.' },
  { icon: 'file', title: 'Notas e relatórios prontos', text: 'DRE, balanço simplificado e exportação para o seu contador com um clique.' },
  { icon: 'spark', title: 'Insights que importam', text: 'Alertas inteligentes avisam quando uma despesa foge do padrão ou o caixa vai apertar.' },
  { icon: 'shield', title: 'Segurança de banco', text: 'Criptografia de ponta a ponta, autenticação em duas etapas e conformidade com a LGPD.' },
]

export const steps = [
  { title: 'Crie sua conta', text: 'Leva menos de 2 minutos. Sem cartão de crédito e sem burocracia.' },
  { title: 'Conecte seus bancos', text: 'Conexão segura via Open Finance. Seus dados são importados automaticamente.' },
  { title: 'Acompanhe e decida', text: 'Painel claro com o que entrou, o que vai sair e o que merece sua atenção hoje.' },
]

export const stats = [
  { value: 12000, suffix: '+', label: 'negócios ativos' },
  { value: 32, suffix: '%', label: 'recebimento mais rápido' },
  { value: 6, suffix: 'h', label: 'economizadas por semana' },
  { value: 4.9, suffix: '/5', label: 'nota média dos clientes', decimals: 1 },
]

export const testimonials = [
  { name: 'Marina Duarte', role: 'Dona da Padaria Trigo & Cia', initials: 'MD', quote: 'Antes eu fechava o mês com medo do que ia encontrar. Hoje abro a Kalil de manhã, tomo meu café e já sei como está o caixa.' },
  { name: 'Rafael Nogueira', role: 'Sócio da Oficina Rápida', initials: 'RN', quote: 'As cobranças automáticas mudaram nosso jogo. A inadimplência caiu pela metade em dois meses, sem eu precisar ligar para ninguém.' },
  { name: 'Camila Prado', role: 'Fundadora do Studio Aurora', initials: 'CP', quote: 'Meu contador agora me elogia. Tudo conciliado, tudo no lugar. Parece que contratei um financeiro sem aumentar a folha.' },
]

export interface Plan {
  name: string
  tagline: string
  monthly: number
  annual: number
  features: string[]
  highlight?: boolean
  cta: string
}

export const plans: Plan[] = [
  { name: 'Essencial', tagline: 'Para quem está começando', monthly: 49, annual: 39, features: ['1 conta bancária', 'Fluxo de caixa', 'Relatórios básicos', 'Suporte por e-mail'], cta: 'Começar grátis' },
  { name: 'Crescimento', tagline: 'O favorito dos pequenos negócios', monthly: 99, annual: 79, features: ['Até 5 contas bancárias', 'Cobranças automáticas', 'Conciliação bancária', 'Acesso para o contador', 'Suporte prioritário'], highlight: true, cta: 'Testar 14 dias grátis' },
  { name: 'Escala', tagline: 'Para times e várias unidades', monthly: 199, annual: 159, features: ['Contas ilimitadas', 'Múltiplas empresas', 'Permissões por usuário', 'API e integrações', 'Gerente de sucesso dedicado'], cta: 'Falar com vendas' },
]

export const faqs = [
  { q: 'Preciso de cartão de crédito para testar?', a: 'Não. Você cria a conta, testa por 14 dias com todos os recursos do plano Crescimento e só decide se quer continuar no final.' },
  { q: 'Meus dados bancários estão seguros?', a: 'Sim. Usamos Open Finance regulado pelo Banco Central, criptografia de ponta a ponta e nunca temos acesso para movimentar o seu dinheiro. Somente leitura.' },
  { q: 'Funciona para MEI e para empresas maiores?', a: 'Funciona. A Kalil foi pensada para MEIs, microempresas e pequenas empresas. Se você cresce, o plano acompanha sem precisar migrar de sistema.' },
  { q: 'Posso trazer meus dados de planilhas?', a: 'Pode. Importamos arquivos CSV e Excel e te guiamos no mapeamento de categorias. Nosso time ajuda gratuitamente na primeira importação.' },
  { q: 'Posso cancelar quando quiser?', a: 'Claro. Não há fidelidade nem multa. Você cancela em dois cliques e ainda pode exportar todo o seu histórico.' },
]
