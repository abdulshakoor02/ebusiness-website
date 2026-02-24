'use client';

export default function CrmVisualization() {
  return (
    <div className="relative w-full max-w-lg mx-auto perspective-1000">
      {/* Main 3D Container */}
      <div className="relative animate-float">
        {/* Glow effect behind */}
        <div className="absolute -inset-10 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse-glow" />
        
        {/* Main Dashboard Card */}
        <div 
          className="relative bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] rounded-2xl p-6 border border-white/10 shadow-2xl"
          style={{
            transform: 'rotateX(10deg) rotateY(-10deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Header bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="w-24 h-2 bg-white/10 rounded-full" />
          </div>

          {/* Dashboard Content */}
          <div className="space-y-4">
            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white/5 rounded-lg p-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/30 to-purple-500/30 mb-2" />
                  <div className="w-12 h-2 bg-white/20 rounded" />
                  <div className="w-16 h-2 bg-white/10 rounded mt-1" />
                </div>
              ))}
            </div>

            {/* Chart Area */}
            <div className="bg-white/5 rounded-lg p-4">
              <div className="flex items-end justify-between h-20 space-x-2">
                {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-indigo-500/50 to-purple-500/50 rounded-t"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Customer List */}
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center space-x-3 bg-white/5 rounded-lg p-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-600 to-gray-800" />
                  <div className="flex-1">
                    <div className="w-20 h-2 bg-white/30 rounded" />
                    <div className="w-12 h-2 bg-white/10 rounded mt-1" />
                  </div>
                  <div className="w-16 h-6 rounded-full bg-green-500/20" />
                </div>
              ))}
            </div>
          </div>

          {/* 3D Floating Elements */}
          <div
            className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-3 shadow-xl"
            style={{
              transform: 'translateZ(40px)',
            }}
          >
            <div className="w-full h-full bg-white/10 rounded-lg flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>

          <div
            className="absolute -bottom-6 -left-6 w-24 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-2 shadow-xl"
            style={{
              transform: 'translateZ(30px)',
            }}
          >
            <div className="w-full h-full bg-white/10 rounded-lg flex flex-col items-center justify-center">
              <div className="text-xs text-white/70">Growth</div>
              <div className="text-lg font-bold text-white">+24%</div>
            </div>
          </div>

          {/* Connection Lines (SVG) */}
          <svg
            className="absolute -inset-20 w-[calc(100%+10rem)] h-[calc(100%+10rem)] pointer-events-none"
            style={{ transform: 'translateZ(-20px)' }}
          >
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle cx="50%" cy="50%" r="180" fill="none" stroke="url(#lineGrad)" strokeWidth="1" className="animate-rotate-slow" strokeDasharray="10 5" />
            <circle cx="50%" cy="50%" r="220" fill="none" stroke="url(#lineGrad)" strokeWidth="0.5" className="animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
          </svg>
        </div>

        {/* Floating particles */}
        <div className="absolute top-10 -left-10 w-4 h-4 bg-indigo-500/50 rounded-full blur-sm animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 -right-12 w-3 h-3 bg-purple-500/50 rounded-full blur-sm animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 -left-8 w-2 h-2 bg-pink-500/50 rounded-full blur-sm animate-float" style={{ animationDelay: '3s' }} />
      </div>
    </div>
  );
}
