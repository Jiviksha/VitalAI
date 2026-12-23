import React, { useState, useEffect } from 'react';
import { Clock, Calendar, ArrowRight, Eye, Plus, LineChart as ChartIcon, Activity, AlertCircle, ChevronRight, X, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { AssessmentRecord, SymptomLogEntry } from '../../types';
import { formatPercent, formatDuration } from '../../utils/format';
import { RiskLevelBadge } from '../RiskLevelBadge';

interface HistoryScreenProps {
  onStartNewAssessment: () => void;
}


export const HistoryScreen: React.FC<HistoryScreenProps> = ({ onStartNewAssessment }) => {
  const [historyList, setHistoryList] = useState<AssessmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAssessment, setSelectedAssessment] = useState<AssessmentRecord | null>(null);

  // New Log Entry state
  const [showLogModal, setShowLogModal] = useState(false);
  const [logScore, setLogScore] = useState(5);
  const [logNotes, setLogNotes] = useState('');

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/history');
      if (res.ok) {
        const data: AssessmentRecord[] = await res.json();
        setHistoryList(data);
        if (data.length > 0 && !selectedAssessment) {
          setSelectedAssessment(data[0]);
        }
      }
    } catch (e) {
      console.warn("Failed to fetch history:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleAddLogEntry = async () => {
    if (!selectedAssessment) return;

    try {
      const res = await fetch('/api/symptoms/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assessmentId: selectedAssessment.id,
          dayLabel: `Day ${selectedAssessment.symptomTimeline.length + 1}`,
          dateStr: "Today",
          intensityScore: logScore,
          notes: logNotes || "Daily check-in logged"
        })
      });

      if (res.ok) {
        const updated: AssessmentRecord = await res.json();
        setSelectedAssessment(updated);
        setHistoryList(prev => prev.map(item => item.id === updated.id ? updated : item));
        setShowLogModal(false);
        setLogNotes('');
      }
    } catch (e) {
      console.warn("Error adding log:", e);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">Health Dashboard</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D]">My Health History</h2>
          <p className="text-xs text-slate-500 mt-0.5">Review previous screening assessments and monitor symptom progression trends</p>
        </div>

        <button
          onClick={onStartNewAssessment}
          id="history-start-new-assessment-btn"
          className="px-6 py-3 rounded-2xl bg-[#1769AA] hover:bg-[#145a93] text-white font-bold text-xs shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Start New Assessment</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-400 space-y-3 bg-white rounded-3xl border border-slate-200">
          <Clock className="w-8 h-8 animate-spin mx-auto text-[#1769AA]" />
          <p className="text-sm font-semibold">Loading health history records...</p>
        </div>
      ) : historyList.length === 0 ? (
        <div className="p-12 text-center space-y-4 bg-white rounded-3xl border border-slate-200/80 shadow-xs max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-[#EAF6FF] text-[#1769AA] flex items-center justify-center mx-auto">
            <Clock className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[#172B4D]">No Previous Assessments Yet</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Run your first AI-powered health screening assessment to track symptoms, evaluate risk scores, and monitor health progression over time.
          </p>
          <button
            onClick={onStartNewAssessment}
            className="px-6 py-3 rounded-2xl bg-[#1769AA] text-white font-bold text-xs hover:bg-[#145a93] cursor-pointer"
          >
            Start Assessment Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: ASSESSMENT CARDS LIST (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 flex items-center justify-between">
              <span>Past Assessments ({historyList.length})</span>
            </h3>

            <div className="space-y-3">
              {historyList.map((record) => {
                const isSelected = selectedAssessment?.id === record.id;
                const formattedDate = new Date(record.createdAt).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric'
                });

                return (
                  <button
                    key={record.id}
                    onClick={() => setSelectedAssessment(record)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#EAF6FF] border-[#1769AA] ring-2 ring-[#1769AA]/20 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#1769AA]" />
                        {formattedDate}
                      </span>
                      <RiskLevelBadge level={record.riskLevel} size="sm" />
                    </div>

                    <h4 className="font-extrabold text-base text-[#172B4D]">
                      Possible {record.topCondition?.conditionName || "Condition"}
                    </h4>

                    <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                      <span>{record.symptomDetails.length} Symptoms Logged</span>
                      <span className="font-bold text-[#1769AA]">Score: {record.riskScore}/100</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: SELECTED ASSESSMENT DETAIL & SYMPTOM TIMELINE (lg:col-span-7) */}
          {selectedAssessment && (
            <div className="lg:col-span-7 space-y-6">
              
              {/* TOP DETAIL SUMMARY */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
                
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-bold text-[#1769AA]">
                      Assessment Details • {new Date(selectedAssessment.createdAt).toLocaleDateString()}
                    </span>
                    <h3 className="text-2xl font-black text-[#172B4D] mt-0.5">
                      Possible {selectedAssessment.topCondition?.conditionName}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-[#172B4D]">{selectedAssessment.riskScore}/100</span>
                    <RiskLevelBadge level={selectedAssessment.riskLevel} size="md" />
                  </div>
                </div>

                {/* Logged Symptoms Chips */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Logged Symptoms</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedAssessment.symptomDetails.map((det, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-100 rounded-xl text-xs font-bold text-[#172B4D] border border-slate-200">
                        {det.symptomName} ({det.severity}, {formatDuration(det.durationNumber, det.durationUnit)})
                      </span>
                    ))}
                  </div>
                </div>

                {/* Top Possible Conditions */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Possible Conditions Breakdown</h4>
                  <div className="space-y-1.5">
                    {selectedAssessment.possibleConditions.map((c, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-bold p-2 bg-slate-50 rounded-xl">
                        <span className="text-slate-700">{c.conditionName}</span>
                        <span className="text-[#1769AA] font-black">{formatPercent(c.probability)}%</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* SYMPTOM PROGRESSION TIMELINE & RECHARTS GRAPH */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
                
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#EAF6FF] text-[#1769AA] flex items-center justify-center font-bold">
                      <ChartIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#172B4D]">Symptom Progression Timeline</h3>
                      <p className="text-xs text-slate-500">Intensity score progression over days</p>
                    </div>
                  </div>

                  {/* Trend Badge */}
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                      selectedAssessment.symptomTrend === 'Worsening'
                        ? 'bg-rose-100 text-rose-800 border border-rose-300'
                        : selectedAssessment.symptomTrend === 'Improving'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-blue-100 text-[#1769AA] border border-blue-300'
                    }`}>
                      {selectedAssessment.symptomTrend === 'Worsening' && <TrendingUp className="w-3.5 h-3.5" />}
                      {selectedAssessment.symptomTrend === 'Improving' && <TrendingDown className="w-3.5 h-3.5" />}
                      {selectedAssessment.symptomTrend === 'Stable' && <Minus className="w-3.5 h-3.5" />}
                      <span>Trend: {selectedAssessment.symptomTrend}</span>
                    </span>

                    <button
                      onClick={() => setShowLogModal(true)}
                      className="px-3 py-1.5 rounded-xl bg-[#1769AA] text-white text-xs font-bold hover:bg-[#145a93] flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Log Update</span>
                    </button>
                  </div>
                </div>

                {/* Recharts Line Chart */}
                <div className="h-60 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedAssessment.symptomTimeline}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="dayLabel" stroke="#64748b" fontSize={11} tickLine={false} />
                      <YAxis domain={[0, 10]} stroke="#64748b" fontSize={11} tickLine={false} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', borderColor: '#cbd5e1', fontSize: '12px' }}
                      />
                      <Line
                        type="monotone"
                        dataKey="intensityScore"
                        name="Intensity (1-10)"
                        stroke="#1769AA"
                        strokeWidth={3}
                        dot={{ r: 5, fill: '#00A6A6', strokeWidth: 2, stroke: '#ffffff' }}
                        activeDot={{ r: 7 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Logged Timeline Table */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Symptom Log Entries</h4>
                  <div className="space-y-2">
                    {selectedAssessment.symptomTimeline.map((log, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-200/60 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-[#172B4D]">{log.dayLabel} ({log.dateStr})</span>
                          <p className="text-slate-500 text-[11px]">{log.notes}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 font-extrabold text-[#1769AA]">
                          {log.intensityScore}/10
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>
      )}

      {/* LOG UPDATE MODAL */}
      {showLogModal && selectedAssessment && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 animate-in zoom-in-95 duration-150 border border-slate-200">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-[#172B4D]">Log Daily Symptom Check-in</h3>
              <button
                onClick={() => setShowLogModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Symptom Intensity (1 = Very Mild, 10 = Severe)
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={logScore}
                    onChange={(e) => setLogScore(parseInt(e.target.value))}
                    className="flex-1 accent-[#1769AA]"
                  />
                  <span className="w-10 py-1 bg-[#EAF6FF] text-[#1769AA] border border-blue-200 font-black text-center rounded-xl text-sm">
                    {logScore}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Daily Notes / Observations
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Fever reduced with rest, cough still present"
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-slate-300 text-xs text-[#172B4D] focus:border-[#1769AA] outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setShowLogModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleAddLogEntry}
                className="px-5 py-2 rounded-xl bg-[#1769AA] text-white text-xs font-bold hover:bg-[#145a93] cursor-pointer"
              >
                Save Check-in Log
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
