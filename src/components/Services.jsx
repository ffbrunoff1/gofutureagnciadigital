import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Target, Megaphone, Users, Zap, ArrowRight, CheckCircle, TrendingUp, Eye, BarChart3, Globe } from 'lucide-react'

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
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

  const services = [
    {
      icon: Target,
      title: "Marketing Digital",
      description: "Estratégias completas para posicionar sua marca no ambiente digital, incluindo SEO, Google Ads e automação de marketing.",
      features: ["SEO/SEM", "Google Ads", "Email Marketing", "Analytics"],
      gradient: "from-blue-500 to-purple-600",
      delay: 0
    },
    {
      icon: Megaphone,
      title: "Publicidade",
      description: "Campanhas publicitárias criativas que geram impacto e conversão em todas as plataformas digitais.",
      features: ["Facebook Ads", "Instagram Ads", "LinkedIn Ads", "YouTube Ads"],
      gradient: "from-green-500 to-teal-600",
      delay: 0.1
    },
    {
      icon: Users,
      title: "Social Media",
      description: "Gestão completa de redes sociais com conteúdo estratégico que engaja e converte seguidores em clientes.",
      features: ["Gestão de Conteúdo", "Community Management", "Influencer Marketing", "Stories & Reels"],
      gradient: "from-pink-500 to-red-600",
      delay: 0.2
    },
    {
      icon: Zap,
      title: "Branding",
      description: "Desenvolvimento de identidade visual e posicionamento de marca que conecta emocionalmente com seu público.",
      features: ["Logo & Identidade", "Manual da Marca", "Estratégia de Posicionamento", "Comunicação Visual"],
      gradient: "from-orange-500 to-yellow-600",
      delay: 0.3
    }
  ]

  const processSteps = [
    {
      icon: Eye,
      title: "Análise",
      description: "Estudamos seu negócio e concorrência para identificar oportunidades únicas."
    },
    {
      icon: Target,
      title: "Estratégia",
      description: "Desenvolvemos um plano personalizado alinhado aos seus objetivos."
    },
    {
      icon: TrendingUp,
      title: "Execução",
      description: "Implementamos as ações com foco em performance e resultados."
    },
    {
      icon: BarChart3,
      title: "Otimização",
      description: "Monitoramos e ajustamos continuamente para maximizar o ROI."
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-max">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium rounded-full mb-4">
              <Globe className="w-4 h-4 mr-2" />
              Nossos Serviços
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Soluções <span className="gradient-text">Completas</span> para seu Crescimento Digital
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos um ecossistema completo de serviços digitais, desde estratégia até execução, 
              para acelerar o crescimento do seu negócio.
            </p>
          </motion.div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 gap-8 mb-20"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="card-hover bg-white p-8 rounded-2xl border border-gray-100 relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-10 rounded-full -mr-16 -mt-16`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} text-white rounded-xl mb-6 flex items-center justify-center`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-black mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link 
                      to="/contato"
                      className="inline-flex items-center text-black font-medium hover:text-gray-700 transition-colors"
                    >
                      Saiba Mais
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Process Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-lg"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Nosso <span className="gradient-text">Processo</span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Uma metodologia testada e aprovada que garante resultados consistentes 
              e mensuráveis para cada projeto.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center relative"
                >
                  {/* Connection Line */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent -z-10"></div>
                  )}
                  
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-black to-gray-700 text-white rounded-full mx-auto mb-4 flex items-center justify-center relative z-10"
                  >
                    <IconComponent className="w-8 h-8" />
                  </motion.div>
                  
                  <h4 className="text-xl font-semibold text-black mb-2">{step.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mt-16"
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-bold text-black mb-6">
              Pronto para Acelerar seu <span className="gradient-text">Crescimento</span>?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco hoje mesmo e descubra como podemos transformar 
              sua presença digital e gerar resultados excepcionais.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/contato" className="btn-primary inline-flex items-center space-x-2">
                  <span>Solicitar Orçamento Gratuito</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/produtos" className="btn-secondary">
                  Ver Nossos Produtos
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}