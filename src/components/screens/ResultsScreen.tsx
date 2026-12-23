import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, ArrowRight, RotateCcw, Check, Clock, Eye, HeartPulse, UserCheck, Activity, Info, BarChart3, HelpCircle, AlertTriangle, ChevronDown, Sparkles } from 'lucide-react';
import { AssessmentRecord } from '../../types';
import { formatPercent, formatDuration } from '../../utils/format';
import { RiskLevelBadge } from '../RiskLevelBadge';

interface ResultsScreenProps {
  assessment: AssessmentRecord;
  onViewHistory: () => void;
  onStartNewAssessment: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  assessment,
  onViewHistory,
  onStartNewAssessment,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'explainable' | 'guidance' | 'all'>('overview');
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const {
    topCondition,
    possibleConditions,
    riskScore,
    riskLevel,
    riskBreakdown,
    explainableFeatures,
    factorsReducingConfidence,
    guidance,
    symptomDetails
  } = assessment;

  // Contributing factors tooltips mapping
  const factorTooltips: Record<string, string> = {
    symptomSeverity: 'Evaluates peak symptom intensity (Mild, Moderate, Severe) across all reported symptoms.',
    symptomDuration: 'Assesses how long symptoms have persisted and their cumulative physiological effect.',
    symptomProgression: 'Tracks whether symptoms are worsening over time versus staying stable or improving.',
    warningSymptoms: 'Identifies urgent clinical red flags (e.g. chest discomfort or breathing difficulty) requiring prompt attention.'
  };

