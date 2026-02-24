'use client';

export default function Problem() {
  const problems = [
    {
      icon: 'ri-question-line',
      title: 'People struggle to explain what they need',
      description: 'Complex search interfaces make it hard for users to articulate their requirements clearly'
    },
    {
      icon: 'ri-filter-line',
      title: 'Search and filters are confusing',
      description: 'Traditional filtering systems overwhelm users with too many options and unclear categories'
    },
    {
      icon: 'ri-robot-line',
      title: 'Chatbots give answers but don&apos;t take action',
      description: 'Most chatbots can only respond to queries without actually completing transactions'
    },
    {
      icon: 'ri-logout-box-line',
      title: 'Users abandon platforms due to friction',
      description: 'High drop-off rates occur when the buying or selling process becomes too complicated'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 mb-6">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <span className="text-red-600 text-sm font-medium">The Challenge</span>
          </div>
          
          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            Online Buying & Selling Is<br />Still Too Complicated
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Despite technological advances, e-commerce platforms still create unnecessary friction between users and their goals
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:border-red-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-red-100 text-red-600 mb-6 group-hover:scale-110 transition-transform">
                <i className={`${problem.icon} text-2xl`}></i>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {problem.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-500 text-white flex-shrink-0">
              <i className="ri-alert-line text-xl"></i>
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">The Result?</h4>
              <p className="text-slate-700 text-lg">
                Frustrated users, abandoned carts, and lost revenue. Traditional platforms fail to bridge the gap between human communication and digital commerce.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
