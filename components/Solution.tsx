'use client';

import Image from 'next/image';

export default function Solution() {
  const features = [
    {
      icon: 'ri-mic-line',
      title: 'Listens to voice or text',
      description: 'Natural conversation through voice commands or text input'
    },
    {
      icon: 'ri-brain-line',
      title: 'Understands real human intent',
      description: 'Advanced AI comprehends context and meaning behind words'
    },
    {
      icon: 'ri-question-answer-line',
      title: 'Asks intelligent follow-up questions',
      description: 'Clarifies requirements through smart, contextual questions'
    },
    {
      icon: 'ri-task-line',
      title: 'Converts conversations into tasks',
      description: 'Automatically structures unorganized input into actionable items'
    },
    {
      icon: 'ri-links-line',
      title: 'Matches tasks with products or buyers',
      description: 'Smart algorithms connect needs with relevant marketplace offerings'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-blue-50 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-200 rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-200 rounded-full filter blur-3xl opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200 mb-6">
            <div className="w-2 h-2 rounded-full bg-purple-600"></div>
            <span className="text-purple-700 text-sm font-medium">The Solution</span>
          </div>
          
          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            Meet Qusaro&apos;s<br />Conversational AI Engine
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A revolutionary platform that transforms natural conversations into seamless commerce experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-purple-300 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 text-white mb-4 group-hover:scale-110 transition-transform">
                <i className={`${feature.icon} text-xl`}></i>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {feature.title}
              </h3>
              
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <Image 
            src="https://readdy.ai/api/search-image?query=modern%20AI%20conversational%20interface%20showing%20voice%20waveforms%20and%20chat%20bubbles%20on%20sleek%20mobile%20app%20screen%20with%20purple%20and%20blue%20gradient%20accents%20clean%20UI%20design%20showing%20natural%20language%20processing%20in%20action%20professional%20product%20screenshot%20with%20soft%20lighting%20and%20depth%20high%20quality%20SaaS%20style%20interface&width=1400&height=800&seq=solution001&orientation=landscape"
            alt="Qusaro AI Engine"
            className="w-full h-auto object-cover"
            width={1400}
            height={800}
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent flex items-end">
            <div className="p-8 text-white">
              <h4 className="text-2xl font-bold mb-2">Powered by Advanced AI</h4>
              <p className="text-slate-200">Real-time conversation processing with instant task generation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
