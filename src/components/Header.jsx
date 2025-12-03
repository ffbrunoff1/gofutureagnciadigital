import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, ChevronDown, Zap, Target, Megaphone, Users } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showServicesDropdown, setShowServicesDropdown] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    { name: 'Marketing Digital', icon: Target, path: '/servicos#marketing' },
    { name: 'Publicidade', icon: Megaphone, path: '/servicos#publicidade' },
    { name: 'Social Media', icon: Users, path: '/servicos#social' },
    { name: 'Branding', icon: Zap, path: '/servicos#branding' }
  ]

  const navItems = [
    { name: 'Início', path: '/' },
    { name: 'Sobre', path: '/#sobre' },
    { name: 'Serviços', path: '/servicos', hasDropdown: true },
    { name: 'Produtos', path: '/produtos' },
    { name: 'Contato', path: '/contato' }
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container-max">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/imagens.website.creation/25e88d80-e560-4e8f-acab-cccc49c02dde/logo_1764781321755_0.png"
                alt="GoFuture"
                className="h-12 w-auto"
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setShowServicesDropdown(true)}
                    onMouseLeave={() => setShowServicesDropdown(false)}
                  >
                    <Link
                      to={item.path}
                      className={`flex items-center space-x-1 font-medium transition-colors ${
                        location.pathname === item.path || location.pathname.startsWith('/servicos')
                          ? 'text-black'
                          : isScrolled
                          ? 'text-gray-700 hover:text-black'
                          : 'text-gray-800 hover:text-black'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </Link>
                    
                    {/* Dropdown Menu */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: showServicesDropdown ? 1 : 0,
                        y: showServicesDropdown ? 0 : 10
                      }}
                      className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 ${
                        showServicesDropdown ? 'block' : 'hidden'
                      }`}
                    >
                      {services.map((service) => {
                        const IconComponent = service.icon
                        return (
                          <Link
                            key={service.name}
                            to={service.path}
                            className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                          >
                            <IconComponent className="w-5 h-5" />
                            <span>{service.name}</span>
                          </Link>
                        )
                      })}
                    </motion.div>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-black'
                        : isScrolled
                        ? 'text-gray-700 hover:text-black'
                        : 'text-gray-800 hover:text-black'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            
            {/* CTA Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contato"
                className="btn-primary"
              >
                Solicitar Orçamento
              </Link>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${
                isScrolled ? 'text-gray-700' : 'text-gray-800'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0 }}
          className="md:hidden overflow-hidden"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-lg border border-gray-100">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block px-3 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Mobile Services Submenu */}
            <div className="pl-6 space-y-1 border-l-2 border-gray-100">
              {services.map((service) => {
                const IconComponent = service.icon
                return (
                  <Link
                    key={service.name}
                    to={service.path}
                    className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-black hover:bg-gray-50 rounded-md transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{service.name}</span>
                  </Link>
                )
              })}
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <Link
                to="/contato"
                className="block w-full text-center btn-primary"
                onClick={() => setIsOpen(false)}
              >
                Solicitar Orçamento
              </Link>
            </div>
          </div>
        </motion.div>
      </nav>
    </motion.header>
  )
}