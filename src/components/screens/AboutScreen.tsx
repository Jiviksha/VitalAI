import React from 'react';
import { Cpu, ShieldCheck, Activity, CheckCircle2, AlertTriangle, Layers, HeartPulse } from 'lucide-react';

export const AboutScreen: React.FC = () => {
  const workflowSteps = [
    { num: "01", title: "User Symptoms", desc: "Select categorized symptoms via quick search, category filters, or speech recognition." },
    { num: "02", title: "Symptom Severity", desc: "Specify Mild, Moderate, or Severe intensity levels for every selected symptom." },
    { num: "03", title: "Symptom Duration", desc: "Log exact time duration (Hours, Days, or Weeks) since initial symptom onset." },
    { num: "04", title: "Symptom Progression", desc: "Track whether symptoms are currently Improving, Stable, or Worsening." },
    { num: "05", title: "Safety Screening", desc: "Automated red-flag evaluation detecting potentially urgent or emergency warning signs." },
    { num: "06", title: "ML Prediction", desc: "Multifactor machine learning model calculates probability percentages across conditions." },
    { num: "07", title: "Risk Assessment", desc: "Calculate application-specific MediScan Risk Score (0-100) and factor breakdown." },
    { num: "08", title: "Explainable AI", desc: "Display transparent SHAP-derived feature contribution weights and confidence factors." },
    { num: "09", title: "Personalized Guidance", desc: "Tailored Monitor, General Care, and Professional Help recommendations." },
    { num: "10", title: "Continuous Monitoring", desc: "Maintain structured assessment history and track daily symptom progression charts." }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-12 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF6FF] text-[#1769AA] text-xs font-bold border border-blue-200">
          <Activity className="w-4 h-4" />
          <span>System Architecture & Safety</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-[#172B4D]">About MediScan AI</h2>
        <p className="text-slate-600 text-sm leading-relaxed">
          MediScan AI is an Explainable AI-Powered Health Screening and Symptom Assessment System built to help users understand symptoms, evaluate possible conditions, and identify appropriate next steps.
        </p>
      </div>

      {/* WORKFLOW STEPS GRID */}
      <div className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-xl font-extrabold text-[#172B4D] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#1769AA]" />
            <span>The 10-Step Explainable AI Workflow</span>
          </h3>
          <p className="text-xs text-slate-500">Every assessment follows a transparent clinical screening pipeline</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {workflowSteps.map((step) => (
            <div key={step.num} className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3.5">
              <span className="w-8 h-8 rounded-xl bg-[#EAF6FF] text-[#1769AA] font-extrabold text-xs flex items-center justify-center shrink-0 border border-blue-200">
                {step.num}
              </span>
              <div className="space-y-0.5">
                <h4 className="font-bold text-sm text-[#172B4D]">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MEDICAL SAFETY & PHRASING PRINCIPLES */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold border border-amber-200">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#172B4D]">Medical Safety Guarantees</h3>
            <p className="text-xs text-slate-500">Strict adherence to healthcare communication standards</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200 space-y-2">
            <h4 className="font-bold text-emerald-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Standard Phrasing Rules
            </h4>
            <ul className="space-y-1.5 text-emerald-900">
              <li>• Always uses "Possible condition"</li>
              <li>• Always states "AI-generated screening assessment"</li>
              <li>• Always frames output as "Based on information provided"</li>
            </ul>
          </div>

          <div className="p-4 bg-rose-50/80 rounded-2xl border border-rose-200 space-y-2">
            <h4 className="font-bold text-rose-950 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600" /> Strictly Prohibited Statements
            </h4>
            <ul className="space-y-1.5 text-rose-900">
              <li>• Never states "You have this disease"</li>
              <li>• Never claims "Confirmed diagnosis"</li>
              <li>• Never claims "100% accurate diagnosis"</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
};
