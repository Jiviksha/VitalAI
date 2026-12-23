import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/screens/HomeScreen';
import { AssessmentScreen } from './components/screens/AssessmentScreen';
import { SymptomDetailsScreen } from './components/screens/SymptomDetailsScreen';
import { SafetyAndAnalysisScreen } from './components/screens/SafetyAndAnalysisScreen';
import { ResultsScreen } from './components/screens/ResultsScreen';
import { HistoryScreen } from './components/screens/HistoryScreen';
import { AboutScreen } from './components/screens/AboutScreen';
import { ChatbotWidget } from './components/ChatbotWidget';

import { Symptom, SymptomDetail, AssessmentRecord } from './types';


export default function App() {
  // Navigation Tabs
  const [currentTab, setCurrentTab] = useState<'home' | 'assessment' | 'history' | 'about'>('home');
  
  // Assessment Wizard Flow Step (1: Select, 2: Details, 3: Safety/Analysis, 4: Results)
  const [assessmentStep, setAssessmentStep] = useState<1 | 2 | 3 | 4>(1);

  // Assessment Data States
  const [userInfo, setUserInfo] = useState<{ age?: number; gender?: string }>({});
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>([]);
  const [symptomDetails, setSymptomDetails] = useState<SymptomDetail[]>([]);
  const [activeAssessment, setActiveAssessment] = useState<AssessmentRecord | null>(null);

  // Start Assessment Handler
  const handleStartAssessment = () => {
    setCurrentTab('assessment');
    setAssessmentStep(1);
  };

  // Step 1 -> Step 2
  const handleContinueToDetails = () => {
    // Sync default details for selected symptoms
    setSymptomDetails(prev => {
      return selectedSymptoms.map(s => {
        const existing = prev.find(p => p.symptomId === s.id);
        if (existing) return existing;
        return {
          symptomId: s.id,
          symptomName: s.name,
          severity: 'Moderate',
          durationNumber: 3,
          durationUnit: 'Days',
          trend: 'Stable'
        };
      });
    });
    setAssessmentStep(2);
  };

  // Step 2 -> Step 3
  const handleContinueToSafetyAndAnalysis = () => {
    setAssessmentStep(3);
  };

  // Step 3 -> Step 4
  const handleAnalysisComplete = (result: AssessmentRecord) => {
    setActiveAssessment(result);
    setAssessmentStep(4);
  };

  // Reset Assessment Workflow
  const handleStartNewAssessment = () => {
    setSelectedSymptoms([]);
    setSymptomDetails([]);
    setActiveAssessment(null);
    setAssessmentStep(1);
    setCurrentTab('assessment');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-[#172B4D] font-sans antialiased selection:bg-[#EAF6FF] selection:text-[#1769AA]">
      
      {/* Navigation Header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onStartAssessment={handleStartAssessment}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        
        {/* HOME SCREEN */}
        {currentTab === 'home' && (
          <HomeScreen
            onStartAssessment={handleStartAssessment}
            onViewHistory={() => setCurrentTab('history')}
          />
        )}

        {/* HEALTH ASSESSMENT WIZARD FLOW */}
        {currentTab === 'assessment' && (
          <div>
            {assessmentStep === 1 && (
              <AssessmentScreen
                userInfo={userInfo}
                setUserInfo={setUserInfo}
                selectedSymptoms={selectedSymptoms}
                setSelectedSymptoms={setSelectedSymptoms}
                onContinue={handleContinueToDetails}
              />
            )}

            {assessmentStep === 2 && (
              <SymptomDetailsScreen
                selectedSymptoms={selectedSymptoms}
                symptomDetails={symptomDetails}
                setSymptomDetails={setSymptomDetails}
                onBack={() => setAssessmentStep(1)}
                onContinue={handleContinueToSafetyAndAnalysis}
              />
            )}

            {assessmentStep === 3 && (
              <SafetyAndAnalysisScreen
                userInfo={userInfo}
                symptomDetails={symptomDetails}
                onBackToSymptoms={() => setAssessmentStep(1)}
                onAnalysisComplete={handleAnalysisComplete}
              />
            )}

            {assessmentStep === 4 && activeAssessment && (
              <ResultsScreen
                assessment={activeAssessment}
                onViewHistory={() => setCurrentTab('history')}
                onStartNewAssessment={handleStartNewAssessment}
              />
            )}
          </div>
        )}

        {/* HISTORY SCREEN */}
        {currentTab === 'history' && (
          <HistoryScreen
            onStartNewAssessment={handleStartNewAssessment}
          />
        )}

        {/* ABOUT SCREEN */}
        {currentTab === 'about' && (
          <AboutScreen />
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Health Assistant Chatbot */}
      <ChatbotWidget activeAssessment={activeAssessment} />

    </div>
  );
}

