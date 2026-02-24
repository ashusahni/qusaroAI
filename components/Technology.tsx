'use client';

export default function Technology() {
  const techStack = [
    {
      icon: 'ri-mic-line',
      title: 'Voice AI',
      subtitle: 'Speech-to-Text & Text-to-Speech',
      description: 'Advanced voice recognition and synthesis for natural conversations',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: 'ri-brain-line',
      title: 'Large Language Models',
      subtitle: 'Natural Language Understanding',
      description: 'State-of-the-art LLMs for context-aware conversation processing',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: 'ri-file-edit-line',
      title: 'Requirement Formulation Engine',
      subtitle: 'Intent Recognition & Task Creation',
      description: 'Proprietary technology that converts conversations into structured tasks',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: 'ri-cloud-line',
      title: 'Secure Cloud Infrastructure',
      subtitle: 'Enterprise-Grade Security',
      description: 'Scalable, reliable, and secure cloud architecture for mission-critical operations',
      color: 'from-violet-500 to-violet-600'
    },
    {
      icon: 'ri-links-line',
      title: 'Smart Matching Algorithms',
      subtitle: 'AI-Powered Recommendations',
      description: 'Intelligent algorithms that connect buyers and sellers with precision',
      color: 'from-fuchsia-500 to-fuchsia-600'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 border border-indigo-200 mb-6">
            <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
            <span className="text-indigo-700 text-sm font-medium">Technology Stack</span>
          </div>
          
          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            Powered by Advanced AI Technology
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A sophisticated technology stack designed for conversational commerce at scale
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {techStack.map((tech, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-white border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br ${tech.color} text-white mb-6 group-hover:scale-110 transition-transform`}>
                <i className={`${tech.icon} text-2xl`}></i>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {tech.title}
              </h3>
              
              <div className="text-sm font-medium text-purple-600 mb-3">
                {tech.subtitle}
              </div>
              
              <p className="text-slate-600 leading-relaxed">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 text-white">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm mb-6">
              <i className="ri-line-chart-line text-2xl"></i>
            </div>
            
            <h3 className="text-2xl font-bold mb-4">Real-Time Processing</h3>
            <p className="text-purple-100 leading-relaxed mb-6">
              Lightning-fast response times with sub-second latency. Our infrastructure processes thousands of conversations simultaneously without compromising performance.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold">{'<'}1s</div>
                <div className="text-sm text-purple-200">Response Time</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                <div className="text-3xl font-bold">99.9%</div>
                <div className="text-sm text-purple-200">Uptime</div>
              </div>
            </div>
          </div>
          
          <div className="p-8 rounded-2xl bg-white border border-slate-200">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-100 mb-6">
              <i className="ri-shield-check-line text-2xl text-slate-700"></i>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Enterprise Security</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Bank-level encryption, compliance with global data protection regulations, and regular security audits ensure your data and transactions are always protected.
            </p>
            
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">SOC 2 Compliant</span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">GDPR Ready</span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">256-bit Encryption</span>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-6">Trusted by innovative marketplace founders and businesses worldwide</p>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer">
            Explore Technical Documentation
          </button>
        </div>
      </div>
    </section>
  );
}