  const topConfidencePercent = formatPercent(topCondition.probability);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-5 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">Assessment Complete</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-[#1769AA] font-extrabold uppercase">
              ID: {assessment.id.slice(-6)}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D] mt-0.5">Your Health Screening Results</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Generated on {new Date(assessment.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>

        {/* Top actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onStartNewAssessment}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Assessment</span>
          </button>
          <button
            onClick={onViewHistory}
            className="px-3.5 py-2 rounded-xl bg-[#1769AA] text-white text-xs font-bold hover:bg-[#145a93] flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>View History</span>
          </button>
        </div>
      </div>

      {/* RESULT TABS NAVIGATION */}
      <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200/80">
        <button
          onClick={() => setActiveTab('overview')}
          id="result-tab-overview"
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'overview'
              ? 'bg-white text-[#1769AA] shadow-xs border border-blue-200/60'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Results & Risk</span>
        </button>

        <button
          onClick={() => setActiveTab('explainable')}
          id="result-tab-explainable"
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'explainable'
              ? 'bg-white text-[#1769AA] shadow-xs border border-blue-200/60'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Explainable AI</span>
        </button>

        <button
          onClick={() => setActiveTab('guidance')}
          id="result-tab-guidance"
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'guidance'
              ? 'bg-white text-[#1769AA] shadow-xs border border-blue-200/60'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <HeartPulse className="w-3.5 h-3.5" />
          <span>Guidance</span>
        </button>

        <button
          onClick={() => setActiveTab('all')}
          id="result-tab-all"
          className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
            activeTab === 'all'
              ? 'bg-white text-[#1769AA] shadow-xs border border-blue-200/60'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Show All</span>
        </button>
      </div>

      {/* OVERVIEW TAB CONTENT */}
      {(activeTab === 'overview' || activeTab === 'all') && (
        <div className="space-y-5">
          
          {/* PRIMARY CONDITION HERO CARD */}
          <div className="bg-gradient-to-br from-[#1769AA] to-[#0f4f82] text-white p-5 sm:p-6 rounded-3xl shadow-md relative overflow-hidden space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/20 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-200 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#00A6A6]" /> Primary Screening Result
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                  {topCondition.conditionName}
                </h3>
              </div>

              {/* Confidence Badge */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-2xl text-center self-start sm:self-auto shrink-0">
                <span className="text-[10px] uppercase tracking-wider font-bold text-blue-200 block">Assessment Confidence</span>
                <span className="text-2xl sm:text-3xl font-black text-white">{topConfidencePercent}%</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-normal">
              {topCondition.description}
            </p>

            {/* Reported Symptoms Pills with Preserved Duration Unit */}
            {symptomDetails && symptomDetails.length > 0 && (
              <div className="pt-2 border-t border-white/15">
                <span className="text-[10px] uppercase tracking-wider font-bold text-blue-200 block mb-2">
                  Reported Intake Symptoms ({symptomDetails.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {symptomDetails.map((det, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-white/15 border border-white/20 text-white text-[11px] font-semibold"
                    >
                      {det.symptomName} <span className="opacity-80">({det.severity}, {formatDuration(det.durationNumber, det.durationUnit)})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-1 flex items-center gap-2 text-[11px] text-blue-200 font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#00A6A6] shrink-0" />
              <span>AI-generated screening assessment based on the information provided.</span>
            </div>

          </div>

          {/* MULTIPLE POSSIBLE CONDITIONS LIST */}
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#172B4D]">Possible Conditions</h3>
              <p className="text-xs text-slate-500">Relative probabilities evaluated across clinical symptom clusters</p>
            </div>

            <div className="space-y-3">
              {possibleConditions.map((cond, idx) => {
                const probFormatted = formatPercent(cond.probability);
                return (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#172B4D]">
                      <span>{cond.conditionName}</span>
                      <span className="text-[#1769AA] font-black text-sm">{probFormatted}%</span>
                    </div>

                    {/* Progress bar with fixed scaling */}
                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          idx === 0
                            ? 'bg-gradient-to-r from-[#1769AA] to-[#00A6A6]'
                            : 'bg-slate-400'
                        }`}
                        style={{ width: `${Math.max(4, Math.min(100, probFormatted))}%` }}
                      />
                    </div>

                    <p className="text-xs text-slate-500 leading-normal">{cond.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="p-3 bg-slate-100 rounded-2xl text-[11px] text-slate-600 flex items-start gap-2">
              <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>
                <strong>Disclaimer:</strong> This screening result is intended for informational purposes and does not constitute a confirmed medical diagnosis.
              </span>
            </div>
          </div>

          {/* MEDISCAN RISK SCORE CARD */}
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#172B4D]">MediScan Risk Score</h3>
                <p className="text-xs text-slate-500">Multi-parameter clinical screening risk evaluation</p>
              </div>

              {/* Score Circular Badge & Risk Badge with Color Scale */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-black text-[#172B4D]">
                    {riskScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
                  </span>
                </div>
                <RiskLevelBadge level={riskLevel} size="lg" />
              </div>
            </div>

            {/* Breakdown Factors Grid with Tooltips */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Contributing Factor Breakdown
                </h4>
                <span className="text-[10px] text-slate-400 font-medium">Hover/tap factor for details</span>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                
                {/* Severity */}
                <div
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1 relative group cursor-pointer"
                  onClick={() => setActiveTooltip(activeTooltip === 'severity' ? null : 'severity')}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-[11px] font-bold text-slate-600 uppercase">Symptom Severity</span>
                    <HelpCircle className="w-3 h-3 text-slate-400 group-hover:text-[#1769AA]" />
                  </div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-extrabold ${
                    riskBreakdown.symptomSeverity === 'High' ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}>
                    {riskBreakdown.symptomSeverity}
                  </span>

                  {(activeTooltip === 'severity' || false) && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-white text-[10px] rounded-xl shadow-lg z-20 pointer-events-none">
                      {factorTooltips.symptomSeverity}
                    </div>
                  )}
                  <p className="text-[9px] text-slate-400 leading-tight hidden sm:block">
                    {factorTooltips.symptomSeverity}
                  </p>
                </div>

                {/* Duration */}
                <div
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1 relative group cursor-pointer"
                  onClick={() => setActiveTooltip(activeTooltip === 'duration' ? null : 'duration')}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-[11px] font-bold text-slate-600 uppercase">Duration</span>
                    <HelpCircle className="w-3 h-3 text-slate-400 group-hover:text-[#1769AA]" />
                  </div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-extrabold ${
                    riskBreakdown.symptomDuration === 'High' ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}>
                    {riskBreakdown.symptomDuration}
                  </span>
                  <p className="text-[9px] text-slate-400 leading-tight hidden sm:block">
                    {factorTooltips.symptomDuration}
                  </p>
                </div>

                {/* Progression */}
                <div
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1 relative group cursor-pointer"
                  onClick={() => setActiveTooltip(activeTooltip === 'progression' ? null : 'progression')}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-[11px] font-bold text-slate-600 uppercase">Progression</span>
                    <HelpCircle className="w-3 h-3 text-slate-400 group-hover:text-[#1769AA]" />
                  </div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-extrabold ${
                    riskBreakdown.symptomProgression === 'High' ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}>
                    {riskBreakdown.symptomProgression}
                  </span>
                  <p className="text-[9px] text-slate-400 leading-tight hidden sm:block">
                    {factorTooltips.symptomProgression}
                  </p>
                </div>

                {/* Warning Symptoms */}
                <div
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1 relative group cursor-pointer"
                  onClick={() => setActiveTooltip(activeTooltip === 'warning' ? null : 'warning')}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-[11px] font-bold text-slate-600 uppercase">Warning Symptoms</span>
                    <HelpCircle className="w-3 h-3 text-slate-400 group-hover:text-[#1769AA]" />
                  </div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-extrabold ${
                    riskBreakdown.warningSymptoms === 'High' ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}>
                    {riskBreakdown.warningSymptoms}
                  </span>
                  <p className="text-[9px] text-slate-400 leading-tight hidden sm:block">
                    {factorTooltips.warningSymptoms}
                  </p>
                </div>

              </div>
            </div>

            <p className="text-[11px] text-slate-500 italic border-t border-slate-100 pt-2.5">
              "This risk score is an AI screening metric based on user input parameters, not a substitute for clinical diagnostics."
            </p>

          </div>

        </div>
      )}

      {/* EXPLAINABLE AI TAB CONTENT */}
      {(activeTab === 'explainable' || activeTab === 'all') && (
        <div className="space-y-5">
          
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
            
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF6FF] text-[#1769AA] text-xs font-bold mb-1.5">
                <BarChart3 className="w-3.5 h-3.5" /> SHAP Feature Attribution Analysis
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#172B4D]">Why did MediScan generate this assessment?</h3>
              <p className="text-xs text-slate-500">
                Transparent breakdown of symptom weightings derived from clinical probability model
              </p>
            </div>

            {/* Symptom Weights */}
            <div className="space-y-3">
              {explainableFeatures.map((feat, idx) => {
                const contribPercent = formatPercent(feat.contribution);
                return (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#172B4D]">
                      <div className="flex items-center gap-2">
                        <span>{feat.symptomName}</span>
                        <span className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-md ${
                          feat.impact === 'High contribution'
                            ? 'bg-rose-100 text-rose-800 border border-rose-200'
                            : feat.impact === 'Medium contribution'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-slate-200 text-slate-700'
                        }`}>
                          {feat.impact}
                        </span>
                      </div>
                      <span className="text-[#1769AA] font-black">{contribPercent}%</span>
                    </div>

                    {/* Weight bar */}
                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-[#1769AA] to-[#00A6A6] h-full rounded-full"
                        style={{ width: `${Math.max(5, Math.min(100, contribPercent))}%` }}
                      />
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pt-0.5">{feat.reasoning}</p>
                  </div>
                );
              })}
            </div>

            {/* Factors Reducing Confidence */}
            {factorsReducingConfidence && factorsReducingConfidence.length > 0 && (
              <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1769AA] flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" /> Factors Reducing Confidence
                </h4>
                <ul className="text-xs text-slate-700 space-y-1 pl-1">
                  {factorsReducingConfidence.map((factor, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#1769AA] font-bold">•</span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

        </div>
      )}

      {/* GUIDANCE TAB CONTENT */}
      {(activeTab === 'guidance' || activeTab === 'all') && (
        <div className="space-y-5">
          
          <div className="space-y-4">
            <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-1">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#172B4D]">Personalized Next-Step Guidance</h3>
              <p className="text-xs text-slate-500">Actionable, safe next steps tailored to your reported symptoms</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* MONITOR CARD */}
              <div className="bg-white p-5 rounded-3xl border border-blue-200 shadow-2xs space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-blue-100 text-[#1769AA] flex items-center justify-center font-bold shrink-0">
                    <Eye className="w-4 h-4" />
                  </div>
                  <h4 className="font-extrabold text-[#172B4D] text-sm">MONITOR</h4>
                </div>
                <p className="text-xs text-slate-500">Observe over next 24-48 hours:</p>
                <ul className="text-xs text-slate-700 space-y-2">
                  {guidance.monitor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#1769AA] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* GENERAL CARE CARD */}
              <div className="bg-white p-5 rounded-3xl border border-emerald-200 shadow-2xs space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <h4 className="font-extrabold text-[#172B4D] text-sm">GENERAL CARE</h4>
                </div>
                <p className="text-xs text-slate-500">General wellness measures:</p>
                <ul className="text-xs text-slate-700 space-y-2">
                  {guidance.generalCare.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* PROFESSIONAL HELP CARD */}
              <div className="bg-white p-5 rounded-3xl border border-amber-200 shadow-2xs space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold shrink-0">
                    <HeartPulse className="w-4 h-4" />
                  </div>
                  <h4 className="font-extrabold text-[#172B4D] text-sm">PROFESSIONAL HELP</h4>
                </div>
                <p className="text-xs text-slate-500">When to seek medical evaluation:</p>
                <ul className="text-xs text-slate-700 space-y-2">
                  {guidance.professionalHelp.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Medical safety disclaimer footer */}
            <div className="p-3.5 bg-slate-100 rounded-2xl text-xs text-slate-600">
              <p>
                <strong>Important Note:</strong> If symptoms become severe, rapidly worsen, or concerning warning signs develop, seek professional medical care immediately. MediScan AI does not prescribe medication or recommend delaying healthcare provider visits.
              </p>
            </div>

          </div>

        </div>
      )}

      {/* BOTTOM ACTION BAR */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          <h4 className="font-bold text-sm text-[#172B4D]">Assessment Saved to Session History</h4>
          <p className="text-xs text-slate-500">You can monitor symptom progression or review this screening anytime</p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <button
            onClick={onStartNewAssessment}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-2xl bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors cursor-pointer shadow-2xs"
          >
            Start New Assessment
          </button>
          <button
            onClick={onViewHistory}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-2xl bg-[#1769AA] hover:bg-[#145a93] text-white font-bold text-xs shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>View History & Timeline</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
