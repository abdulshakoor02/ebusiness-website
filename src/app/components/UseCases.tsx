'use client';

const useCases = [
  {
    title: 'For Marketing Teams',
    painPoint: 'Struggling to track campaign ROI and nurture leads?',
    solution: 'Automate email sequences, segment audiences, and track every touchpoint',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
      </svg>
    ),
    features: [
      'Marketing automation workflows',
      'Lead scoring and segmentation',
      'Campaign analytics',
      'Email template library',
    ],
    cta: 'See Marketing Features',
  },
  {
    title: 'For Sales Teams',
    painPoint: 'Losing deals because of missed follow-ups?',
    solution: 'Never drop the ball with automated reminders and pipeline visibility',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    features: [
      'Visual sales pipeline',
      'Automated follow-ups',
      'Mobile app for on-the-go',
      'Revenue forecasting',
    ],
    cta: 'See Sales Features',
  },
  {
    title: 'For Customer Support',
    painPoint: 'Support tickets falling through the cracks?',
    solution: 'Unified inbox, smart ticketing, and knowledge base in one place',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    features: [
      'Unified team inbox',
      'Ticket prioritization',
      'Knowledge base builder',
      'Customer satisfaction tracking',
    ],
    cta: 'See Support Features',
  },
];

export default function UseCases() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/5 via-transparent to-cyan-900/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 mb-4">
            Use Cases
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Built for <span className="gradient-text">Every Team</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Whether you are a startup or enterprise, ebusiness+ adapts to your workflow
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 card-hover gradient-border flex flex-col"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                {useCase.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">
                {useCase.title}
              </h3>
              
              <p className="text-cyan-400/80 italic mb-3 text-sm">
                &ldquo;{useCase.painPoint}&rdquo;
              </p>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                {useCase.solution}
              </p>

              <ul className="space-y-3 mb-8 flex-grow">
                {useCase.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#features"
                className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-medium transition-colors group/link"
              >
                {useCase.cta}
                <svg 
                  className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>

              <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '10,000+', label: 'Active Users' },
            { value: '1M+', label: 'Contacts Managed' },
            { value: '99.9%', label: 'Uptime' },
            { value: '24/7', label: 'Support' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
