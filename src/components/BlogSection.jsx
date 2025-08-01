import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Calendar, User, ArrowRight } from 'lucide-react'

function BlogSection() {
  const artigos = [
    {
      id: 1,
      titulo: "5 Dicas Essenciais para Manter sua Casa Sempre Limpa",
      resumo: "Descubra técnicas simples e eficazes para manter sua casa organizada e limpa no dia a dia, sem muito esforço.",
      autor: "Equipe Alpha Pérola",
      data: "15 de Janeiro, 2024",
      categoria: "Limpeza Residencial",
      conteudo: `
        Manter a casa limpa pode parecer uma tarefa desafiadora, mas com as técnicas certas, você pode transformar essa atividade em algo mais simples e eficiente. Aqui estão nossas 5 dicas principais:

        ## 1. Estabeleça uma Rotina Diária
        Dedique apenas 15-20 minutos por dia para pequenas tarefas de limpeza. Isso evita o acúmulo de sujeira e torna a limpeza mais gerenciável.

        ## 2. Use a Regra dos 5 Minutos
        Sempre que entrar em um cômodo, dedique 5 minutos para organizá-lo. Guarde objetos fora do lugar, passe um pano nas superfícies e arrume as almofadas.

        ## 3. Tenha os Produtos Certos
        Invista em produtos de qualidade e mantenha um kit básico de limpeza em cada andar da casa. Isso economiza tempo e facilita a manutenção.

        ## 4. Organize Antes de Limpar
        Sempre organize os objetos antes de começar a limpeza propriamente dita. Uma casa organizada é muito mais fácil de limpar.

        ## 5. Envolva Toda a Família
        Distribua tarefas entre os membros da família. Quando todos colaboram, a casa se mantém limpa com muito menos esforço individual.

        Lembre-se: a consistência é mais importante que a perfeição. Pequenas ações diárias fazem uma grande diferença no longo prazo.
      `
    },
    {
      id: 2,
      titulo: "Limpeza Pós-Obra: O que Você Precisa Saber",
      resumo: "Guia completo sobre limpeza pós-obra, incluindo materiais necessários, técnicas especiais e quando contratar profissionais.",
      autor: "Equipe Alpha Pérola",
      data: "8 de Janeiro, 2024",
      categoria: "Limpeza Especializada",
      conteudo: `
        A limpeza pós-obra é uma das mais desafiadoras, mas com o conhecimento adequado, você pode obter resultados profissionais.

        ## Por que a Limpeza Pós-Obra é Diferente?
        Após uma obra, há resíduos específicos como cimento, tinta, cola, poeira fina e detritos que requerem técnicas e produtos especializados.

        ## Materiais Necessários
        - Aspirador de pó industrial
        - Produtos desengraxantes
        - Espátulas para remoção de respingos
        - Panos de microfibra
        - Produtos específicos para cada tipo de superfície

        ## Passo a Passo da Limpeza
        1. **Remoção de detritos grossos**: Retire todos os restos de material de construção
        2. **Aspiração completa**: Use aspirador industrial em todas as superfícies
        3. **Limpeza úmida**: Comece sempre de cima para baixo
        4. **Tratamento de manchas**: Use produtos específicos para cada tipo de mancha
        5. **Limpeza final**: Passe pano seco para finalizar

        ## Quando Contratar Profissionais
        Recomendamos contratar profissionais quando:
        - A obra foi de grande porte
        - Há materiais perigosos envolvidos
        - Você não tem tempo ou equipamentos adequados
        - Há garantias envolvidas que podem ser afetadas

        A Alpha Pérola tem experiência em limpeza pós-obra e pode garantir que seu ambiente fique perfeito e seguro.
      `
    },
    {
      id: 3,
      titulo: "Produtos de Limpeza Ecológicos: Vale a Pena?",
      resumo: "Análise completa sobre produtos de limpeza ecológicos, seus benefícios, eficácia e impacto no meio ambiente.",
      autor: "Equipe Alpha Pérola",
      data: "2 de Janeiro, 2024",
      categoria: "Sustentabilidade",
      conteudo: `
        Os produtos de limpeza ecológicos têm ganhado cada vez mais espaço no mercado. Mas será que realmente valem a pena?

        ## O que são Produtos Ecológicos?
        São produtos formulados com ingredientes biodegradáveis, sem componentes tóxicos e com embalagens sustentáveis.

        ## Principais Benefícios
        - **Saúde**: Menos químicos agressivos no ambiente doméstico
        - **Meio ambiente**: Menor impacto na natureza
        - **Segurança**: Mais seguros para crianças e pets
        - **Qualidade do ar**: Não liberam vapores tóxicos

        ## Eficácia na Limpeza
        Contrariamente ao que muitos pensam, os produtos ecológicos modernos são muito eficazes:
        - Removem sujeira e gordura eficientemente
        - Eliminam bactérias e germes
        - Deixam superfícies brilhantes
        - Têm fragrâncias naturais agradáveis

        ## Custo-Benefício
        Embora possam ter preço inicial maior, os produtos ecológicos oferecem:
        - Concentração maior (rendem mais)
        - Menos gastos com saúde
        - Contribuição para um futuro sustentável

        ## Nossa Recomendação
        Na Alpha Pérola, utilizamos uma combinação de produtos tradicionais e ecológicos, sempre priorizando a eficácia e a segurança dos nossos clientes.

        Quer saber mais sobre nossos métodos de limpeza sustentável? Entre em contato conosco!
      `
    }
  ]

  return (
    <section id="blog" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Blog - Dicas de Limpeza</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Confira nossas dicas e guias para manter seus ambientes sempre limpos e organizados
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {artigos.map((artigo) => (
            <Card key={artigo.id} className="service-card overflow-hidden">
              <CardHeader>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="w-4 h-4 mr-1" />
                  {artigo.data}
                  <span className="mx-2">•</span>
                  <User className="w-4 h-4 mr-1" />
                  {artigo.autor}
                </div>
                <CardTitle className="alpha-text-pink text-lg leading-tight">
                  {artigo.titulo}
                </CardTitle>
                <CardDescription className="text-sm">
                  {artigo.resumo}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-xs alpha-text-salmon font-medium bg-orange-100 px-2 py-1 rounded">
                    {artigo.categoria}
                  </span>
                  <Button variant="ghost" size="sm" className="alpha-text-pink hover:alpha-bg-pink hover:text-white">
                    Ler mais
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="alpha-bg-pink hover:bg-pink-600 text-white px-8 py-3">
            Ver Todos os Artigos
          </Button>
        </div>
      </div>
    </section>
  )
}

export default BlogSection

