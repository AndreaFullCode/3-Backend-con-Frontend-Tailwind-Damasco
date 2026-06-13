import React from 'react'

const Hero = () => {
  return (
  //<!-- Font Awesome 6 (CDN): https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css -->
<section className="bg-gray-950 min-h-[500px] flex items-center justify-center px-4">
  <div className="max-w-5xl mx-auto text-center space-y-10">
    <div className="space-y-6">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
        Construye el futuro con
        <span className="bg-gradient-to-r from-purple-400 via-purple-600 to-pink-600 bg-clip-text text-transparent">Tailwind CSS</span>
      </h1>
      <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">Crea interfaces modernas y responsivas en minutos.</p>
      
    <div className="flex items-center justify-center gap-4 flex-wrap pt-2">
      <a href="#" className="px-6 py-3 text-sm font-semibold rounded-xl bg-purple-500 hover:bg-purple-600 text-white shadow-lg transition-all hover:-translate-y-0.5">Comenzar ahora</a>
      <a href="#" className="px-6 py-3 text-sm font-semibold rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition-all">Saber más</a>
    </div>
    </div>
    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
      
      <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center space-y-3 hover:-translate-y-1 transition-all">
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto"><i className="fa-solid fa-rocket text-purple-400 text-xl"></i></div>
        <h3 className="text-lg font-semibold text-white">Rendimiento</h3>
        <p className="text-sm text-gray-400">Optimizado para velocidad y experiencia de usuario fluida.</p>
      </div>
      <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center space-y-3 hover:-translate-y-1 transition-all">
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto"><i className="fa-solid fa-bolt text-purple-400 text-xl"></i></div>
        <h3 className="text-lg font-semibold text-white">Escalable</h3>
        <p className="text-sm text-gray-400">Crece con tu proyecto sin comprometer el rendimiento.</p>
      </div>
      <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center space-y-3 hover:-translate-y-1 transition-all">
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto"><i className="fa-solid fa-cubes text-purple-400 text-xl"></i></div>
        <h3 className="text-lg font-semibold text-white">Modular</h3>
        <p className="text-sm text-gray-400">Componentes reutilizables que aceleran tu desarrollo.</p>
      </div>
    </div>
    
    <div className="flex items-center justify-center gap-8 pt-6 border-t border-gray-800">
      <div className="text-center"><div className="text-xl font-bold text-white">10K+</div><div className="text-sm text-gray-500">Usuarios</div></div><div className="text-center"><div className="text-xl font-bold text-white">50+</div><div className="text-sm text-gray-500">Componentes</div></div><div className="text-center"><div className="text-xl font-bold text-white">99%</div><div className="text-sm text-gray-500">Satisfacción</div></div>
    </div>
  </div>
</section>
  )
}

export default Hero