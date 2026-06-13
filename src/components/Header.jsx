import React from 'react'
import { Link } from 'react-router-dom'
const Header = () => {
  return (
 <nav className="relative bg-gray-900 border-gray-800  border-b">
  <div className="max-w-7xl mx-auto px-4 sm:px-6">
    <div className="flex items-center justify-between h-16">
      <a href="#" className="flex items-center gap-3 shrink-0">
        <img src="public/img/logo.png" alt="Damasco" className="h-15 w-auto" />
      </a>
      <div className="hidden lg:flex items-center gap-1">
        <Link to={'/inicio'} href="#" className="px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1 text-blue-400">Inicio</Link>
        <a href="#" className="px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1 text-gray-400 hover:text-gray-200">Nosotros</a>
        <a href="#" className="px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1 text-gray-400 hover:text-gray-200">Tienda</a>
        <Link to={'/productos'} href="#" className="px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1 text-gray-400 hover:text-gray-200">Productos</Link>
        <a href="#" className="px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1 text-gray-400 hover:text-gray-200">Contacto</a>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden lg:block">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" placeholder="Buscar..." className="w-48 bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-3 py-1.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
        </div>
        <button onclick="this.closest('nav').querySelector('.mobile-menu').classList.toggle('hidden')" className="lg:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
  </div>
  <div className="lg:hidden border-t border-gray-800 hidden mobile-menu">
    <div className="px-4 py-3 space-y-1">
      <a href="#" className="block px-3 py-2 rounded-lg text-sm font-medium transition-colors text-blue-400">Inicio</a>
      <a href="#" className="block px-3 py-2 rounded-lg text-sm font-medium transition-colors text-gray-400 hover:text-gray-200">Nosotros</a>
      <a href="#" className="block px-3 py-2 rounded-lg text-sm font-medium transition-colors text-gray-400 hover:text-gray-200">Servicios</a>
      <a href="#" className="block px-3 py-2 rounded-lg text-sm font-medium transition-colors text-gray-400 hover:text-gray-200">Blog</a>
      <a href="#" className="block px-3 py-2 rounded-lg text-sm font-medium transition-colors text-gray-400 hover:text-gray-200">Contacto</a>
    </div>
  </div>
</nav>

  )
}

export default Header