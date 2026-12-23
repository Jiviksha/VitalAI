import React, { useState, useEffect } from 'react';
import { Search, Mic, MicOff, X, Check, ArrowRight, User, AlertCircle, Sparkles } from 'lucide-react';
import { Symptom, SymptomCategory } from '../../types';
import { SYMPTOMS_LIBRARY, SYMPTOM_CATEGORIES, matchSpeechToSymptoms } from '../../data/symptoms';

interface AssessmentScreenProps {
  userInfo: { age?: number; gender?: string };
  setUserInfo: React.Dispatch<React.SetStateAction<{ age?: number; gender?: string }>>;
  selectedSymptoms: Symptom[];
  setSelectedSymptoms: React.Dispatch<React.SetStateAction<Symptom[]>>;
  onContinue: () => void;
}

export const AssessmentScreen: React.FC<AssessmentScreenProps> = ({
  userInfo,
  setUserInfo,
  selectedSymptoms,
  setSelectedSymptoms,
  onContinue,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<SymptomCategory | 'All'>('All');
  
  // Speech Recognition state
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  useEffect(() => {
    // Check speech recognition support in window
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setSpeechSupported(false);
    }
  }, []);

  // Voice Recognition Handler
  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognitionApi = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionApi) {
      setSpeechSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionApi();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceTranscript('Listening... Speak your symptoms clearly');
      };

      recognition.onresult = (event: any) => {
        let current = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          current += event.results[i][0].transcript;
        }
        setVoiceTranscript(current);

        // Auto-match symptoms
        const matched = matchSpeechToSymptoms(current);
        if (matched.length > 0) {
          setSelectedSymptoms(prev => {
            const newArray = [...prev];
            matched.forEach(item => {
              if (!newArray.some(s => s.id === item.id)) {
                newArray.push(item);
              }
            });
            return newArray;
          });
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e) {
      console.warn('Speech error:', e);
      setIsListening(false);
    }
  };

  // Filter symptoms by search and category
  const filteredSymptoms = SYMPTOMS_LIBRARY.filter(symptom => {
    const matchesSearch = 
      symptom.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      symptom.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || symptom.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleSymptom = (symptom: Symptom) => {
    if (selectedSymptoms.some(s => s.id === symptom.id)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s.id !== symptom.id));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const removeSymptom = (id: string) => {
    setSelectedSymptoms(selectedSymptoms.filter(s => s.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-in fade-in duration-200">
      
      {/* Progress Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">Step 1 of 4</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D]">How are you feeling today?</h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500">
          <User className="w-4 h-4 text-[#1769AA]" />
          <span>Patient Intake</span>
        </div>
      </div>

      {/* BASIC INFORMATION */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-[#172B4D]">
          <User className="w-4 h-4 text-[#1769AA]" />
          <span>Basic Information <span className="text-xs font-normal text-slate-500">(Optional)</span></span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="age-input">
              Age (Years)
            </label>
            <input
              id="age-input"
              type="number"
              min="1"
              max="120"
              placeholder="e.g. 32"
              value={userInfo.age || ''}
              onChange={(e) => setUserInfo(prev => ({ ...prev, age: e.target.value ? parseInt(e.target.value) : undefined }))}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/20 outline-none text-sm text-[#172B4D]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="gender-select">
              Biological Sex
            </label>
            <select
              id="gender-select"
              value={userInfo.gender || ''}
              onChange={(e) => setUserInfo(prev => ({ ...prev, gender: e.target.value || undefined }))}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/20 outline-none text-sm text-[#172B4D] bg-white"
            >
              <option value="">Prefer not to say</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* SYMPTOM SELECTION */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#172B4D]">Select Your Symptoms</h3>
            <p className="text-xs text-slate-500">Search, select from categories, or use voice input</p>
          </div>

          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleListening}
            id="mic-describe-symptoms-btn"
            className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isListening
                ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/20'
                : 'bg-[#EAF6FF] text-[#1769AA] hover:bg-blue-100 border border-blue-200'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            <span>{isListening ? 'Stop Listening' : '🎤 Describe Symptoms'}</span>
          </button>
        </div>

        {/* Voice transcript feedback */}
        {voiceTranscript && (
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-3.5 text-xs text-blue-900 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#1769AA] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Voice Input Transcript:</span> "{voiceTranscript}"
              {isListening && <span className="ml-2 font-semibold text-[#1769AA] animate-pulse">Analyzing spoken words...</span>}
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            id="symptom-search-input"
            placeholder="Search symptoms... (e.g. Fever, Cough, Headache, Dizziness)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/20 outline-none text-sm text-[#172B4D]"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
              activeCategory === 'All'
                ? 'bg-[#1769AA] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Symptoms
          </button>
          {SYMPTOM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-[#1769AA] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Selected Symptoms Chips */}
        {selectedSymptoms.length > 0 ? (
          <div className="p-4 rounded-2xl bg-[#EAF6FF]/60 border border-blue-200/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#1769AA]">
              <span>Selected Symptoms ({selectedSymptoms.length})</span>
              <button
                onClick={() => setSelectedSymptoms([])}
                className="text-slate-500 hover:text-rose-600 text-[11px] underline"
              >
                Clear all
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedSymptoms.map((symptom) => (
                <span
                  key={symptom.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-blue-300 text-[#172B4D] text-xs font-bold shadow-xs group"
                >
                  <span>{symptom.name}</span>
                  {symptom.isRedFlag && <span className="text-amber-500" title="Urgent screening symptom">⚠️</span>}
                  <button
                    onClick={() => removeSymptom(symptom.id)}
                    className="p-0.5 hover:bg-rose-100 rounded-full text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>Please select at least one symptom to continue with the assessment.</span>
          </div>
        )}

        {/* Symptoms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-80 overflow-y-auto pr-1">
          {filteredSymptoms.map((symptom) => {
            const isSelected = selectedSymptoms.some(s => s.id === symptom.id);
            return (
              <button
                key={symptom.id}
                onClick={() => toggleSymptom(symptom)}
                id={`symptom-card-${symptom.id}`}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-start justify-between cursor-pointer ${
                  isSelected
                    ? 'border-[#1769AA] bg-[#EAF6FF] ring-2 ring-[#1769AA]/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/80'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-[#172B4D]">{symptom.name}</span>
                    {symptom.isRedFlag && (
                      <span className="text-[10px] bg-rose-100 text-rose-700 px-1.5 py-0.2 rounded-md font-bold" title="Red flag symptom">
                        Red Flag
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{symptom.description}</p>
                </div>

                <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  isSelected ? 'bg-[#1769AA] border-[#1769AA] text-white' : 'border-slate-300 bg-white'
                }`}>
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Bottom Action */}
      <div className="flex justify-end pt-2">
        <button
          onClick={onContinue}
          disabled={selectedSymptoms.length === 0}
          id="assessment-continue-btn"
          className={`px-8 py-3.5 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer ${
            selectedSymptoms.length > 0
              ? 'bg-[#1769AA] hover:bg-[#145a93] text-white shadow-md shadow-blue-600/20 hover:shadow-lg'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>Continue to Details</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
