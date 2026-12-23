import React from 'react';
import { ArrowRight, Activity, ShieldCheck, Cpu, LineChart, Stethoscope, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

interface HomeScreenProps {
  onStartAssessment: () => void;
  onViewHistory: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStartAssessment, onViewHistory }) => {
  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF6FF] via-white to-slate-50 pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b border-blue-100/60">
        
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1769aa0a_1px,transparent_1px),linear-gradient(to_bottom,#1769aa0a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Text Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-[#1769AA] text-xs font-bold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#00A6A6] animate-pulse" />
                <span>Explainable AI Health Screening Engine</span>
              </div>

              {/* Title & Tagline */}
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#172B4D] tracking-tight leading-[1.15]">
                  MEDISCAN <span className="bg-gradient-to-r from-[#1769AA] to-[#00A6A6] bg-clip-text text-transparent">AI</span>
                </h1>
                <p className="text-xl sm:text-2xl font-bold text-[#1769AA] tracking-wide uppercase">
                  Understand. Analyze. Act.
                </p>
              </div>

              {/* Description */}
              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                AI-powered health screening that analyzes your symptoms, explains the assessment, and helps you understand your next step.
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={onStartAssessment}
                  id="hero-start-assessment-btn"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#1769AA] hover:bg-[#145a93] text-white font-bold text-base shadow-lg shadow-blue-600/25 hover:shadow-blue-600/35 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-3 group cursor-pointer"
                >
                  <Stethoscope className="w-5 h-5 text-blue-200" />
                  <span>Start Health Assessment</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={onViewHistory}
                  id="hero-view-history-btn"
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-[#172B4D] border border-slate-300/80 font-semibold text-base shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Clock className="w-5 h-5 text-[#1769AA]" />
                  <span>View History</span>
                </button>
              </div>

              {/* Key Trust Signals */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#00A6A6]" /> Symptom Severity & Duration</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#00A6A6]" /> SHAP Factor Attribution</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#00A6A6]" /> Safety Red-Flag Screen</span>
              </div>

            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-xl border border-blue-100 space-y-5 transform hover:scale-[1.01] transition-all duration-300">
                
                {/* Header card preview */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#EAF6FF] border border-blue-200 flex items-center justify-center text-[#1769AA]">
                      <Activity className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#172B4D]">Live Assessment Mock</h4>
                      <p className="text-xs text-slate-500">Multifactor Analysis Engine</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                    Active Scanner
                  </span>
                </div>

                {/* Sample progress indicators */}
                <div className="space-y-3.5 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold mb-1 text-slate-700">
                      <span>Influenza (Flu) Correlation</span>
                      <span className="font-bold text-[#1769AA]">72%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-[#1769AA] to-[#00A6A6] h-full rounded-full w-[72%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1 text-slate-700">
                      <span>Common Cold Probability</span>
                      <span className="font-bold text-slate-600">18%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-slate-400 h-full rounded-full w-[18%]" />
                    </div>
                  </div>

                  {/* Risk Score Dial Preview */}
                  <div className="p-3.5 rounded-2xl bg-[#EAF6FF]/80 border border-blue-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">MediScan Risk Score</span>
                      <div className="text-xl font-extrabold text-[#172B4D]">64 <span className="text-xs font-medium text-slate-500">/ 100</span></div>
                    </div>
                    <span className="px-3 py-1 rounded-lg bg-amber-500 text-white font-bold text-xs shadow-xs">
                      MODERATE
                    </span>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400 font-medium border-t border-slate-100">
                  <span>Factor Explainability: Enabled</span>
                  <span className="text-[#00A6A6] font-semibold">Real-time ML</span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </section>

      {/* THREE CORE FEATURE CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D]">
            Beyond Simple Disease Classification
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            MediScan AI builds a complete clinical picture using multi-dimensional symptom metrics, red-flag screening, and transparent explainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 rounded-2xl bg-[#EAF6FF] text-[#1769AA] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Cpu className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#172B4D] mb-2">AI Symptom Analysis</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Analyze symptoms using machine learning while evaluating symptom severity, duration, and progression trends.
            </p>
            <ul className="text-xs text-slate-500 space-y-2 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">• Search or voice describe symptoms</li>
              <li className="flex items-center gap-2">• Track mild, moderate, or severe levels</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 text-[#00A6A6] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#172B4D] mb-2">Explainable Results</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Understand which specific symptoms influenced the assessment with transparent feature contribution scores.
            </p>
            <ul className="text-xs text-slate-500 space-y-2 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">• SHAP/Feature weight attribution</li>
              <li className="flex items-center gap-2">• Transparent confidence factors</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <LineChart className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#172B4D] mb-2">Smart Monitoring</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Track symptom changes, maintain previous assessment history, and observe health progression over time.
            </p>
            <ul className="text-xs text-slate-500 space-y-2 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">• Interactive timeline charts</li>
              <li className="flex items-center gap-2">• Structured assessment logs</li>
            </ul>
          </div>

        </div>

      </section>

      {/* DISCLAIMER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-5 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-amber-900 leading-relaxed">
            <p className="font-bold uppercase tracking-wider text-amber-800">Screening Tool Notice</p>
            <p>
              MediScan AI is an informational health screening tool and does not replace professional medical diagnosis. Always consult a qualified healthcare professional for medical concerns.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
