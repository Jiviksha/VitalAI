/**
 * MediScan AI - Type Definitions
 */

export type SymptomCategory = 
  | 'General'
  | 'Respiratory'
  | 'Digestive'
  | 'Neurological'
  | 'Skin'
  | 'Musculoskeletal'
  | 'Other';

export interface Symptom {
  id: string;
  name: string;
  category: SymptomCategory;
  description: string;
  isRedFlag?: boolean; // Red flag warning symptom for emergency screening
}

export interface SymptomDetail {
  symptomId: string;
  symptomName: string;
  severity: 'Mild' | 'Moderate' | 'Severe';
  durationNumber: number;
  durationUnit: 'Days' | 'Hours' | 'Weeks';
  trend: 'Improving' | 'Stable' | 'Worsening';
}

export interface PossibleCondition {
  conditionName: string;
  probability: number; // 0 to 100
  description: string;
  riskLevel: 'Low' | 'Moderate' | 'High';
  commonSymptoms: string[];
}

export interface RiskFactorBreakdown {
  symptomSeverity: 'Low' | 'Medium' | 'High';
  symptomDuration: 'Low' | 'Medium' | 'High';
  symptomProgression: 'Low' | 'Medium' | 'High';
  warningSymptoms: 'Low' | 'Medium' | 'High';
}

export interface ExplainableFeature {
  symptomName: string;
  contribution: number; // 0 to 100
  impact: 'High contribution' | 'Medium contribution' | 'Low contribution';
  reasoning: string;
}

export interface GuidanceSection {
  monitor: string[];
  generalCare: string[];
  professionalHelp: string[];
}

export interface SafetyCheckResult {
  hasUrgentSymptoms: boolean;
  urgentSymptomsList: string[];
  message: string;
}

export interface SymptomLogEntry {
  dayLabel: string;
  dateStr: string;
  intensityScore: number; // 1 to 10 scale
  notes: string;
}

export interface AssessmentRecord {
  id: string;
  createdAt: string; // ISO date string
  userInfo: {
    age?: number;
    gender?: string;
  };
  symptomDetails: SymptomDetail[];
  safetyCheck: SafetyCheckResult;
  topCondition: PossibleCondition;
  possibleConditions: PossibleCondition[];
  riskScore: number; // 0 to 100
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH';
  riskBreakdown: RiskFactorBreakdown;
  explainableFeatures: ExplainableFeature[];
  factorsReducingConfidence: string[];
  guidance: GuidanceSection;
  symptomTimeline: SymptomLogEntry[];
  symptomTrend: 'Improving' | 'Stable' | 'Worsening';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

