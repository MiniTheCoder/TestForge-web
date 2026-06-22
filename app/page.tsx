import React from 'react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center font-bold text-xl">
            T
          </div>
          <span className="text-xl font-semibold tracking-tight">TestForge</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
          <a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</a>
          <button className="px-5 py-2 rounded-full bg-white text-black hover:bg-gray-200 transition-colors">
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center px-4 pt-32 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-sm font-medium mb-8 border border-purple-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          TestForge v1.0 is now live
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent max-w-4xl">
          The AI Chore Architect
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
          Stop writing boilerplate unit tests. Highlight your code in VS Code and let our context-aware AI generate edge-case-tested code instantly.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-semibold text-lg hover:opacity-90 transition-opacity shadow-[0_0_40px_-10px_rgba(147,51,234,0.5)]">
            Install Extension
          </button>
          <button className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 font-semibold text-lg hover:bg-white/10 transition-colors">
            View Documentation
          </button>
        </div>
      </main>

      {/* Pricing Mockup */}
      <section id="pricing" className="py-24 border-t border-white/10 bg-black/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-400">Cancel anytime. No hidden fees.</p>
          </div>

          <div className="flex justify-center">
            {/* Pro Tier Card */}
            <div className="relative group w-full max-w-md">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
              <div className="relative bg-[#111] border border-white/10 p-8 rounded-2xl flex flex-col h-full">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">Pro Developer</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">$20</span>
                    <span className="text-gray-400">/month</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1 text-gray-300">
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Unlimited Test Generation
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Real-time IDE Streaming
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Multi-file Context Engine
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Mistral Large Model Access
                  </li>
                </ul>

                <button className="w-full py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                  Subscribe with Stripe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 border-t border-white/10 text-sm">
        <p>© 2026 TestForge AI. Built for the modern developer.</p>
      </footer>
    </div>
  );
}
