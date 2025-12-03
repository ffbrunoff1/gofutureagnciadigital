import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star, CheckCircle, Zap, Target, Users, TrendingUp } from 'lucide-react'

export default function Products() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const products = [
    {
      id: 'produto-a',
      title: 'PRODUTO_A',
      description: 'PRODUTO_A é a solução ideal para quem busca qualidade e eficiência em seu dia a dia. Desenvolvido com tecnologia de ponta, nosso produto oferece um desempenho excepcional.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/logo-exemplo-a.png',
      icon: Target,
      features: ['Tecnologia de Ponta', 'Design Intuitivo', 'Alta Qualidade', 'Suporte Completo'],
      gradient: 'from-blue-500 to-purple-600',
      price: 'Consulte',
      category: 'Soluções Digitais'
    },
    {
      id: 'produto-b',
      title: 'PRODUTO_B',
      description: 'O PRODUTO_B é a solução ideal para quem busca qualidade e eficiência. Desenvolvido com tecnologia de ponta, oferece desempenho superior em diversas aplicações.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/logo-exemplo-b.png',
      icon: Zap,
      features: ['Versatilidade', 'Tecnologia Avançada', 'Suporte Premium', 'Garantia Estendida'],
      gradient: 'from-green-500 to-teal-600',
      price: 'Consulte',
      category: 'Automação'
    },
    {
      id: 'produto-c',
      title: 'PRODUTO_C',
      description: 'O PRODUTO_C é a solução ideal para quem busca eficiência e qualidade. Com design inovador e materiais eco-friendly, proporciona uma experiência excepcional.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/logo-exemplo-c.png',
      icon: Users,
      features: ['Design Inovador', 'Sustentável', 'Facilidade de Uso', 'Atendimento de Excelência'],
      gradient: 'from-pink-500 to-red-600',
      price: 'Consulte',
      category: 'Sustentabilidade'
    },
    {
      id: 'produto-d',
      title: 'PRODUTO_D',
      description: 'O PRODUTO_D é a solução ideal para quem busca qualidade e eficiência em suas atividades diárias. Materiais de alta qualidade garantem durabilidade excepcional.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/logo-exemplo-d.png',
      icon: TrendingUp,
      features: ['Design Moderno', 'Alta Durabilidade', 'Recursos Inovadores', 'Suporte Total'],
      gradient: 'from-orange-500 to-yellow-600',
      price: 'Consulte',
      category: 'Performance'
    }
  ]

  const categories = ['Todos', 'Soluções Digitais', 'Automação', 'Sustentabilidade', 'Performance']
  const [selectedCategory, setSelectedCategory] = React.useState('Todos')

  const filteredProducts = selectedCategory === 'Todos' 
    ? products 
    : products.filter(product => product.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="section-padding pt-32">
        <div className="container-max">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium rounded-full mb-4">
                <Star className="w-4 h-4 mr-2" />
                Nossos Produtos
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
                Soluções <span className="gradient-text">Inovadoras</span> para seu Sucesso
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Descubra nossa linha completa de produtos desenvolvidos com tecnologia de ponta, 
                projetados para elevar seu negócio ao próximo nível com qualidade e eficiência excepcionais.
              </p>
            </motion.div>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-black text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
          >
            {filteredProducts.map((product, index) => {
              const IconComponent = product.icon
              return (
                <motion.div
                  key={product.id}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="card-hover bg-white rounded-2xl border border-gray-100 overflow-hidden"
                >
                  {/* Product Image */}
                  <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-10`}></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white text-gray-700 text-xs font-medium rounded-full">
                        {product.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <IconComponent className="w-24 h-24 text-gray-400" />
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-black mb-2">{product.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{product.description}</p>
                      </div>
                      <div className={`w-12 h-12 bg-gradient-to-br ${product.gradient} text-white rounded-lg flex items-center justify-center flex-shrink-0 ml-4`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-2 mb-6">
                      {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-black">{product.price}</span>
                        <span className="text-gray-500 text-sm ml-2">+ impostos</span>
                      </div>
                      
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Link
                          to={`/produto/${product.id}`}
                          className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors duration-300"
                        >
                          Ver Detalhes
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black">
        <div className="container-max">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center text-white"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Não encontrou o que procurava?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Nossa equipe está pronta para desenvolver soluções personalizadas 
                que atendam exatamente às suas necessidades específicas.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/contato"
                    className="inline-flex items-center px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
                  >
                    <span>Solicitar Solução Personalizada</span>
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a
                    href="tel:+5585996942851"
                    className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-black transition-colors duration-300"
                  >
                    <span>Falar com Especialista</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}