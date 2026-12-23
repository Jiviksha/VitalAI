import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle2, ShieldCheck, Cpu, Loader2, ArrowRight, RefreshCw, PhoneCall } from 'lucide-react';
import { SymptomDetail, SafetyCheckResult, AssessmentRecord } from '../../types';

interface SafetyAndAnalysisScreenProps {
  userInfo: { age?: number; gender?: string };
  symptomDetails: SymptomDetail[];
  onBackToSymptoms: () => void;
  onAnalysisComplete: (result: AssessmentRecord) => void;
}

export const SafetyAndAnalysisScreen: React.FC<SafetyAndAnalysisScreenProps> = ({
  userInfo,
  symptomDetails,
  onBackToSymptoms,
  onAnalysisComplete,
}) => {
  const [safetyEvaluated, setSafetyEvaluated] = useState(false);
  const [safetyResult, setSafetyResult] = useState<SafetyCheckResult | null>(null);
  const [userAcknowledgedUrgent, setUserAcknowledgedUrgent] = useState(false);

  // AI Processing Steps
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const processingSteps = [
    "Processing symptoms",
    "Evaluating severity",
    "Considering duration",
    "Evaluating symptom progression",
    "Comparing symptom patterns",
    "Generating assessment"
  ];

  // Run initial local safety evaluation on mount
  useEffect(() => {
    const urgentList: string[] = [];
    symptomDetails.forEach(detail => {
      const nameLower = detail.symptomName.toLowerCase();
      if (
        nameLower.includes("chest pain") ||
        nameLower.includes("shortness of breath") ||
        nameLower.includes("numbness") ||
        nameLower.includes("confusion") ||
        nameLower.includes("stiff neck") ||
        (detail.severity === 'Severe' && (nameLower.includes('breath') || nameLower.includes('chest')))
      ) {
        urgentList.push(detail.symptomName);
      }
    });

    if (urgentList.length > 0) {
      setSafetyResult({
        hasUrgentSymptoms: true,
        urgentSymptomsList: urgentList,
        message: "The symptoms you've selected may require prompt professional medical attention."
      });
    } else {
      setSafetyResult({
        hasUrgentSymptoms: false,
        urgentSymptomsList: [],
        message: "No major warning signs were identified from the information provided."
      });
    }
    setSafetyEvaluated(true);
  }, [symptomDetails]);

  // Start AI Processing Flow
  const startAiAnalysis = async () => {
    setIsAnalyzing(true);
    setApiError(null);
    setCurrentStepIndex(0);

    // Step animation interval
    const stepInterval = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev < processingSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stepInterval);
          return prev;
        }
      });
    }, 450);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInfo, symptomDetails })
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "Prediction request failed.");
      }

      const assessmentRecord: AssessmentRecord = await response.json();

      // Ensure final step stays visible briefly before proceeding
      setTimeout(() => {
        clearInterval(stepInterval);
        setIsAnalyzing(false);
        onAnalysisComplete(assessmentRecord);
      }, 1200);

    } catch (err: any) {
      clearInterval(stepInterval);
      setIsAnalyzing(false);
      setApiError(err.message || "Unable to connect to the assessment service. Please try again later.");
    }
  };

  // Automatically start analysis if no urgent symptoms detected
  useEffect(() => {
    if (safetyEvaluated && safetyResult && !safetyResult.hasUrgentSymptoms && !isAnalyzing && currentStepIndex === 0 && !apiError) {
      startAiAnalysis();
    }
  }, [safetyEvaluated, safetyResult]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-in fade-in duration-200">
      
      {/* Progress Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">Step 3 of 4</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D]">MediScan Safety Check</h2>
        </div>
        <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#00A6A6]">
          <ShieldCheck className="w-5 h-5" />
        </div>
      </div>

      {/* SAFETY CHECK RESULT CARD */}
      {safetyEvaluated && safetyResult && (
        <div>
          {safetyResult.hasUrgentSymptoms && !userAcknowledgedUrgent ? (
            /* URGENT WARNING CARD */
            <div className="bg-rose-50 border-2 border-rose-300 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <AlertTriangle className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-rose-900">
                    ⚠ Potentially Urgent Symptoms Detected
                  </h3>
                  <p className="text-sm font-medium text-rose-800 leading-relaxed">
                    {safetyResult.message}
                  </p>
                </div>
              </div>

              {/* Urgent symptoms list */}
              <div className="bg-white/80 p-4 rounded-2xl border border-rose-200 text-xs font-bold text-rose-900 space-y-1.5">
                <p className="text-[11px] uppercase tracking-wider text-rose-700">Flagged High-Priority Symptoms:</p>
                <div className="flex flex-wrap gap-2">
                  {safetyResult.urgentSymptomsList.map((s, idx) => (
                    <span key={idx} className="px-3 py-1 bg-rose-100 text-rose-800 rounded-lg border border-rose-300">
                      • {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={onBackToSymptoms}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white border border-rose-300 text-rose-800 font-bold text-sm hover:bg-rose-100 transition-colors cursor-pointer"
                >
                  Review Symptoms
                </button>

                <a
                  href="tel:911"
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Seek Emergency Care (Call 911 / 112)</span>
                </a>

                <button
                  onClick={() => {
                    setUserAcknowledgedUrgent(true);
                    startAiAnalysis();
                  }}
                  className="w-full sm:w-auto px-5 py-3 rounded-2xl text-slate-600 hover:text-slate-900 text-xs font-semibold underline cursor-pointer"
                >
                  Proceed with Screening
                </button>
              </div>
            </div>
          ) : (
            /* INITIAL SAFETY CHECK PASSED */
            <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex items-center gap-3 text-emerald-900 text-xs font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold text-emerald-950">✓ Initial Safety Check Complete:</span> No major warning signs were identified from the information provided.
              </div>
            </div>
          )}
        </div>
      )}

      {/* AI ANALYSIS PROCESSING SECTION */}
      {(!safetyResult?.hasUrgentSymptoms || userAcknowledgedUrgent) && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#EAF6FF] border border-blue-200 flex items-center justify-center text-[#1769AA]">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#172B4D]">AI Assessment Generation</h3>
                <p className="text-xs text-slate-500">Evaluating multi-parameter screening logic</p>
              </div>
            </div>
            {isAnalyzing && (
              <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF6FF] text-[#1769AA] text-xs font-bold border border-blue-200">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Processing</span>
              </span>
            )}
          </div>

          {/* Steps checklist */}
          <div className="space-y-3">
            {processingSteps.map((step, idx) => {
              const isCompleted = idx < currentStepIndex;
              const isCurrent = idx === currentStepIndex && isAnalyzing;
              return (
                <div
                  key={step}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all ${
                    isCompleted
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                      : isCurrent
                      ? 'bg-[#EAF6FF] border-blue-300 text-[#172B4D] ring-2 ring-[#1769AA]/10'
                      : 'bg-slate-50/50 border-slate-200 text-slate-400'
                  }`}
                >
                  <div className="shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : isCurrent ? (
                      <Loader2 className="w-5 h-5 text-[#1769AA] animate-spin" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                    )}
                  </div>
                  <span className={`text-xs font-bold ${isCompleted ? 'text-emerald-950' : isCurrent ? 'text-[#1769AA]' : 'text-slate-400'}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>

          {/* API Error state */}
          {apiError && (
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl text-xs text-rose-800 space-y-2">
              <p className="font-bold">Assessment Failed:</p>
              <p>{apiError}</p>
              <button
                onClick={startAiAnalysis}
                className="mt-2 px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs flex items-center gap-2 hover:bg-rose-700 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Assessment</span>
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
