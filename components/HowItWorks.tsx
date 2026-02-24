'use client';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: 'ri-chat-voice-line',
      title: 'Talk or Type Naturally',
      description: 'Start a conversation using your voice or keyboard. No forms, no complicated menus—just speak your mind.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      number: '02',
      icon: 'ri-lightbulb-line',
      title: 'AI Clarifies Your Needs',
      description: 'Our intelligent system asks smart follow-up questions to understand exactly what you&apos;re looking for.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '03',
      icon: 'ri-file-list-3-line',
      title: 'Task Is Automatically Created',
      description: 'Your conversation is transformed into a structured, actionable task with all necessary details.',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      number: '04',
      icon: 'ri-sparkling-line',
      title: 'Smart Matching Happens',
      description: 'Advanced algorithms connect your task with the most relevant products, sellers, or buyers in real-time.',
      color: 'from-violet-500 to-violet-600'
    },
    {
      number: '05',
      icon: 'ri-shopping-bag-line',
      title: 'Buy, Sell or Negotiate',
      description: 'Complete your transaction seamlessly with built-in communication and negotiation tools.',
      color: 'from-fuchsia-500 to-fuchsia-600'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
            <span className="text-blue-700 text-sm font-medium">Simple Process</span>
          </div>
          
          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            How It Works
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From conversation to commerce in five intelligent steps
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-200 via-blue-200 to-fuchsia-200 hidden lg:block"></div>
          
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`flex flex-col lg:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="inline-block p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:shadow-xl transition-all duration-300 max-w-md">
                    <div className="text-6xl font-bold text-slate-200 mb-4">{step.number}</div>
                    
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
                
                <div className="relative z-10 flex-shrink-0">
                  <div className={`w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} text-white shadow-lg`}>
                    <i className={`${step.icon} text-3xl`}></i>
                  </div>
                </div>
                
                <div className="flex-1 hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-20 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer">
            Experience It Yourself
          </button>
        </div>
      </div>
    </section>
  );
}
