import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Calculator, MessageCircle, CheckCircle } from 'lucide-react'

function OrcamentoRapido() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    tipoServico: '',
    metragem: '',
    observacoes: ''
  })

  const [estimativa, setEstimativa] = useState(null)
  const [mostrarEstimativa, setMostrarEstimativa] = useState(false)

  const precos = {
    'limpeza-4h': { preco: 140, metragemMax: 60, horas: 4 },
    'limpeza-6h': { preco: 162, metragemMax: 90, horas: 6 },
    'limpeza-8h': { preco: 184, metragemMax: 120, horas: 8 },
    'faxina-pesada': { preco: 200, metragemMax: 100, horas: 6 },
    'pos-obra': { preco: 250, metragemMax: 80, horas: 8 },
    'empresarial': { preco: 180, metragemMax: 150, horas: 6 },
    'condominio': { preco: 300, metragemMax: 200, horas: 8 }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Calcular estimativa se possível
    if (formData.tipoServico && precos[formData.tipoServico]) {
      const servicoInfo = precos[formData.tipoServico]
      let precoFinal = servicoInfo.preco
      
      // Ajustar preço baseado na metragem se fornecida
      if (formData.metragem && parseInt(formData.metragem) > servicoInfo.metragemMax) {
        const adicional = Math.ceil((parseInt(formData.metragem) - servicoInfo.metragemMax) / 30) * 30
        precoFinal += adicional
      }
      
      setEstimativa({
        preco: precoFinal,
        horas: servicoInfo.horas,
        servico: formData.tipoServico
      })
      setMostrarEstimativa(true)
    }
    
    // Aqui você implementaria o envio do formulário
    console.log('Orçamento rápido enviado:', formData)
    
    // Simular envio
    setTimeout(() => {
      alert('Solicitação enviada com sucesso! Entraremos em contato em breve.')
    }, 1000)
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Recalcular estimativa em tempo real
    if ((field === 'tipoServico' || field === 'metragem') && formData.tipoServico) {
      const servicoAtual = field === 'tipoServico' ? value : formData.tipoServico
      const metragemAtual = field === 'metragem' ? value : formData.metragem
      
      if (servicoAtual && precos[servicoAtual]) {
        const servicoInfo = precos[servicoAtual]
        let precoFinal = servicoInfo.preco
        
        if (metragemAtual && parseInt(metragemAtual) > servicoInfo.metragemMax) {
          const adicional = Math.ceil((parseInt(metragemAtual) - servicoInfo.metragemMax) / 30) * 30
          precoFinal += adicional
        }
        
        setEstimativa({
          preco: precoFinal,
          horas: servicoInfo.horas,
          servico: servicoAtual
        })
        setMostrarEstimativa(true)
      }
    }
  }

  const enviarWhatsApp = () => {
    const servicoNome = {
      'limpeza-4h': 'Limpeza 4h (até 60m²)',
      'limpeza-6h': 'Limpeza 6h (até 90m²)',
      'limpeza-8h': 'Limpeza 8h (até 120m²)',
      'faxina-pesada': 'Faxina Pesada',
      'pos-obra': 'Limpeza Pós-Obra',
      'empresarial': 'Limpeza Empresarial',
      'condominio': 'Limpeza de Condomínio'
    }

    const mensagem = `Olá! Gostaria de solicitar um orçamento:

Nome: ${formData.nome}
Telefone: ${formData.telefone}
Serviço: ${servicoNome[formData.tipoServico] || formData.tipoServico}
${formData.metragem ? `Metragem: ${formData.metragem}m²` : ''}
${estimativa ? `Estimativa: R$ ${estimativa.preco},00` : ''}
${formData.observacoes ? `Observações: ${formData.observacoes}` : ''}

Aguardo contato!`

    const whatsappUrl = `https://wa.me/5511966132842?text=${encodeURIComponent(mensagem)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section className="py-16 alpha-gradient text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Orçamento Rápido</h3>
          <p className="text-xl max-w-2xl mx-auto">
            Preencha os dados abaixo e receba uma estimativa instantânea do seu serviço
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Formulário */}
            <Card className="bg-white text-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center alpha-text-pink">
                  <Calculator className="w-5 h-5 mr-2" />
                  Calculadora de Orçamento
                </CardTitle>
                <CardDescription>
                  Preencha os dados para receber uma estimativa personalizada
                </CardDescription>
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
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Tipo de Serviço *</label>
                      <Select onValueChange={(value) => handleChange('tipoServico', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o serviço" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="limpeza-4h">Limpeza 4h (até 60m²)</SelectItem>
                          <SelectItem value="limpeza-6h">Limpeza 6h (até 90m²)</SelectItem>
                          <SelectItem value="limpeza-8h">Limpeza 8h (até 120m²)</SelectItem>
                          <SelectItem value="faxina-pesada">Faxina Pesada</SelectItem>
                          <SelectItem value="pos-obra">Limpeza Pós-Obra</SelectItem>
                          <SelectItem value="empresarial">Limpeza Empresarial</SelectItem>
                          <SelectItem value="condominio">Limpeza de Condomínio</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Metragem (m²)</label>
                      <Input 
                        type="number"
                        value={formData.metragem}
                        onChange={(e) => handleChange('metragem', e.target.value)}
                        placeholder="Ex: 80"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Observações</label>
                    <Textarea 
                      value={formData.observacoes}
                      onChange={(e) => handleChange('observacoes', e.target.value)}
                      rows={3}
                      placeholder="Descreva detalhes específicos do seu projeto..."
                    />
                  </div>
                  
                  <Button type="submit" className="w-full alpha-bg-pink hover:bg-pink-600">
                    Calcular Orçamento
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Estimativa */}
            <div className="space-y-6">
              {mostrarEstimativa && estimativa && (
                <Card className="bg-white text-gray-800 border-2 border-green-200">
                  <CardHeader>
                    <CardTitle className="flex items-center text-green-600">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Estimativa Calculada
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold alpha-text-pink">
                          R$ {estimativa.preco},00
                        </div>
                        <div className="text-sm text-gray-600">
                          Serviço de {estimativa.horas} horas
                        </div>
                      </div>
                      
                      <div className="border-t pt-4">
                        <h4 className="font-semibold mb-2">O que está incluído:</h4>
                        <ul className="text-sm space-y-1">
                          <li className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            Profissional qualificado
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            Produtos de limpeza inclusos
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            Equipamentos profissionais
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            Garantia de qualidade
                          </li>
                        </ul>
                      </div>
                      
                      <Button 
                        onClick={enviarWhatsApp}
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Confirmar via WhatsApp
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="bg-white text-gray-800">
                <CardHeader>
                  <CardTitle className="alpha-text-pink">Por que escolher a Alpha Pérola?</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                      <div>
                        <div className="font-semibold">3 anos de experiência</div>
                        <div className="text-sm text-gray-600">Empresa consolidada no mercado</div>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                      <div>
                        <div className="font-semibold">Preços transparentes</div>
                        <div className="text-sm text-gray-600">Sem surpresas no final do serviço</div>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                      <div>
                        <div className="font-semibold">Pronto atendimento</div>
                        <div className="text-sm text-gray-600">Resposta rápida e agendamento flexível</div>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                      <div>
                        <div className="font-semibold">Qualidade garantida</div>
                        <div className="text-sm text-gray-600">Profissionais treinados e produtos de qualidade</div>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OrcamentoRapido

