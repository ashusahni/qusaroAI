'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=abstract%20futuristic%20AI%20neural%20network%20connections%20with%20glowing%20purple%20and%20blue%20nodes%20on%20dark%20background%20representing%20artificial%20intelligence%20and%20voice%20technology%20modern%20digital%20interface%20with%20soft%20ambient%20lighting%20and%20depth%20minimalist%20tech%20aesthetic%20high%20quality%20professional%20SaaS%20style&width=1920&height=1080&seq=hero001&orientation=landscape')] bg-cover bg-center opacity-20"></div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/30 to-slate-950"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="mb-8 flex justify-center">
          <Image 
            src="https://public.readdy.ai/ai/img_res/89c03588-0b8e-45dd-b56d-38baa9caf200.png" 
            alt="Qusaro Logo" 
            className="h-16 w-auto"
            width={128}
            height={64}
          />
        </div>
        
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
          <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
          <span className="text-purple-300 text-sm font-medium">AI-Powered Conversational Commerce</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Turn Conversations<br />Into Commerce
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Qusaro is a voice-first AI platform that understands human needs and converts them into buy and sell actions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer flex items-center gap-2">
            Request Demo
            <i className="ri-arrow-right-line text-xl group-hover:translate-x-1 transition-transform"></i>
          </button>
          
          <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center gap-2">
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-play-circle-line text-xl"></i>
            </div>
            See How It Works
          </button>
        </div>
        
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">10x</div>
            <div className="text-slate-400 text-sm">Faster Transactions</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">95%</div>
            <div className="text-slate-400 text-sm">User Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">24/7</div>
            <div className="text-slate-400 text-sm">AI Availability</div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
