import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Target, Megaphone, Users, Zap, ArrowRight, CheckCircle, BarChart3, Search, Smartphone, Globe, Eye, TrendingUp } from 'lucide-react'

export default function ServicesPage() {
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

  const services = [
    {
      id: 'marketing',
      icon: Target,
      title: "Marketing Digital",
      subtitle: "Estratégias completas para dominar o digital",
      description: "Desenvolvemos estratégias de marketing digital personalizadas que geram resultados mensuráveis. Desde SEO até automação de marketing, nossa abordagem data-driven garante o máximo ROI para seu investimento.",
      gradient: "from-blue-500 to-purple-600",
      features: [
        "SEO e SEM para visibilidade máxima",
        "Google Ads otimizado para conversão",
        "Email Marketing automatizado",
        "Analytics e relatórios detalhados",
        "Estratégia de conteúdo personalizada",
        "Otimização de taxa de conversão"
      ],
      benefits: [
        "Aumento de 300% na visibilidade online",
        "ROI comprovado em campanhas",
        "Leads qualificados mensalmente",
        "Posicionamento no Google"
      ],
      subServices: [
        { icon: Search, name: "SEO/SEM", description: "Otimização para mecanismos de busca" },
        { icon: BarChart3, name: "Analytics", description: "Monitoramento e relatórios detalhados" },
        { icon: Globe, name: "Google Ads", description: "Campanhas pagas otimizadas" },
        { icon: TrendingUp, name: "Growth Hacking", description: "Estratégias de crescimento acelerado" }
      ]
    },
    {
      id: 'publicidade',
      icon: Megaphone,
      title: "Publicidade Digital",
      subtitle: "Campanhas que geram impacto e conversão",
      description: "Criamos campanhas publicitárias criativas e estratégicas em todas as plataformas digitais. Nossa expertise em mídia paga garante que sua marca alcance o público certo no momento ideal.",
      gradient: "from-green-500 to-teal-600",
      features: [
        "Facebook e Instagram Ads otimizados",
        "LinkedIn Ads B2B especializado",
        "YouTube Ads para alcance máximo",
        "Retargeting e lookalike audiences",
        "Criativos de alta conversão",
        "Gestão de orçamento inteligente"
      ],
      benefits: [
        "CPM reduzido em até 40%",
        "Taxa de conversão superior",
        "Alcance qualificado garantido",
        "Criativos que convertem"
      ],
      subServices: [
        { icon: Users, name: "Facebook Ads", description: "Campanhas no Meta Business" },
        { icon: Eye, name: "Display", description: "Banners em rede de parceiros" },
        { icon: Smartphone, name: "Mobile Ads", description: "Publicidade mobile otimizada" },
        { icon: Target, name: "Retargeting", description: "Remarketing inteligente" }
      ]
    },
    {
      id: 'social',
      icon: Users,
      title: "Social Media",
      subtitle: "Gestão completa de redes sociais",
      description: "Transformamos suas redes sociais em canais de vendas poderosos. Nossa gestão estratégica de conteúdo cria conexões autênticas com seu público, gerando engajamento e conversões reais.",
      gradient: "from-pink-500 to-red-600",
      features: [
        "Estratégia de conteúdo personalizada",
        "Community management profissional",
        "Influencer marketing estratégico",
        "Stories e Reels virais",
        "Monitoramento de métricas",
        "Crisis management"
      ],
      benefits: [
        "Engajamento aumentado em 250%",
        "Comunidade ativa e engajada",
        "Vendas diretas pelo social",
        "Brand awareness elevado"
      ],
      subServices: [
        { icon: Users, name: "Instagram", description: "Gestão completa do perfil" },
        { icon: Megaphone, name: "TikTok", description: "Conteúdo viral e trending" },
        { icon: Globe, name: "LinkedIn", description: "Networking B2B profissional" },
        { icon: Eye, name: "Stories", description: "Conteúdo efêmero estratégico" }
      ]
    },
    {
      id: 'branding',
      icon: Zap,
      title: "Branding & Identidade",
      subtitle: "Construindo marcas memoráveis",
      description: "Desenvolvemos identidades visuais marcantes e estratégias de posicionamento que conectam emocionalmente com seu público. Do logo à comunicação, criamos marcas que se destacam no mercado.",
      gradient: "from-orange-500 to-yellow-600",
      features: [
        "Desenvolvimento de logo e identidade",
        "Manual da marca completo",
        "Estratégia de posicionamento",
        "Comunicação visual unificada",
        "Naming e taglines memoráveis",
        "Brand guidelines detalhados"
      ],
      benefits: [
        "Marca reconhecível no mercado",
        "Diferenciação da concorrência",
        "Valor de marca elevado",
        "Comunicação consistente"
      ],
      subServices: [
        { icon: Zap, name: "Logo Design", description: "Criação de marca visual" },
        { icon: Target, name: "Posicionamento", description: "Estratégia de marca única" },
        { icon: Globe, name: "Manual da Marca", description: "Guia completo de uso" },
        { icon: Eye, name: "Design System", description: "Sistema visual consistente" }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="section-padding pt-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="container-max">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium rounded-full mb-4">
                <Globe className="w-4 h-4 mr-2" />
                Nossos Serviços
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
                Serviços <span className="gradient-text">Completos</span> de Marketing Digital
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Da estratégia à execução, oferecemos soluções completas para transformar 
                sua presença digital e acelerar o crescimento do seu negócio com resultados mensuráveis.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((service, index) => {
        const IconComponent = service.icon
        const isEven = index % 2 === 0
        
        return (
          <section
            key={service.id}
            id={service.id}
            className={`section-padding ${isEven ? 'bg-white' : 'bg-gray-50'}`}
          >
            <div className="container-max">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className={`grid lg:grid-cols-2 gap-16 items-center ${
                  isEven ? '' : 'lg:grid-flow-col lg:grid-cols-2'
                }`}
              >
                {/* Content */}
                <motion.div 
                  variants={itemVariants} 
                  className={isEven ? 'order-1' : 'order-2 lg:order-1'}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} text-white rounded-xl mb-6 flex items-center justify-center`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6">{service.subtitle}</p>
                  <p className="text-gray-700 mb-8 leading-relaxed">{service.description}</p>

                  {/* Features */}
                  <div className="grid sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Benefits */}
                  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mb-8">
                    <h4 className="font-semibold text-black mb-4">Resultados Garantidos:</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full`}></div>
                          <span className="text-sm text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      to="/contato"
                      className="btn-primary inline-flex items-center space-x-2"
                    >
                      <span>Solicitar Orçamento</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </motion.div>
                </motion.div>

                {/* Sub-services Grid */}
                <motion.div 
                  variants={itemVariants} 
                  className={isEven ? 'order-2' : 'order-1 lg:order-2'}
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.subServices.map((subService, idx) => {
                      const SubIconComponent = subService.icon
                      return (
                        <motion.div
                          key={idx}
                          whileHover={{ y: -5, scale: 1.02 }}
                          className="card-hover bg-white p-6 rounded-xl border border-gray-100"
                        >
                          <div className={`w-12 h-12 bg-gradient-to-br ${service.gradient} text-white rounded-xl flex items-center justify-center`}>
                            <SubIconComponent className="w-6 h-6" />
                          </div>
                          <h4 className="font-semibold text-black mt-4 mb-2">{subService.name}</h4>
                          <p className="text-sm text-gray-600">{subService.description}</p>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>
        )
      })}
    </div>
  )
}