import React, { useState } from 'react';
import InterviewSession from './components/InterviewSession';

function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100">
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧠</span>
            <h1 className="text-xl font-display font-bold text-slate-900 tracking-tight">InterviewCoach.ai</h1>
          </div>
          <a href="#" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
            Login
          </a>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-32 pb-16">
        {!started ? (
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider border border-blue-100">
              New: Success Prediction Model 🚀
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-tight mb-8">
              Master Your Next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Technical Interview
              </span>
            </h1>

            <p className="text-xl text-slate-600 mb-12 max-w-2xl leading-relaxed">
              Use our AI-powered simulator to practice answering behavioral and technical questions.
              Get instant feedback on your confidence, clarity, and communication skills.
            </p>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md hover:shadow-2xl transition-all duration-300">
              <h2 className="text-2xl font-display font-bold mb-6 text-left">Start Simulation</h2>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-left">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">✓</div>
                  <span className="text-slate-700 font-medium">5 Core Questions</span>
                </li>
                <li className="flex items-center gap-3 text-left">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">🎤</div>
                  <span className="text-slate-700 font-medium">Voice Analysis Engine</span>
                </li>
                <li className="flex items-center gap-3 text-left">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">📊</div>
                  <span className="text-slate-700 font-medium">ML Success Prediction</span>
                </li>
              </ul>

              <button
                onClick={() => setStarted(true)}
                className="w-full py-4 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-lg transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                Begin Interview
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </button>
            </div>

            <div className="mt-16 flex gap-8 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Logos could go here */}
              <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase">Trusted by 0 Engineers (It's a demo)</p>
            </div>
          </div>
        ) : (
          <InterviewSession />
        )}
      </main>

      <footer className="py-8 text-center text-slate-400 text-sm">
        <p>© 2024 AI Interview Coach. Built for the DeepMind Demo.</p>
      </footer>
    </div>
  );
}

export default App;
