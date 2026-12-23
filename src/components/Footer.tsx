import React from 'react';
import { Shield, AlertTriangle, Activity, Heart, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Medical Safety Banner */}
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 sm:p-6 mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-inner">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <span>Medical Safety & Screening Disclaimer</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              MediScan AI is designed for informational and screening purposes only. It does not replace professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical concerns. If you are experiencing a medical emergency, call emergency services immediately.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#1769AA] text-white flex items-center justify-center font-bold">
                <Activity className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                MEDISCAN <span className="text-[#00A6A6]">AI</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Understand. Analyze. Act. MediScan AI is an Explainable AI-Powered Health Screening and Symptom Assessment System that evaluates symptom severity, duration, and progression to provide probability estimates and personalized safety guidance.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-[#00A6A6]" /> Explainable ML</span>
              <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-[#00A6A6]" /> Private Data</span>
              <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-[#00A6A6]" /> Patient Centric</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Core Features</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>• AI Symptom Analysis</li>
              <li>• Safety Check & Warning Screening</li>
              <li>• MediScan Risk Score (0-100)</li>
              <li>• Explainable AI (SHAP Factors)</li>
              <li>• Personalized Guidance</li>
              <li>• Symptom Progression Tracking</li>
            </ul>
          </div>

          {/* Standards */}
          <div>
            <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Phrasing Standards</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="text-emerald-400">✓ "Possible condition"</li>
              <li className="text-emerald-400">✓ "AI-generated screening"</li>
              <li className="text-emerald-400">✓ "Based on provided info"</li>
              <li className="text-rose-400 pt-1">✕ "You have this disease"</li>
              <li className="text-rose-400">✕ "Confirmed diagnosis"</li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} MediScan AI Health Technologies. All rights reserved.</p>
          <p>Explainable AI Health Assessment Platform</p>
        </div>

      </div>
    </footer>
  );
};
