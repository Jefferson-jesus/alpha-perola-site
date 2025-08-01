import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// Importando as imagens
import residentialCleaningImg from '../assets/residential-cleaning.png'
import commercialCleaningImg from '../assets/commercial-cleaning.jpg'
import condominiumCleaningImg from '../assets/condominium-cleaning.jpg'
import cleaningSuppliesImg from '../assets/cleaning-supplies.png'

function GaleriaSection() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const galeria = [
    {
      id: 1,
      titulo: "Limpeza Residencial",
      descricao: "Ambiente residencial após serviço completo de limpeza",
      imagem: residentialCleaningImg,
      categoria: "Residencial"
    },
    {
      id: 2,
      titulo: "Limpeza Empresarial",
      descricao: "Escritório corporativo com limpeza profissional",
      imagem: commercialCleaningImg,
      categoria: "Empresarial"
    },
    {
      id: 3,
      titulo: "Limpeza de Condomínio",
      descricao: "Área comum de condomínio após manutenção",
      imagem: condominiumCleaningImg,
      categoria: "Condomínio"
    },
    {
      id: 4,
      titulo: "Produtos Profissionais",
      descricao: "Kit completo de produtos de limpeza profissional",
      imagem: cleaningSuppliesImg,
      categoria: "Equipamentos"
    },
    {
      id: 5,
      titulo: "Antes e Depois - Cozinha",
      descricao: "Transformação completa de cozinha residencial",
      imagem: residentialCleaningImg,
      categoria: "Antes/Depois"
    },
    {
      id: 6,
      titulo: "Limpeza Pós-Obra",
      descricao: "Ambiente após limpeza pós-obra especializada",
      imagem: commercialCleaningImg,
      categoria: "Especializada"
    }
  ]

  const categorias = ["Todos", "Residencial", "Empresarial", "Condomínio", "Equipamentos", "Antes/Depois", "Especializada"]
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos")

  const imagensFiltradas = categoriaAtiva === "Todos" 
    ? galeria 
    : galeria.filter(item => item.categoria === categoriaAtiva)

  const abrirModal = (imagem, index) => {
    setSelectedImage(imagem)
    setCurrentIndex(index)
  }

  const fecharModal = () => {
    setSelectedImage(null)
  }

  const proximaImagem = () => {
    const nextIndex = (currentIndex + 1) % imagensFiltradas.length
    setSelectedImage(imagensFiltradas[nextIndex])
    setCurrentIndex(nextIndex)
  }

  const imagemAnterior = () => {
    const prevIndex = currentIndex === 0 ? imagensFiltradas.length - 1 : currentIndex - 1
    setSelectedImage(imagensFiltradas[prevIndex])
    setCurrentIndex(prevIndex)
  }

  return (
    <section id="galeria" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Galeria de Trabalhos</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Veja alguns dos nossos trabalhos realizados e a qualidade dos nossos serviços
          </p>
        </div>

        {/* Filtros de categoria */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categorias.map((categoria) => (
            <Button
              key={categoria}
              variant={categoriaAtiva === categoria ? "default" : "outline"}
              onClick={() => setCategoriaAtiva(categoria)}
              className={categoriaAtiva === categoria 
                ? "alpha-bg-pink hover:bg-pink-600 text-white" 
                : "border-pink-300 text-pink-600 hover:alpha-bg-pink hover:text-white"
              }
            >
              {categoria}
            </Button>
          ))}
        </div>

        {/* Grid de imagens */}
        <div className="grid md:grid-cols-3 gap-6">
          {imagensFiltradas.map((item, index) => (
            <Card 
              key={item.id} 
              className="service-card overflow-hidden cursor-pointer"
              onClick={() => abrirModal(item, index)}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.imagem} 
                  alt={item.titulo}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white text-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <h4 className="font-bold text-lg mb-2">{item.titulo}</h4>
                    <p className="text-sm">{item.descricao}</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <h4 className="font-semibold alpha-text-pink mb-2">{item.titulo}</h4>
                <p className="text-sm text-gray-600">{item.descricao}</p>
                <span className="inline-block mt-2 text-xs alpha-text-salmon font-medium bg-orange-100 px-2 py-1 rounded">
                  {item.categoria}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Modal de visualização */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={fecharModal}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
              >
                <X className="w-8 h-8" />
              </button>
              
              <button
                onClick={imagemAnterior}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <button
                onClick={proximaImagem}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              <img 
                src={selectedImage.imagem} 
                alt={selectedImage.titulo}
                className="max-w-full max-h-full object-contain"
              />
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                <h3 className="text-white text-xl font-bold mb-2">{selectedImage.titulo}</h3>
                <p className="text-gray-300">{selectedImage.descricao}</p>
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Gostou do nosso trabalho? Entre em contato para solicitar um orçamento!
          </p>
          <Button className="alpha-bg-pink hover:bg-pink-600 text-white px-8 py-3">
            Solicitar Orçamento
          </Button>
        </div>
      </div>
    </section>
  )
}

export default GaleriaSection

