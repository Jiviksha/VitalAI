import React from 'react';
import { ArrowLeft, ArrowRight, Clock, AlertTriangle, Activity } from 'lucide-react';
import { Symptom, SymptomDetail } from '../../types';

interface SymptomDetailsScreenProps {
  selectedSymptoms: Symptom[];
  symptomDetails: SymptomDetail[];
  setSymptomDetails: React.Dispatch<React.SetStateAction<SymptomDetail[]>>;
  onBack: () => void;
  onContinue: () => void;
}

export const SymptomDetailsScreen: React.FC<SymptomDetailsScreenProps> = ({
  selectedSymptoms,
  symptomDetails,
  setSymptomDetails,
  onBack,
  onContinue,
}) => {

  const updateSymptomDetail = (symptomId: string, symptomName: string, updates: Partial<SymptomDetail>) => {
    setSymptomDetails(prev => {
      const exists = prev.some(d => d.symptomId === symptomId);
      if (exists) {
        return prev.map(d => d.symptomId === symptomId ? { ...d, ...updates } : d);
      } else {
        return [
          ...prev,
          {
            symptomId,
            symptomName,
            severity: 'Moderate',
            durationNumber: 3,
            durationUnit: 'Days',
            trend: 'Stable',
            ...updates
          }
        ];
      }
    });
  };

  const handleSeverityChange = (symptomId: string, symptomName: string, severity: 'Mild' | 'Moderate' | 'Severe') => {
    updateSymptomDetail(symptomId, symptomName, { severity });
  };

  const handleDurationNumberChange = (symptomId: string, symptomName: string, num: number) => {
    updateSymptomDetail(symptomId, symptomName, { durationNumber: Math.max(1, num) });
  };

  const handleDurationUnitChange = (symptomId: string, symptomName: string, unit: 'Days' | 'Hours' | 'Weeks') => {
    updateSymptomDetail(symptomId, symptomName, { durationUnit: unit });
  };

  const handleTrendChange = (symptomId: string, symptomName: string, trend: 'Improving' | 'Stable' | 'Worsening') => {
    updateSymptomDetail(symptomId, symptomName, { trend });
  };


  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-in fade-in duration-200">
      
      {/* Progress Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">Step 2 of 4</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D]">Tell us more about your symptoms</h2>
        </div>
        <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
          {selectedSymptoms.length} {selectedSymptoms.length === 1 ? 'Symptom' : 'Symptoms'} Selected
        </div>
      </div>

      {/* SYMPTOM CARDS LIST */}
      <div className="space-y-6">
        {selectedSymptoms.map((symptom) => {
          const detail = symptomDetails.find(d => d.symptomId === symptom.id) || {
            symptomId: symptom.id,
            symptomName: symptom.name,
            severity: 'Moderate',
            durationNumber: 3,
            durationUnit: 'Days',
            trend: 'Stable'
          };

          return (
            <div
              key={symptom.id}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-5"
            >
              
              {/* Card Title */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EAF6FF] border border-blue-200 flex items-center justify-center text-[#1769AA] font-bold">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#172B4D]">{symptom.name}</h3>
                    <p className="text-xs text-slate-500">{symptom.description}</p>
                  </div>
                </div>
                {symptom.isRedFlag && (
                  <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> High Priority
                  </span>
                )}
              </div>

              {/* Grid Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Severity */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Severity
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-2xl">
                    {(['Mild', 'Moderate', 'Severe'] as const).map((sev) => {
                      const isSelected = detail.severity === sev;
                      return (
                        <button
                          key={sev}
                          type="button"
                          onClick={() => handleSeverityChange(symptom.id, symptom.name, sev)}
                          className={`py-2 px-1 rounded-xl text-xs font-bold transition-all ${
                            isSelected
                              ? sev === 'Severe'
                                ? 'bg-rose-600 text-white shadow-xs'
                                : sev === 'Moderate'
                                ? 'bg-amber-500 text-white shadow-xs'
                                : 'bg-emerald-600 text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {sev}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Duration */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Duration
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      max="365"
                      value={detail.durationNumber}
                      onChange={(e) => handleDurationNumberChange(symptom.id, symptom.name, parseInt(e.target.value) || 1)}
                      className="w-20 px-3 py-2 rounded-2xl border border-slate-300 focus:border-[#1769AA] outline-none text-sm font-bold text-center text-[#172B4D]"
                    />
                    <select
                      value={detail.durationUnit}
                      onChange={(e) => handleDurationUnitChange(symptom.id, symptom.name, e.target.value as 'Days' | 'Hours' | 'Weeks')}
                      className="flex-1 px-3 py-2 rounded-2xl border border-slate-300 focus:border-[#1769AA] outline-none text-sm font-bold text-[#172B4D] bg-white cursor-pointer"
                    >
                      <option value="Hours">Hours</option>
                      <option value="Days">Days</option>
                      <option value="Weeks">Weeks</option>
                    </select>
                  </div>
                </div>

                {/* Trend */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Symptom Trend
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-2xl">
                    {(['Improving', 'Stable', 'Worsening'] as const).map((tr) => {
                      const isSelected = detail.trend === tr;
                      return (
                        <button
                          key={tr}
                          type="button"
                          onClick={() => handleTrendChange(symptom.id, symptom.name, tr)}
                          className={`py-2 px-1 rounded-xl text-xs font-bold transition-all ${
                            isSelected
                              ? tr === 'Worsening'
                                ? 'bg-rose-600 text-white shadow-xs'
                                : tr === 'Improving'
                                ? 'bg-emerald-600 text-white shadow-xs'
                                : 'bg-[#1769AA] text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {tr}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={onBack}
          className="px-6 py-3.5 rounded-2xl font-bold text-sm text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 flex items-center gap-2 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={onContinue}
          id="details-continue-btn"
          className="px-8 py-3.5 rounded-2xl bg-[#1769AA] hover:bg-[#145a93] text-white font-bold text-sm shadow-md shadow-blue-600/20 flex items-center gap-2 transition-all cursor-pointer"
        >
          <span>Run Safety & AI Check</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
