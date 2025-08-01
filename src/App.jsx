import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { MessageCircle, Phone, Mail, MapPin, Clock, Star, CheckCircle, Users, Shield, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import './App.css'

// Importando as imagens
import logoImg from './assets/logo.jpeg'
import cleaningSuppliesImg from './assets/cleaning-supplies.png'
import residentialCleaningImg from './assets/residential-cleaning.png'
import commercialCleaningImg from './assets/commercial-cleaning.jpg'
import condominiumCleaningImg from './assets/condominium-cleaning.jpg'

// Importando os novos componentes
import BlogSection from './components/BlogSection.jsx'
import GaleriaSection from './components/GaleriaSection.jsx'
import OrcamentoRapido from './components/OrcamentoRapido.jsx'

// Componente Header
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src={logoImg} alt="Alpha Pérola Logo" className="w-12 h-12 rounded-full" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">Alpha Pérola</h1>
              <p className="text-sm text-gray-600">Limpeza & Manutenção</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a href="#inicio" className="text-gray-700 hover:alpha-text-pink transition-colors">Início</a>
            <a href="#sobre" className="text-gray-700 hover:alpha-text-pink transition-colors">Sobre</a>
            <a href="#servicos" className="text-gray-700 hover:alpha-text-pink transition-colors">Serviços</a>
            <a href="#galeria" className="text-gray-700 hover:alpha-text-pink transition-colors">Galeria</a>
            <a href="#depoimentos" className="text-gray-700 hover:alpha-text-pink transition-colors">Depoimentos</a>
            <a href="#contato" className="text-gray-700 hover:alpha-text-pink transition-colors">Contato</a>
            <a href="#blog" className="text-gray-700 hover:alpha-text-pink transition-colors">Blog</a>
          </nav>

          <div className="flex items-center space-x-3">
            <Button className="alpha-bg-pink hover:bg-pink-600 text-white">
              <Phone className="w-4 h-4 mr-2" />
              (11) 96612-2842
            </Button>
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span className={`bg-gray-800 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
                <span className={`bg-gray-800 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`bg-gray-800 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              <a href="#inicio" className="text-gray-700 hover:alpha-text-pink transition-colors">Início</a>
              <a href="#sobre" className="text-gray-700 hover:alpha-text-pink transition-colors">Sobre</a>
              <a href="#servicos" className="text-gray-700 hover:alpha-text-pink transition-colors">Serviços</a>
              <a href="#galeria" className="text-gray-700 hover:alpha-text-pink transition-colors">Galeria</a>
              <a href="#depoimentos" className="text-gray-700 hover:alpha-text-pink transition-colors">Depoimentos</a>
              <a href="#contato" className="text-gray-700 hover:alpha-text-pink transition-colors">Contato</a>
              <a href="#blog" className="text-gray-700 hover:alpha-text-pink transition-colors">Blog</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

// Componente Hero Section
function HeroSection() {
  return (
    <section id="inicio" className="alpha-gradient text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <div className="fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Serviços de Limpeza Profissional<br />
            <span className="text-yellow-300">em São Paulo</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            A Alpha Pérola é uma empresa de limpeza residencial, empresarial e de condomínios 
            com 3 anos de experiência oferecendo qualidade, pronto atendimento e preços acessíveis 
            nas zonas norte, oeste, sul e leste de São Paulo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-pink-600 hover:bg-gray-100 text-lg px-8 py-3">
              <MessageCircle className="w-5 h-5 mr-2" />
              Solicitar Orçamento Gratuito
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-pink-600 text-lg px-8 py-3">
              <Phone className="w-5 h-5 mr-2" />
              (11) 96612-2842
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

// Componente Diferenciais
function DiferenciaisSection() {
  const diferenciais = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Qualidade Garantida",
      description: "Profissionais treinados e produtos de alta qualidade para resultados excepcionais."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Pronto Atendimento",
      description: "Resposta rápida e agendamento flexível para sua comodidade."
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Preços Acessíveis",
      description: "Tarifas justas e transparentes, sem surpresas no final do serviço."
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Nossos Diferenciais</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Por que escolher a Alpha Pérola para seus serviços de limpeza?
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {diferenciais.map((item, index) => (
            <Card key={index} className="service-card text-center p-6">
              <CardContent className="pt-6">
                <div className="alpha-text-pink mb-4 flex justify-center">
                  {item.icon}
                </div>
                <h4 className="text-xl font-semibold mb-3">{item.title}</h4>
                <p className="text-gray-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Componente Serviços
function ServicosSection() {
  const servicos = [
    {
      title: "Limpeza Residencial 4h",
      price: "R$ 140,00",
      area: "Até 60m²",
      image: residentialCleaningImg,
      features: ["Limpeza completa de todos os cômodos", "Produtos de limpeza profissional inclusos", "Profissional qualificado e treinado"]
    },
    {
      title: "Limpeza Residencial 6h",
      price: "R$ 162,00", 
      area: "Até 90m²",
      image: cleaningSuppliesImg,
      features: ["Limpeza detalhada e organização", "Produtos de alta qualidade", "Serviço de limpeza residencial completo"]
    },
    {
      title: "Limpeza Residencial 8h",
      price: "R$ 184,00",
      area: "Até 120m²", 
      image: commercialCleaningImg,
      features: ["Limpeza profunda de toda residência", "Todos os cômodos inclusos", "Garantia de qualidade nos serviços"]
    }
  ]

  const outrosServicos = [
    "Faxina Pesada e Limpeza Profunda",
    "Limpeza Pós-Obra Especializada", 
    "Manutenção Predial Completa",
    "Serviço de Passar Roupas",
    "Limpeza Empresarial e Comercial",
    "Limpeza de Condomínios e Áreas Comuns"
  ]

  return (
    <section id="servicos" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Nossos Serviços de Limpeza Profissional</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A Alpha Pérola oferece uma ampla gama de serviços de limpeza residencial, empresarial e de condomínios 
            em São Paulo, atendendo as zonas norte, oeste, sul e leste, sempre com preços transparentes e qualidade garantida.
          </p>
        </div>

        {/* Serviços principais com preços */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {servicos.map((servico, index) => (
            <Card key={index} className="service-card overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src={servico.image} 
                  alt={`${servico.title} - Serviços de limpeza profissional Alpha Pérola`}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="alpha-text-pink">{servico.title}</CardTitle>
                <CardDescription>{servico.area}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold alpha-text-salmon mb-4">{servico.price}</div>
                <ul className="space-y-2">
                  {servico.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 alpha-text-pink mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-4 alpha-bg-pink hover:bg-pink-600">
                  Solicitar Orçamento Gratuito
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Outros serviços */}
        <div className="bg-gray-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-6">Outros Serviços de Limpeza Especializados</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {outrosServicos.map((servico, index) => (
              <div key={index} className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <CheckCircle className="w-5 h-5 alpha-text-pink mr-3" />
                <span className="font-medium">{servico}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <p className="text-gray-600 mb-4">
              Precisa de um serviço específico? Entre em contato conosco para um orçamento personalizado!
            </p>
            <Button className="alpha-bg-pink hover:bg-pink-600 text-white px-8 py-3">
              <Phone className="w-4 h-4 mr-2" />
              Falar com Especialista
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

// Componente Sobre
function SobreSection() {
  return (
    <section id="sobre" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="slide-in-left">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Sobre a Alpha Pérola</h3>
            <p className="text-lg text-gray-600 mb-6">
              Com 3 anos de experiência no mercado, a Alpha Pérola Limpeza Manutenção se consolidou 
              como uma empresa confiável e eficiente no ramo de limpeza residencial, empresarial e de condomínios.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Nossa missão é proporcionar ambientes limpos, saudáveis e organizados, sempre com 
              o compromisso de oferecer qualidade, pronto atendimento e preços justos.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold alpha-text-pink">3+</div>
                <div className="text-sm text-gray-600">Anos de Experiência</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold alpha-text-pink">500+</div>
                <div className="text-sm text-gray-600">Clientes Satisfeitos</div>
              </div>
            </div>
          </div>
          <div className="slide-in-right">
            <img 
              src={condominiumCleaningImg} 
              alt="Equipe Alpha Pérola"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// Componente Depoimentos
function DepoimentosSection() {
  const depoimentos = [
    {
      nome: "Maria Silva",
      texto: "Excelente serviço! A equipe é muito profissional e deixou minha casa impecável. Recomendo!",
      avaliacao: 5,
      servico: "Limpeza Residencial"
    },
    {
      nome: "João Santos",
      texto: "Contratei para limpeza pós-obra e fiquei impressionado com o resultado. Muito eficientes!",
      avaliacao: 5,
      servico: "Limpeza Pós-Obra"
    },
    {
      nome: "Ana Costa",
      texto: "Atendimento rápido e preço justo. A Alpha Pérola é minha primeira opção para limpeza.",
      avaliacao: 5,
      servico: "Limpeza Empresarial"
    }
  ]

  return (
    <section id="depoimentos" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">O que nossos clientes dizem</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior recompensa
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {depoimentos.map((depoimento, index) => (
            <Card key={index} className="service-card">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(depoimento.avaliacao)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{depoimento.texto}"</p>
                <div className="border-t pt-4">
                  <div className="font-semibold">{depoimento.nome}</div>
                  <div className="text-sm text-gray-500">{depoimento.servico}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Componente Contato
function ContatoSection() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    endereco: '',
    servico: '',
    horario: '',
    mensagem: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Criar o corpo do e-mail
    const emailBody = `
Nome: ${formData.nome}
Telefone: ${formData.telefone}
E-mail: ${formData.email}
Endereço: ${formData.endereco}
Tipo de Serviço: ${formData.servico}
Melhor Horário: ${formData.horario}
Observações: ${formData.mensagem}
    `.trim()
    
    // Criar link mailto
    const mailtoLink = `mailto:karinadelfino10@gmail.com?subject=Solicitação de Orçamento - Alpha Pérola&body=${encodeURIComponent(emailBody)}`
    
    // Abrir cliente de e-mail
    window.location.href = mailtoLink
    
    // Também enviar via WhatsApp como backup
    const whatsappMessage = `Olá! Gostaria de solicitar um orçamento:
    
Nome: ${formData.nome}
Telefone: ${formData.telefone}
Serviço: ${formData.servico}
${formData.mensagem ? `Observações: ${formData.mensagem}` : ''}`
    
    const whatsappUrl = `https://wa.me/5511966122842?text=${encodeURIComponent(whatsappMessage)}`
    
    // Abrir WhatsApp em nova aba após um pequeno delay
    setTimeout(() => {
      window.open(whatsappUrl, '_blank')
    }, 1000)
    
    alert('Redirecionando para seu cliente de e-mail e WhatsApp. Entraremos em contato em breve!')
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <section id="contato" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Entre em Contato</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Solicite seu orçamento gratuito e sem compromisso
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Informações de contato */}
          <div>
            <h4 className="text-2xl font-bold mb-6">Fale Conosco</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="w-5 h-5 alpha-text-pink mr-3" />
                <div>
                  <div className="font-semibold">(11) 96612-2842</div>
                  <div className="text-sm text-gray-600">WhatsApp e Ligações</div>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 alpha-text-pink mr-3" />
                <div>
                  <div className="font-semibold">(11) 99015-2954</div>
                  <div className="text-sm text-gray-600">Telefone Alternativo</div>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 alpha-text-pink mr-3" />
                <div>
                  <div className="font-semibold">karinadelfino10@gmail.com</div>
                  <div className="text-sm text-gray-600">E-mail para contato</div>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 alpha-text-pink mr-3" />
                <div>
                  <div className="font-semibold">@alpha_perola</div>
                  <div className="text-sm text-gray-600">Instagram</div>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 alpha-text-pink mr-3" />
                <div>
                  <div className="font-semibold">Segunda a Sábado</div>
                  <div className="text-sm text-gray-600">8h às 18h</div>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário de contato */}
          <Card>
            <CardHeader>
              <CardTitle>Solicite seu Orçamento</CardTitle>
              <CardDescription>Preencha os dados abaixo e entraremos em contato</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nome *</label>
                    <Input 
                      value={formData.nome}
                      onChange={(e) => handleChange('nome', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Telefone *</label>
                    <Input 
                      value={formData.telefone}
                      onChange={(e) => handleChange('telefone', e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">E-mail</label>
                  <Input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Endereço</label>
                  <Input 
                    value={formData.endereco}
                    onChange={(e) => handleChange('endereco', e.target.value)}
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Tipo de Serviço</label>
                    <Select onValueChange={(value) => handleChange('servico', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="limpeza-4h">Limpeza 4h (até 60m²)</SelectItem>
                        <SelectItem value="limpeza-6h">Limpeza 6h (até 90m²)</SelectItem>
                        <SelectItem value="limpeza-8h">Limpeza 8h (até 120m²)</SelectItem>
                        <SelectItem value="faxina-pesada">Faxina Pesada</SelectItem>
                        <SelectItem value="pos-obra">Limpeza Pós-Obra</SelectItem>
                        <SelectItem value="manutencao">Manutenção Predial</SelectItem>
                        <SelectItem value="passar-roupas">Passar Roupas</SelectItem>
                        <SelectItem value="empresarial">Limpeza Empresarial</SelectItem>
                        <SelectItem value="condominio">Limpeza de Condomínio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Melhor Horário</label>
                    <Select onValueChange={(value) => handleChange('horario', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o horário" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manha">Manhã (8h às 12h)</SelectItem>
                        <SelectItem value="tarde">Tarde (12h às 18h)</SelectItem>
                        <SelectItem value="qualquer">Qualquer horário</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Observações</label>
                  <Textarea 
                    value={formData.mensagem}
                    onChange={(e) => handleChange('mensagem', e.target.value)}
                    rows={3}
                  />
                </div>
                
                <Button type="submit" className="w-full alpha-bg-pink hover:bg-pink-600">
                  Enviar Solicitação
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// Componente Footer
function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img src={logoImg} alt="Alpha Pérola Logo" className="w-10 h-10 rounded-full" />
              <div>
                <h4 className="font-bold">Alpha Pérola</h4>
                <p className="text-sm text-gray-400">Limpeza & Manutenção</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              3 anos oferecendo serviços de limpeza com qualidade, 
              pronto atendimento e preços acessíveis.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold mb-4">Serviços</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Limpeza Residencial</li>
              <li>Limpeza Empresarial</li>
              <li>Limpeza de Condomínios</li>
              <li>Faxina Pós-Obra</li>
              <li>Manutenção Predial</li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold mb-4">Contato</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>(11) 96613-2842</li>
              <li>(11) 99015-2954</li>
              <li>@alpha_perola</li>
              <li>Segunda a Sábado</li>
              <li>8h às 18h</li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold mb-4">Área de Atuação</h5>
            <p className="text-sm text-gray-400">
              Atendemos toda a região metropolitana de São Paulo, 
              com foco em Alphaville e região.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Alpha Pérola Limpeza Manutenção. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

// Componente WhatsApp Float
function WhatsAppFloat() {
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para serviços de limpeza."
  const whatsappUrl = `https://wa.me/5511966122842?text=${encodeURIComponent(whatsappMessage)}`
  
  return (
      <a 
        href="https://wa.me/5511966122842" 
        target="_blank" 
        rel="noopener noreferrer"
        className="whatsapp-float"
        title="Fale conosco no WhatsApp"
      >
      <MessageCircle />
    </a>
  )
}

// Componente principal App
function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <DiferenciaisSection />
      <ServicosSection />
      <OrcamentoRapido />
      <SobreSection />
      <GaleriaSection />
      <DepoimentosSection />
      <BlogSection />
      <ContatoSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App

