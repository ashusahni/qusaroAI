'use client';

export default function WhyDifferent() {
  const differentiators = [
    {
      icon: 'ri-voice-recognition-line',
      title: 'Built for voice-first commerce',
      description: 'Designed from the ground up for natural voice interactions, not retrofitted from text-based systems'
    },
    {
      icon: 'ri-chat-check-line',
      title: 'Understands incomplete human input',
      description: 'Our Requirement Formulation Engine (RFE) fills in the gaps and clarifies ambiguous requests'
    },
    {
      icon: 'ri-loop-right-line',
      title: 'Continuous AI learning',
      description: 'The system improves with every interaction, becoming smarter and more accurate over time'
    },
    {
      icon: 'ri-robot-2-line',
      title: 'Not a basic chatbot',
      description: 'Goes beyond simple Q&A to actually execute transactions and complete complex commerce tasks'
    },
    {
      icon: 'ri-store-line',
      title: 'Designed for real-world marketplace use',
      description: 'Built specifically for the complexities of buying, selling, and negotiating in live marketplaces'
    },
    {
      icon: 'ri-server-line',
      title: 'Production-grade AI infrastructure',
      description: 'Enterprise-level reliability, security, and scalability for mission-critical commerce operations'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=abstract%20geometric%20network%20pattern%20with%20glowing%20purple%20and%20blue%20connections%20on%20dark%20background%20representing%20advanced%20AI%20technology%20and%20neural%20networks%20modern%20digital%20grid%20with%20soft%20ambient%20lighting%20minimalist%20tech%20aesthetic%20high%20quality%20professional%20pattern&width=1920&height=1080&seq=different001&orientation=landscape')] bg-cover bg-center opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/30 backdrop-blur-sm mb-6">
            <div className="w-2 h-2 rounded-full bg-purple-400"></div>
            <span className="text-purple-300 text-sm font-medium">Competitive Advantage</span>
          </div>
          
          <h2 className="text-5xl font-bold text-white mb-6">
            Why Qusaro Is Different
          </h2>
          
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Not just another chatbot—a complete conversational commerce platform built on cutting-edge AI technology
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((item, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-purple-400/50 transition-all duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 text-white mb-4 group-hover:scale-110 transition-transform">
                <i className={`${item.icon} text-xl`}></i>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-2">
                {item.title}
              </h3>
              
              <p className="text-slate-300 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-400/30 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 text-white flex-shrink-0">
              <i className="ri-shield-check-line text-3xl"></i>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h4 className="text-2xl font-bold text-white mb-2">Enterprise-Ready from Day One</h4>
              <p className="text-slate-300 text-lg">
                Built with security, scalability, and reliability at its core. Qusaro is ready to power your marketplace from the first conversation.
              </p>
            </div>
            
            <button className="px-6 py-3 bg-white text-purple-900 rounded-full font-semibold hover:shadow-xl transition-all duration-300 whitespace-nowrap cursor-pointer">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
