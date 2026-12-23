import { Symptom, SymptomCategory } from '../types';

export const SYMPTOMS_LIBRARY: Symptom[] = [
  // General
  { id: 'fever', name: 'Fever', category: 'General', description: 'Elevated body temperature above 98.6°F (37°C)' },
  { id: 'fatigue', name: 'Fatigue', category: 'General', description: 'Overall feeling of tiredness or lack of energy' },
  { id: 'chills', name: 'Chills', category: 'General', description: 'Feeling cold accompanied by involuntary shaking' },
  { id: 'night_sweats', name: 'Night Sweats', category: 'General', description: 'Excessive sweating during sleep' },
  { id: 'loss_of_appetite', name: 'Loss of Appetite', category: 'General', description: 'Reduced desire or impulse to eat' },

  // Respiratory
  { id: 'cough', name: 'Cough', category: 'Respiratory', description: 'Dry or productive coughing reflex' },
  { id: 'sore_throat', name: 'Sore Throat', category: 'Respiratory', description: 'Pain, scratchiness, or irritation of the throat' },
  { id: 'shortness_of_breath', name: 'Shortness of Breath', category: 'Respiratory', description: 'Difficulty breathing or feeling winded', isRedFlag: true },
  { id: 'runny_nose', name: 'Runny Nose', category: 'Respiratory', description: 'Excess mucus discharge from nostrils' },
  { id: 'wheezing', name: 'Wheezing', category: 'Respiratory', description: 'High-pitched whistling sound during breathing' },
  { id: 'chest_tightness', name: 'Chest Tightness', category: 'Respiratory', description: 'Feeling of pressure or constriction in chest', isRedFlag: true },

  // Digestive
  { id: 'nausea', name: 'Nausea', category: 'Digestive', description: 'Sensation of unease in stomach with urge to vomit' },
  { id: 'vomiting', name: 'Vomiting', category: 'Digestive', description: 'Involuntary ejection of stomach contents' },
  { id: 'stomach_pain', name: 'Stomach Pain', category: 'Digestive', description: 'Abdominal discomfort or cramping' },
  { id: 'diarrhea', name: 'Diarrhea', category: 'Digestive', description: 'Frequent, loose, or watery bowel movements' },
  { id: 'constipation', name: 'Constipation', category: 'Digestive', description: 'Infrequent or difficult bowel evacuations' },
  { id: 'loss_of_taste_smell', name: 'Loss of Taste/Smell', category: 'Digestive', description: 'Partial or full loss of olfactory and gustatory sense' },

  // Neurological
  { id: 'headache', name: 'Headache', category: 'Neurological', description: 'Pain or throbbing in any region of the head' },
  { id: 'dizziness', name: 'Dizziness', category: 'Neurological', description: 'Sensation of lightheadedness, spinning, or unsteadiness' },
  { id: 'sudden_numbness', name: 'Sudden Facial or Limb Numbness', category: 'Neurological', description: 'Sudden weakness or loss of feeling on one side of body', isRedFlag: true },
  { id: 'confusion', name: 'Mental Confusion or Disorientation', category: 'Neurological', description: 'Inability to think clearly or recognize surroundings', isRedFlag: true },
  { id: 'stiff_neck', name: 'Stiff Neck with Severe Headache', category: 'Neurological', description: 'Extreme stiffness in neck muscle preventing movement', isRedFlag: true },

  // Skin
  { id: 'skin_rash', name: 'Skin Rash', category: 'Skin', description: 'Noticeable change in texture or color of skin' },
  { id: 'skin_itching', name: 'Itching (Pruritus)', category: 'Skin', description: 'Irritating sensation creating urge to scratch' },
  { id: 'skin_redness', name: 'Skin Redness or Swelling', category: 'Skin', description: 'Inflamed or localized reddish patch on skin' },

  // Musculoskeletal
  { id: 'body_pain', name: 'Body Pain / Muscle Aches', category: 'Musculoskeletal', description: 'General muscle soreness or stiffness' },
  { id: 'joint_stiffness', name: 'Joint Pain or Stiffness', category: 'Musculoskeletal', description: 'Discomfort or reduced flexibility in joints' },
  { id: 'back_pain', name: 'Back Pain', category: 'Musculoskeletal', description: 'Aching or soreness along spine or lower back' },

  // Other / Critical
  { id: 'chest_pain', name: 'Severe Chest Pain', category: 'Other', description: 'Sharp, squeezing, or crushing pain in chest area', isRedFlag: true },
  { id: 'heart_palpitations', name: 'Heart Palpitations', category: 'Other', description: 'Fast, fluttering, or pounding heartbeat' },
  { id: 'swollen_lymph_nodes', name: 'Swollen Lymph Nodes', category: 'Other', description: 'Tenderness or lump in neck, armpit, or groin' }
];

export const SYMPTOM_CATEGORIES: SymptomCategory[] = [
  'General',
  'Respiratory',
  'Digestive',
  'Neurological',
  'Skin',
  'Musculoskeletal',
  'Other'
];

/**
  Parse spoken phrase into matched symptom IDs
 */
export function matchSpeechToSymptoms(transcript: string): Symptom[] {
  const lower = transcript.toLowerCase();
  const matched: Symptom[] = [];

  for (const symptom of SYMPTOMS_LIBRARY) {
    const sName = symptom.name.toLowerCase();
    const sId = symptom.id.toLowerCase();
    
    if (
      lower.includes(sName) || 
      lower.includes(sId.replace(/_/g, ' ')) ||
      (sId === 'fever' && (lower.includes('temp') || lower.includes('hot') || lower.includes('feverish'))) ||
      (sId === 'cough' && (lower.includes('coughing') || lower.includes('throat cough'))) ||
      (sId === 'headache' && (lower.includes('head hurts') || lower.includes('migraine') || lower.includes('head pain'))) ||
      (sId === 'stomach_pain' && (lower.includes('belly pain') || lower.includes('abdominal pain') || lower.includes('stomach ache'))) ||
      (sId === 'shortness_of_breath' && (lower.includes('breathless') || lower.includes('hard to breathe') || lower.includes('breathing trouble'))) ||
      (sId === 'body_pain' && (lower.includes('body ache') || lower.includes('muscle pain') || lower.includes('sore body')))
    ) {
      if (!matched.some(m => m.id === symptom.id)) {
        matched.push(symptom);
      }
    }
  }

  return matched;
}
