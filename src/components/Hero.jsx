import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Target, TrendingUp, Star } from 'lucide-react'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const floatingIcons = [
    { icon: Zap, delay: 0, x: -20, y: -10 },
    { icon: Target, delay: 1, x: 20, y: -15 },
    { icon: TrendingUp, delay: 2, x: -15, y: 10 },
    { icon: Star, delay: 3, x: 25, y: 12 }
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent"></div>
      </div>

      {/* Floating Background Elements */}
      <div className="absolute inset-0">
        {floatingIcons.map((item, index) => {
          const IconComponent = item.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0.1, 0.3, 0.1],
                scale: [0.8, 1.2, 0.8],
                x: [item.x, item.x + 10, item.x],
                y: [item.y, item.y - 10, item.y]
              }}
              transition={{ 
                duration: 4,
                delay: item.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute text-black"
              style={{
                left: `${20 + index * 20}%`,
                top: `${30 + index * 10}%`,
              }}
            >
              <IconComponent className="w-12 h-12" />
            </motion.div>
          )
        })}
      </div>

      <div className="container-max section-padding relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl mx-auto"
        >
          
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium rounded-full">
              <Zap className="w-4 h-4 mr-2" />
              Agência Digital Inovadora
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          >
            <span className="gradient-text">Transformamos</span>
            <br />
            <span className="text-black">Ideias em</span>
            <br />
            <span className="relative">
              <span className="gradient-text">Resultados</span>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-1 bg-gradient-to-r from-black to-gray-600 rounded-full"
              ></motion.div>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Somos especialistas em marketing digital, publicidade e social media. 
            Criamos estratégias personalizadas que elevam sua marca ao próximo nível.
          </motion.p>

          {/* Stats */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 md:gap-12 mb-12 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-black mb-2">150+</div>
              <div className="text-sm text-gray-600">Projetos Entregues</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-black mb-2">98%</div>
              <div className="text-sm text-gray-600">Satisfação Cliente</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-black mb-2">5+</div>
              <div className="text-sm text-gray-600">Anos Experiência</div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/contato" className="btn-primary inline-flex items-center space-x-2">
                <span>Começar Projeto</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/produtos" className="btn-secondary">
                Ver Nossos Produtos
              </Link>
            </motion.div>
          </motion.div>

          {/* Social Proof */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <p className="text-gray-500 mb-6">Empresas que confiam em nosso trabalho</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              {/* Placeholder company logos */}
              <div className="w-24 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-xs font-medium text-gray-500">Cliente 1</span>
              </div>
              <div className="w-24 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-xs font-medium text-gray-500">Cliente 2</span>
              </div>
              <div className="w-24 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-xs font-medium text-gray-500">Cliente 3</span>
              </div>
              <div className="w-24 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-xs font-medium text-gray-500">Cliente 4</span>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-20 text-white fill-current">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  )
}