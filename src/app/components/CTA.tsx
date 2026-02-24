'use client';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-900/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
      <div className="absolute bottom-20 right-10 w-3 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-pink-500 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to transform your{' '}
          <span className="gradient-text">business</span>?
        </h2>
        
        <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
          Join 10,000+ companies already using ebusiness+ to streamline their customer relationships and accelerate growth.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#pricing"
            className="px-10 py-4 text-lg font-medium text-white bg-primary hover:bg-primary-hover rounded-full transition-all hover:shadow-lg hover:shadow-primary/25"
          >
            Get Started Free
          </a>
          <a
            href="#"
            className="px-10 py-4 text-lg font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all"
          >
            Talk to Sales
          </a>
        </div>

        {/* Social proof */}
        <div className="mt-12 flex items-center justify-center gap-8">
          {['TechCrunch', 'Forbes', 'Product Hunt', 'G2'].map((brand) => (
            <div key={brand} className="text-gray-600 font-semibold text-sm tracking-wide">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
