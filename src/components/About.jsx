import React from 'react'
import { motion } from 'framer-motion'
import { Target, Users, Award, TrendingUp, Zap, Lightbulb, Rocket, Shield } from 'lucide-react'

export default function About() {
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

  const values = [
    {
      icon: Target,
      title: "Estratégia Focada",
      description: "Cada projeto é desenvolvido com objetivos claros e mensuráveis, garantindo resultados efetivos."
    },
    {
      icon: Users,
      title: "Relacionamento",
      description: "Construímos parcerias duradouras, entendendo profundamente o negócio de cada cliente."
    },
    {
      icon: Zap,
      title: "Inovação Constante",
      description: "Sempre na vanguarda das tendências digitais, aplicamos as mais recentes tecnologias."
    },
    {
      icon: Award,
      title: "Excelência",
      description: "Comprometidos com a qualidade superior em cada detalhe dos nossos projetos."
    }
  ]

  const stats = [
    {
      icon: TrendingUp,
      number: "300%",
      label: "Crescimento Médio ROI"
    },
    {
      icon: Users,
      number: "150+",
      label: "Clientes Atendidos"
    },
    {
      icon: Rocket,
      number: "500+",
      label: "Campanhas Lançadas"
    },
    {
      icon: Shield,
      number: "99%",
      label: "Taxa de Retenção"
    }
  ]

  return (
    <section id="sobre" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Content */}
          <div>
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium rounded-full mb-4">
                <Lightbulb className="w-4 h-4 mr-2" />
                Nossa História
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                Criando o <span className="gradient-text">Futuro Digital</span> do seu Negócio
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                A GoFuture nasceu da paixão por transformar ideias em resultados concretos. 
                Com uma equipe especializada em marketing digital, publicidade e social media, 
                desenvolvemos estratégias personalizadas que conectam marcas aos seus públicos de forma autêntica.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-black mb-2">Missão</h3>
                  <p className="text-gray-600">
                    Potencializar negócios através de estratégias digitais inovadoras, 
                    criando conexões genuínas entre marcas e consumidores.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center">
                  <Rocket className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-black mb-2">Visão</h3>
                  <p className="text-gray-600">
                    Ser referência em inovação digital, liderando a transformação 
                    do mercado com soluções criativas e tecnologicamente avançadas.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="text-center p-4 rounded-lg border border-gray-100 hover:shadow-lg transition-all duration-300"
                  >
                    <IconComponent className="w-8 h-8 text-black mx-auto mb-2" />
                    <div className="text-2xl font-bold text-black">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          {/* Values Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="card-hover bg-gray-50 p-6 rounded-xl text-center"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-black to-gray-700 text-white rounded-xl mx-auto mb-4 flex items-center justify-center"
                  >
                    <IconComponent className="w-8 h-8" />
                  </motion.div>
                  <h3 className="font-semibold text-lg text-black mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-20 text-center"
        >
          <motion.div variants={itemVariants} className="mb-12">
            <h3 className="text-3xl font-bold text-black mb-4">Nossa Equipe</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Profissionais apaixonados por marketing digital, unidos pela missão de 
              transformar desafios em oportunidades de crescimento.
            </p>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            {[1, 2, 3].map((member) => (
              <motion.div
                key={member}
                whileHover={{ scale: 1.05 }}
                className="card-hover bg-white p-6 rounded-xl border border-gray-100"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full mx-auto mb-4"></div>
                <h4 className="font-semibold text-lg text-black mb-2">Especialista {member}</h4>
                <p className="text-gray-600 text-sm mb-3">
                  {member === 1 ? 'Marketing Digital' : member === 2 ? 'Design & Criação' : 'Estratégia & Planejamento'}
                </p>
                <p className="text-gray-500 text-xs">
                  {member === 1 
                    ? '5+ anos criando campanhas que convertem' 
                    : member === 2 
                    ? 'Designer especializado em identidade visual' 
                    : 'Estrategista focado em resultados mensuráveis'
                  }
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}