'use client';

import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#product' },
    { name: 'Quality', href: '#quality' },
    { name: 'Global Presence', href: '#global' },
    { name: 'News', href: '#news' },
    { name: 'Contact', href: '#contact' }
  ]

  const products = [
    'Premium Basmati Rice',
    'Steam Rice',
    'Parboiled Rice',
    'Brown Basmati Rice',
    'Organic Basmati Rice',
    'Mango Pickle'
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' }
  ]

  return (
    <footer className="bg-gray-900 text-white ">
      {/* Main Footer Content */}
      <div className="container-custom py-16 pl-[40px] pr-[40px]" >
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-primary-green rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-primary-green rounded-full"></div>
                </div>
              </div>
              <span className="ml-3 text-xl font-bold text-secondary-gold">KAALAR</span>
            </div>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Premium basmati rice cultivated with traditional methods and modern excellence. 
              From our fields to your family table, experience the authentic taste of tradition.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-green transition-colors duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary-gold">Explore</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary-gold">Kaalar Products</h3>
            <ul className="space-y-3">
              {products.map((product, index) => (
                <li key={index} className="text-gray-300 text-sm">
                  {product}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary-gold">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-green mt-1 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>Kaalar Rice Mill</p>
                  <p>Industrial Area, Phase-2</p>
                  <p>New Delhi, India - 110001</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-green flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>+91 11 2345 6789</p>
                  <p>+91 11 2345 6790</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-green flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>info@kaalarrice.com</p>
                  <p>export@kaalarrice.com</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <h4 className="font-semibold text-secondary-gold mb-2 text-sm">Business Hours</h4>
              <div className="text-gray-300 text-xs space-y-1">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 9:00 AM - 1:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Kaalar Rice Pvt Ltd. All rights reserved.
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-primary-green hover:bg-primary-dark text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Back to top"
      >
        ↑
      </button>
    </footer>
  )
}

export default Footer



