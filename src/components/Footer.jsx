import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, ArrowUp, Heart, Target, Users, Zap } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerSections = [
    {
      title: "Serviços",
      links: [
        { name: "Marketing Digital", href: "/servicos#marketing" },
        { name: "Publicidade", href: "/servicos#publicidade" },
        { name: "Social Media", href: "/servicos#social" },
        { name: "Branding", href: "/servicos#branding" }
      ]
    },
    {
      title: "Produtos",
      links: [
        { name: "Produto A", href: "/produto/produto-a" },
        { name: "Produto B", href: "/produto/produto-b" },
        { name: "Produto C", href: "/produto/produto-c" },
        { name: "Produto D", href: "/produto/produto-d" }
      ]
    },
    {
      title: "Empresa",
      links: [
        { name: "Sobre Nós", href: "/#sobre" },
        { name: "Nossa Equipe", href: "/#sobre" },
        { name: "Missão & Visão", href: "/#sobre" },
        { name: "Contato", href: "/contato" }
      ]
    }
  ]

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/gofuturedigital",
      color: "from-pink-500 to-purple-600"
    }
  ]

  const contactInfo = [
    {
      icon: Phone,
      text: "(85) 99694-2851",
      href: "tel:+5585996942851"
    },
    {
      icon: Mail,
      text: "contato@gofuture.digital",
      href: "mailto:contato@gofuture.digital"
    },
    {
      icon: MapPin,
      text: "Rua Professora Heloísa Ferreira Lima, 2197, Casa 2",
      href: "#"
    }
  ]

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <footer className="bg-gradient-to-br from-black to-gray-900 text-white relative overflow-hidden pb-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10">
          <Target className="w-32 h-32 text-white animate-pulse-slow" />
        </div>
        <div className="absolute top-32 right-20">
          <Users className="w-24 h-24 text-white animate-float" />
        </div>
        <div className="absolute bottom-20 left-32">
          <Zap className="w-28 h-28 text-white animate-pulse-slow" />
        </div>
      </div>

      <div className="container-max section-padding relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Main Footer Content */}
          <div className="grid lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <div className="mb-6">
                <img
                  src="https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/imagens.website.creation/25e88d80-e560-4e8f-acab-cccc49c02dde/logo_1764781321755_0.png"
                  alt="GoFuture"
                  className="h-12 w-auto brightness-0 invert"
                />
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Transformamos ideias em resultados através de estratégias digitais inovadoras, 
                conectando marcas aos seus públicos de forma autêntica e eficaz.
              </p>
              
              {/* Social Media */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-10 h-10 bg-gradient-to-br ${social.color} rounded-lg flex items-center justify-center transition-all duration-300`}
                  >
                    <span className="text-sm font-bold">
                      {social.name === 'Instagram' ? 'IG' : social.name.charAt(0)}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {footerSections.map((section, index) => (
              <motion.div key={index} variants={itemVariants}>
                <h3 className="text-lg font-semibold mb-6">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link.href}
                        className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
            
            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-6">Contato</h3>
              <div className="space-y-4">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon
                  return (
                    <motion.a
                      key={index}
                      href={contact.href}
                      whileHover={{ x: 5 }}
                      className="flex items-start space-x-3 text-gray-300 hover:text-white transition-colors duration-300 group"
                    >
                      <IconComponent className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-sm leading-relaxed">{contact.text}</span>
                    </motion.a>
                  )
                })}
              </div>
              
              {/* CTA */}
              <motion.div whileHover={{ scale: 1.05 }} className="mt-6">
                <Link
                  to="/contato"
                  className="inline-block bg-white text-black px-6 py-3 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors duration-300"
                >
                  Fale Conosco
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div 
            variants={itemVariants}
            className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
          >
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-gray-400">
              <p>© 2024 GoFuture Agência Digital. Todos os direitos reservados.</p>
              <p>
                Criado com <em><a href="https://papum.ai" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Papum</a></em>
              </p>
            </div>
            
            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors duration-300"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}