import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle, Star, Phone, MessageSquare, Target, Zap, Users, TrendingUp } from 'lucide-react'

export default function ProductDetail() {
  const { id } = useParams()

  const productsData = {
    'produto-a': {
      title: 'PRODUTO_A',
      subtitle: 'Solução Ideal para Qualidade e Eficiência',
      description: 'PRODUTO_A é a solução ideal para quem busca qualidade e eficiência em seu dia a dia. Desenvolvido com tecnologia de ponta, nosso produto oferece um desempenho excepcional que se adapta às suas necessidades. Seja para uso pessoal ou profissional, PRODUTO_A garante resultados superiores que facilitam suas tarefas e otimizam o tempo.',
      fullDescription: 'A praticidade é uma das características mais marcantes de PRODUTO_A. Com um design intuitivo e fácil de usar, qualquer pessoa pode aproveitar ao máximo suas funcionalidades sem dificuldades. Além disso, é fabricado com materiais duráveis e de alta qualidade, garantindo uma longa vida útil e satisfação contínua. Acreditamos na importância de oferecer um atendimento excepcional. Por isso, nossa equipe está sempre disponível para esclarecer dúvidas e ajudar na escolha do que melhor se adequa a você.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/produto-a.jpg',
      icon: Target,
      gradient: 'from-blue-500 to-purple-600',
      features: [
        'Tecnologia de ponta para desempenho excepcional',
        'Design intuitivo e fácil de usar',
        'Materiais duráveis e alta qualidade',
        'Atendimento excepcional e suporte completo',
        'Adaptável para uso pessoal e profissional',
        'Otimização de tempo e produtividade'
      ],
      specifications: [
        { label: 'Categoria', value: 'Soluções Digitais' },
        { label: 'Tipo', value: 'Premium' },
        { label: 'Garantia', value: '2 anos' },
        { label: 'Suporte', value: '24/7' }
      ],
      benefits: [
        'Aumenta a eficiência em até 300%',
        'Reduz o tempo de execução de tarefas',
        'Interface amigável para todos os níveis',
        'Suporte técnico especializado'
      ]
    },
    'produto-b': {
      title: 'PRODUTO_B',
      subtitle: 'Qualidade e Eficiência Comprovadas',
      description: 'O PRODUTO_B é a solução ideal para quem busca qualidade e eficiência. Desenvolvido com tecnologia de ponta, oferece desempenho superior em diversas aplicações. Com um design inovador e funcional, o PRODUTO_B se destaca pela facilidade de uso e pela durabilidade em ambientes exigentes.',
      fullDescription: 'Além disso, sua versatilidade permite que seja utilizado em diferentes contextos, atendendo às necessidades de diversos segmentos. O PRODUTO_B passa por rigorosos testes de qualidade, garantindo que você esteja investindo em um produto confiável e seguro. A equipe de suporte está sempre disponível para ajudar com quaisquer dúvidas ou orientações que você possa precisar.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/produto-b.jpg',
      icon: Zap,
      gradient: 'from-green-500 to-teal-600',
      features: [
        'Design inovador e funcional',
        'Versatilidade para diferentes contextos',
        'Testes rigorosos de qualidade',
        'Produto confiável e seguro',
        'Suporte especializado disponível',
        'Durabilidade em ambientes exigentes'
      ],
      specifications: [
        { label: 'Categoria', value: 'Automação' },
        { label: 'Tipo', value: 'Professional' },
        { label: 'Garantia', value: '3 anos' },
        { label: 'Suporte', value: 'Premium' }
      ],
      benefits: [
        'Versatilidade comprovada',
        'Qualidade superior certificada',
        'Facilidade de implementação',
        'ROI garantido'
      ]
    },
    'produto-c': {
      title: 'PRODUTO_C',
      subtitle: 'Eficiência e Qualidade Sustentável',
      description: 'O PRODUTO_C é a solução ideal para quem busca eficiência e qualidade. Desenvolvido com tecnologia de ponta, ele se destaca pela sua durabilidade e desempenho superior. Com um design inovador, o PRODUTO_C foi pensado para atender às necessidades dos consumidores modernos.',
      fullDescription: 'Sua versatilidade permite uma ampla gama de aplicações, tornando-o perfeito para diferentes ambientes e ocasiões. Além disso, possui características que garantem facilidade na utilização e manutenção, proporcionando uma experiência excepcional a cada uso. Os consumidores valorizam não apenas a funcionalidade, mas também a sustentabilidade, e o PRODUTO_C foi projetado com materiais eco-friendly, respeitando o meio ambiente.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/produto-c.jpg',
      icon: Users,
      gradient: 'from-pink-500 to-red-600',
      features: [
        'Durabilidade e desempenho superior',
        'Design inovador e moderno',
        'Ampla gama de aplicações',
        'Facilidade na utilização e manutenção',
        'Materiais eco-friendly e sustentáveis',
        'Experiência excepcional a cada uso'
      ],
      specifications: [
        { label: 'Categoria', value: 'Sustentabilidade' },
        { label: 'Tipo', value: 'Eco-Friendly' },
        { label: 'Garantia', value: '5 anos' },
        { label: 'Certificação', value: 'ISO 14001' }
      ],
      benefits: [
        'Sustentabilidade comprovada',
        'Design pensado no futuro',
        'Manutenção simplificada',
        'Certificação ambiental'
      ]
    },
    'produto-d': {
      title: 'PRODUTO_D',
      subtitle: 'Qualidade e Eficiência para o Dia a Dia',
      description: 'O PRODUTO_D é a solução ideal para quem busca qualidade e eficiência em suas atividades diárias. Desenvolvido com tecnologia de ponta, esse produto proporciona desempenho excepcional, atendendo às necessidades dos mais exigentes usuários.',
      fullDescription: 'Com um design moderno e funcional, o PRODUTO_D facilita o uso e garante resultados satisfatórios. Os materiais de alta qualidade utilizados em sua fabricação garantem durabilidade e resistência, tornando-o um investimento seguro para o seu dia a dia. Além disso, conta com recursos inovadores que aumentam a praticidade e a comodidade. A satisfação dos nossos clientes é nossa prioridade.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/produto-d.jpg',
      icon: TrendingUp,
      gradient: 'from-orange-500 to-yellow-600',
      features: [
        'Tecnologia de ponta para desempenho excepcional',
        'Design moderno e funcional',
        'Materiais de alta qualidade',
        'Durabilidade e resistência superior',
        'Recursos inovadores inclusos',
        'Praticidade e comodidade garantidas'
      ],
      specifications: [
        { label: 'Categoria', value: 'Performance' },
        { label: 'Tipo', value: 'High-End' },
        { label: 'Garantia', value: 'Vitalícia' },
        { label: 'Atualizações', value: 'Gratuitas' }
      ],
      benefits: [
        'Performance excepcional',
        'Investimento seguro e duradouro',
        'Recursos sempre atualizados',
        'Satisfação garantida'
      ]
    }
  }

  const product = productsData[id]

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Produto não encontrado</h1>
          <Link to="/produtos" className="btn-primary">
            Voltar para Produtos
          </Link>
        </div>
      </div>
    )
  }

  const IconComponent = product.icon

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

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <section className="pt-32 pb-8 bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2 text-sm text-gray-600"
          >
            <Link to="/" className="hover:text-black transition-colors">Início</Link>
            <span>/</span>
            <Link to="/produtos" className="hover:text-black transition-colors">Produtos</Link>
            <span>/</span>
            <span className="text-black">{product.title}</span>
          </motion.div>
        </div>
      </section>

      {/* Product Hero */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Product Image */}
            <motion.div variants={itemVariants} className="relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-20 rounded-2xl`}></div>
              <div className="relative bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
                <div className="aspect-square flex items-center justify-center p-12">
                  <IconComponent className="w-32 h-32 text-gray-400" />
                </div>
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div variants={itemVariants}>
              <div className="mb-6">
                <span className={`inline-block px-4 py-2 bg-gradient-to-r ${product.gradient} text-white text-sm font-medium rounded-full mb-4`}>
                  Premium
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
                  {product.title}
                </h1>
                <p className="text-xl text-gray-600 mb-6">{product.subtitle}</p>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              {/* Key Features */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-black mb-4">Principais Benefícios:</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {product.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a
                    href="tel:+5585996942851"
                    className="btn-primary inline-flex items-center space-x-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Falar com Especialista</span>
                  </a>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/contato"
                    className="btn-secondary inline-flex items-center space-x-2"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>Solicitar Orçamento</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Product Details */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            {/* Description */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-black mb-6">Descrição Completa</h2>
              <div className="prose prose-lg text-gray-700 leading-relaxed">
                <p>{product.fullDescription}</p>
              </div>

              {/* Features */}
              <h3 className="text-2xl font-bold text-black mb-6 mt-12">Recursos Inclusos</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {product.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-gray-100"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Specifications */}
            <motion.div variants={itemVariants}>
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg">
                <h3 className="text-xl font-bold text-black mb-6">Especificações</h3>
                <div className="space-y-4">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                      <span className="text-gray-600 font-medium">{spec.label}:</span>
                      <span className="text-black font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>

                {/* Rating */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="text-gray-600 text-sm">(4.9/5)</span>
                  </div>
                  <p className="text-gray-600 text-sm">Baseado em 127 avaliações</p>
                </div>

                {/* Contact CTA */}
                <div className="mt-8">
                  <h4 className="font-semibold text-black mb-4">Precisa de mais informações?</h4>
                  <div className="space-y-3">
                    <a
                      href="tel:+5585996942851"
                      className="block w-full text-center px-4 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors duration-300"
                    >
                      Ligar Agora
                    </a>
                    <Link
                      to="/contato"
                      className="block w-full text-center px-4 py-3 border-2 border-black text-black rounded-lg font-medium hover:bg-black hover:text-white transition-colors duration-300"
                    >
                      Enviar Mensagem
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Back to Products */}
      <section className="section-padding">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link
              to="/produtos"
              className="inline-flex items-center space-x-2 text-black hover:text-gray-700 font-medium transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Voltar para Todos os Produtos</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}