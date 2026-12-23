import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentRecord, SymptomDetail, SafetyCheckResult, PossibleCondition, RiskFactorBreakdown, ExplainableFeature, GuidanceSection, SymptomLogEntry } from "./src/types";
import { SYMPTOMS_LIBRARY } from "./src/data/symptoms";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory persistent history store (with sample realistic data)
const historyStore: AssessmentRecord[] = [
  {
    id: "hist-001",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    userInfo: { age: 32, gender: "Female" },
    symptomDetails: [
      { symptomId: "fever", symptomName: "Fever", severity: "Moderate", durationNumber: 3, durationUnit: "Days", trend: "Worsening" },
      { symptomId: "cough", symptomName: "Cough", severity: "Moderate", durationNumber: 3, durationUnit: "Days", trend: "Worsening" },
      { symptomId: "fatigue", symptomName: "Fatigue", severity: "Severe", durationNumber: 3, durationUnit: "Days", trend: "Stable" },
      { symptomId: "body_pain", symptomName: "Body Pain / Muscle Aches", severity: "Moderate", durationNumber: 2, durationUnit: "Days", trend: "Improving" }
    ],
    safetyCheck: {
      hasUrgentSymptoms: false,
      urgentSymptomsList: [],
      message: "No major warning signs were identified from the information provided."
    },
    topCondition: {
      conditionName: "Influenza (Flu)",
      probability: 72,
      description: "Viral respiratory infection characterized by acute fever, body fatigue, coughing, and malaise.",
      riskLevel: "Moderate",
      commonSymptoms: ["Fever", "Cough", "Fatigue", "Body Pain"]
    },
    possibleConditions: [
      {
        conditionName: "Influenza (Flu)",
        probability: 72,
        description: "Viral respiratory infection characterized by acute fever, body fatigue, coughing, and malaise.",
        riskLevel: "Moderate",
        commonSymptoms: ["Fever", "Cough", "Fatigue", "Body Pain"]
      },
      {
        conditionName: "Common Cold",
        probability: 18,
        description: "Mild upper respiratory tract infection typically resolving within 7-10 days.",
        riskLevel: "Low",
        commonSymptoms: ["Runny Nose", "Sore Throat", "Mild Cough"]
      },
      {
        conditionName: "Viral Upper Respiratory Infection",
        probability: 10,
        description: "Self-limiting viral syndrome affecting nasal passages and throat.",
        riskLevel: "Low",
        commonSymptoms: ["Low-grade Fever", "Nasal Congestion", "Fatigue"]
      }
    ],
    riskScore: 64,
    riskLevel: "MODERATE",
    riskBreakdown: {
      symptomSeverity: "High",
      symptomDuration: "Medium",
      symptomProgression: "High",
      warningSymptoms: "Low"
    },
    explainableFeatures: [
      { symptomName: "Fever", contribution: 85, impact: "High contribution", reasoning: "Acute fever coupled with sudden onset strongly aligns with viral influenza viral loading." },
      { symptomName: "Cough", contribution: 75, impact: "High contribution", reasoning: "Moderate persistent coughing indicates upper-to-mid respiratory tract bronchial involvement." },
      { symptomName: "Fatigue", contribution: 60, impact: "Medium contribution", reasoning: "Profound systemic fatigue supports viral immune response activity." },
      { symptomName: "Body Pain / Muscle Aches", contribution: 45, impact: "Medium contribution", reasoning: "Myalgia is a classic constitutional sign associated with systemic flu infection." }
    ],
    factorsReducingConfidence: [
      "Absence of reported sore throat",
      "Absence of difficulty breathing",
      "Overlapping symptom profile with other viral respiratory syndromes"
    ],
    guidance: {
      monitor: [
        "Track oral temperature every 6 hours",
        "Watch for any onset of chest pressure or labored breathing",
        "Monitor fluid intake and urinary frequency"
      ],
      generalCare: [
        "Prioritize restful sleep and minimize strenuous physical activities",
        "Maintain high hydration with warm water, herbal teas, or oral rehydration fluids",
        "Over-the-counter fever reducers (acetaminophen/ibuprofen) if medically suitable for you"
      ],
      professionalHelp: [
        "Seek medical consultation if fever exceeds 103°F (39.4°C) or persists beyond 4 days",
        "Consult a physician immediately if shortness of breath or chest discomfort develops",
        "Visit urgent care if unable to keep liquids down due to nausea"
      ]
    },
    symptomTimeline: [
      { dayLabel: "Day 1", dateStr: "Aug 9", intensityScore: 4, notes: "Mild body aches and scratchy throat" },
      { dayLabel: "Day 2", dateStr: "Aug 10", intensityScore: 6, notes: "Fever developed, cough started" },
      { dayLabel: "Day 3", dateStr: "Aug 11", intensityScore: 8, notes: "High fatigue, persistent cough and fever" }
    ],
    symptomTrend: "Worsening"
  },
  {
    id: "hist-002",
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(), // 6 days ago
    userInfo: { age: 32, gender: "Female" },
    symptomDetails: [
      { symptomId: "sore_throat", symptomName: "Sore Throat", severity: "Mild", durationNumber: 4, durationUnit: "Days", trend: "Improving" },
      { symptomId: "runny_nose", symptomName: "Runny Nose", severity: "Mild", durationNumber: 4, durationUnit: "Days", trend: "Improving" }
    ],
    safetyCheck: {
      hasUrgentSymptoms: false,
      urgentSymptomsList: [],
      message: "No major warning signs were identified from the information provided."
    },
    topCondition: {
      conditionName: "Common Cold",
      probability: 82,
      description: "Benign viral infection affecting nasal passages.",
      riskLevel: "Low",
      commonSymptoms: ["Sore Throat", "Runny Nose", "Sneezing"]
    },
    possibleConditions: [
      { conditionName: "Common Cold", probability: 82, description: "Benign viral infection affecting nasal passages.", riskLevel: "Low", commonSymptoms: ["Sore Throat", "Runny Nose"] },
      { conditionName: "Allergic Rhinitis", probability: 18, description: "Allergic reaction to environmental particles.", riskLevel: "Low", commonSymptoms: ["Runny Nose", "Itching"] }
    ],
    riskScore: 22,
    riskLevel: "LOW",
    riskBreakdown: { symptomSeverity: "Low", symptomDuration: "Medium", symptomProgression: "Low", warningSymptoms: "Low" },
    explainableFeatures: [
      { symptomName: "Sore Throat", contribution: 70, impact: "High contribution", reasoning: "Primary localized irritation in pharynx." },
      { symptomName: "Runny Nose", contribution: 65, impact: "High contribution", reasoning: "Rhinorrhea aligns with mild nasal mucosal inflammation." }
    ],
    factorsReducingConfidence: ["No fever reported", "Mild severity profile"],
    guidance: {
      monitor: ["Observe throat comfort when swallowing"],
      generalCare: ["Stay hydrated with fluids and warm broths", "Use saline nasal rinse if congested"],
      professionalHelp: ["Consult a physician if symptoms last longer than 10 days without improvement"]
    },
    symptomTimeline: [
      { dayLabel: "Day 1", dateStr: "Aug 5", intensityScore: 5, notes: "Slight scratchy throat" },
      { dayLabel: "Day 2", dateStr: "Aug 6", intensityScore: 4, notes: "Runny nose started" },
      { dayLabel: "Day 3", dateStr: "Aug 7", intensityScore: 2, notes: "Feeling much better" }
    ],
    symptomTrend: "Improving"
  }
];

// Safety check screening helper
function performSafetyCheck(symptomDetails: SymptomDetail[]): SafetyCheckResult {
  const redFlagList: string[] = [];
  
  for (const detail of symptomDetails) {
    const matchedSymptom = SYMPTOMS_LIBRARY.find(s => s.id === detail.symptomId);
    if (matchedSymptom?.isRedFlag || detail.severity === "Severe" && (detail.symptomId === "shortness_of_breath" || detail.symptomId === "chest_tightness" || detail.symptomId === "chest_pain")) {
      redFlagList.push(detail.symptomName);
    }
  }

  if (redFlagList.length > 0) {
    return {
      hasUrgentSymptoms: true,
      urgentSymptomsList: redFlagList,
      message: "The symptoms you've selected may require prompt professional medical attention."
    };
  }

  return {
    hasUrgentSymptoms: false,
    urgentSymptomsList: [],
    message: "No major warning signs were identified from the information provided."
  };
}

// Algorithmic Fallback Clinical Screening Engine
function generateRuleBasedAssessment(userInfo: { age?: number; gender?: string }, symptomDetails: SymptomDetail[]): AssessmentRecord {
  const safetyCheck = performSafetyCheck(symptomDetails);
  
  const symptomIds = new Set(symptomDetails.map(s => s.symptomId));
  const hasSevere = symptomDetails.some(s => s.severity === "Severe");
  const hasWorsening = symptomDetails.some(s => s.trend === "Worsening");
  const avgDuration = symptomDetails.length > 0 
    ? symptomDetails.reduce((acc, curr) => acc + (curr.durationUnit === 'Weeks' ? curr.durationNumber * 7 : curr.durationNumber), 0) / symptomDetails.length 
    : 1;

  // Evaluate conditions
  let conditions: PossibleCondition[] = [];

  if (symptomIds.has("chest_pain") || symptomIds.has("shortness_of_breath") || symptomIds.has("chest_tightness")) {
    conditions = [
      { conditionName: "Acute Respiratory / Chest Strain", probability: 68, description: "Inflammation or restriction affecting thoracic/pulmonary pathways.", riskLevel: "High", commonSymptoms: ["Chest Pain", "Shortness of Breath"] },
      { conditionName: "Bronchial Hyperreactivity", probability: 22, description: "Airway hyper-responsiveness to viral or environmental triggers.", riskLevel: "Moderate", commonSymptoms: ["Cough", "Wheezing"] },
      { conditionName: "Viral Pleurisy / Chest Wall Pain", probability: 10, description: "Localized inflammation of lung lining or musculoskeletal chest wall.", riskLevel: "Moderate", commonSymptoms: ["Chest Tightness", "Body Pain"] }
    ];
  } else if (symptomIds.has("fever") && symptomIds.has("cough")) {
    conditions = [
      { conditionName: "Influenza (Flu)", probability: 70, description: "Acute respiratory viral infection with systemic fever and fatigue.", riskLevel: "Moderate", commonSymptoms: ["Fever", "Cough", "Fatigue", "Body Pain"] },
      { conditionName: "Viral Upper Respiratory Infection", probability: 20, description: "General viral syndrome involving nose, throat, and upper airways.", riskLevel: "Low", commonSymptoms: ["Fever", "Cough", "Sore Throat"] },
      { conditionName: "Acute Bronchitis", probability: 10, description: "Inflammation of the bronchial tubes leading to persistent cough.", riskLevel: "Moderate", commonSymptoms: ["Cough", "Fatigue", "Chest Discomfort"] }
    ];
  } else if (symptomIds.has("nausea") || symptomIds.has("vomiting") || symptomIds.has("stomach_pain") || symptomIds.has("diarrhea")) {
    conditions = [
      { conditionName: "Viral Gastroenteritis", probability: 75, description: "Intestinal infection causing stomach cramping, nausea, or diarrhea.", riskLevel: "Moderate", commonSymptoms: ["Nausea", "Vomiting", "Stomach Pain"] },
      { conditionName: "Acute Indigestion / Gastritis", probability: 18, description: "Irritation of stomach lining often related to dietary factors.", riskLevel: "Low", commonSymptoms: ["Stomach Pain", "Nausea"] },
      { conditionName: "Food-related Enteritis", probability: 7, description: "Mild food-borne gastrointestinal irritation.", riskLevel: "Low", commonSymptoms: ["Diarrhea", "Cramps"] }
    ];
  } else if (symptomIds.has("headache") || symptomIds.has("dizziness")) {
    conditions = [
      { conditionName: "Tension or Stress Headache", probability: 65, description: "Common headache caused by muscle contraction or neck strain.", riskLevel: "Low", commonSymptoms: ["Headache", "Fatigue"] },
      { conditionName: "Migraine Syndrome", probability: 25, description: "Neurological vascular headache often causing throbbing pain or sensitivity.", riskLevel: "Moderate", commonSymptoms: ["Headache", "Nausea", "Dizziness"] },
      { conditionName: "Dehydration / Sinus Pressure", probability: 10, description: "Head pressure secondary to fluid imbalance or sinus congestion.", riskLevel: "Low", commonSymptoms: ["Headache", "Dizziness"] }
    ];
  } else {
    conditions = [
      { conditionName: "Viral Upper Respiratory Infection", probability: 60, description: "Self-limiting viral syndrome affecting nasal passages and throat.", riskLevel: "Low", commonSymptoms: ["Sore Throat", "Runny Nose", "Fatigue"] },
      { conditionName: "Common Cold", probability: 30, description: "Mild upper airway viral infection resolving in several days.", riskLevel: "Low", commonSymptoms: ["Cough", "Runny Nose"] },
      { conditionName: "Seasonal Environmental Reaction", probability: 10, description: "Allergic or environmental reaction to air particulates.", riskLevel: "Low", commonSymptoms: ["Runny Nose", "Skin Rash"] }
    ];
  }

  // Calculate Risk Score (0-100)
  let baseScore = 20;
  if (safetyCheck.hasUrgentSymptoms) baseScore += 35;
  if (hasSevere) baseScore += 25;
  if (hasWorsening) baseScore += 15;
  if (avgDuration > 5) baseScore += 10;
  baseScore += Math.min(20, symptomDetails.length * 4);

  const riskScore = Math.min(95, Math.max(10, baseScore));
  const riskLevel: 'LOW' | 'MODERATE' | 'HIGH' = riskScore > 70 ? 'HIGH' : riskScore > 40 ? 'MODERATE' : 'LOW';

  const riskBreakdown: RiskFactorBreakdown = {
    symptomSeverity: hasSevere ? 'High' : 'Medium',
    symptomDuration: avgDuration > 5 ? 'High' : avgDuration > 2 ? 'Medium' : 'Low',
    symptomProgression: hasWorsening ? 'High' : 'Low',
    warningSymptoms: safetyCheck.hasUrgentSymptoms ? 'High' : 'Low'
  };

  // Feature Importance (Explainable AI)
  const explainableFeatures: ExplainableFeature[] = symptomDetails.map((detail, idx) => {
    let weight = detail.severity === 'Severe' ? 85 : detail.severity === 'Moderate' ? 65 : 40;
    if (detail.trend === 'Worsening') weight += 10;
    weight = Math.min(95, weight - idx * 5);

    const impact = weight >= 70 ? 'High contribution' : weight >= 45 ? 'Medium contribution' : 'Low contribution';
    
    return {
      symptomName: detail.symptomName,
      contribution: weight,
      impact,
      reasoning: `Selected ${detail.severity.toLowerCase()} ${detail.symptomName.toLowerCase()} lasting ${detail.durationNumber} ${detail.durationUnit.toLowerCase()} with ${detail.trend.toLowerCase()} trend heavily influences probability parameters.`
    };
  });

  const factorsReducingConfidence = [
    `Absence of conflicting systemic red flags`,
    `Overlapping symptomatic patterns inherent to early viral screening`,
    `Self-reported duration (${Math.round(avgDuration)} days average)`
  ];

  const guidance: GuidanceSection = {
    monitor: [
      "Keep a log of temperature fluctuations morning and evening",
      "Observe any changes in breathing ease or chest comfort",
      "Monitor hydration levels and energy restoration with rest"
    ],
    generalCare: [
      "Prioritize restful recovery and avoid intense physical exertion",
      "Maintain active hydration with warm fluids, electrolyte solutions, and balanced broth",
      "Ensure clean, humidified indoor air to support respiratory comfort"
    ],
    professionalHelp: [
      "If symptoms rapidly worsen or severe pain/breathing difficulty develops, seek prompt medical care",
      "Consult a healthcare provider if fever persists for more than 3-4 days without relief",
      "Visit an urgent care center or doctor if unable to tolerate fluid intake"
    ]
  };

  // Timeline generation
  const symptomTimeline: SymptomLogEntry[] = [
    { dayLabel: "Day 1", dateStr: "2 days ago", intensityScore: Math.max(2, Math.round(riskScore / 15) - 2), notes: "Initial onset of mild symptoms" },
    { dayLabel: "Day 2", dateStr: "Yesterday", intensityScore: Math.max(3, Math.round(riskScore / 12)), notes: "Symptoms became noticeable" },
    { dayLabel: "Day 3", dateStr: "Today", intensityScore: Math.round(riskScore / 10), notes: "Current assessment level logged" }
  ];

  return {
    id: `assess-${Date.now()}`,
    createdAt: new Date().toISOString(),
    userInfo,
    symptomDetails,
    safetyCheck,
    topCondition: conditions[0],
    possibleConditions: conditions,
    riskScore,
    riskLevel,
    riskBreakdown,
    explainableFeatures,
    factorsReducingConfidence,
    guidance,
    symptomTimeline,
    symptomTrend: hasWorsening ? 'Worsening' : 'Stable'
  };
}

// Predict Endpoint
app.post("/api/predict", async (req, res) => {
  try {
    const { userInfo, symptomDetails } = req.body as {
      userInfo: { age?: number; gender?: string };
      symptomDetails: SymptomDetail[];
    };

    if (!symptomDetails || !Array.isArray(symptomDetails) || symptomDetails.length === 0) {
      return res.status(400).json({ error: "Please select at least one symptom to continue." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Try Gemini AI if API key is present
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build'
            }
          }
        });

        const promptText = `
You are an Explainable AI Health Screening engine for MediScan AI.
User demographics: Age: ${userInfo?.age || "Not specified"}, Gender: ${userInfo?.gender || "Not specified"}.
Selected symptoms with details:
${JSON.stringify(symptomDetails, null, 2)}

Provide an explainable health screening assessment.
IMPORTANT MEDICAL SAFETY CONSTRAINTS:
1. Do NOT claim to diagnose a patient. Use terms like "Possible condition", "AI-generated screening assessment", "Based on the information provided".
2. Never state "You have this disease" or "Confirmed diagnosis".
3. Provide probabilities summing to ~100% across 2-3 possible conditions.
4. Provide a MediScan Risk Score (10 to 95) and breakdown for (symptomSeverity, symptomDuration, symptomProgression, warningSymptoms) as 'Low'|'Medium'|'High'.
5. Provide SHAP-like feature contributions (0-100) for each selected symptom with reasoning explaining its contribution.
6. Provide factors reducing confidence.
7. Provide personalized guidance with three keys: monitor, generalCare, professionalHelp.
`;

        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: promptText,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                possibleConditions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      conditionName: { type: Type.STRING },
                      probability: { type: Type.NUMBER },
                      description: { type: Type.STRING },
                      riskLevel: { type: Type.STRING },
                      commonSymptoms: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["conditionName", "probability", "description", "riskLevel", "commonSymptoms"]
                  }
                },
                riskScore: { type: Type.NUMBER },
                riskLevel: { type: Type.STRING },
                riskBreakdown: {
                  type: Type.OBJECT,
                  properties: {
                    symptomSeverity: { type: Type.STRING },
                    symptomDuration: { type: Type.STRING },
                    symptomProgression: { type: Type.STRING },
                    warningSymptoms: { type: Type.STRING }
                  },
                  required: ["symptomSeverity", "symptomDuration", "symptomProgression", "warningSymptoms"]
                },
                explainableFeatures: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      symptomName: { type: Type.STRING },
                      contribution: { type: Type.NUMBER },
                      impact: { type: Type.STRING },
                      reasoning: { type: Type.STRING }
                    },
                    required: ["symptomName", "contribution", "impact", "reasoning"]
                  }
                },
                factorsReducingConfidence: { type: Type.ARRAY, items: { type: Type.STRING } },
                guidance: {
                  type: Type.OBJECT,
                  properties: {
                    monitor: { type: Type.ARRAY, items: { type: Type.STRING } },
                    generalCare: { type: Type.ARRAY, items: { type: Type.STRING } },
                    professionalHelp: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ["monitor", "generalCare", "professionalHelp"]
                }
              },
              required: [
                "possibleConditions",
                "riskScore",
                "riskLevel",
                "riskBreakdown",
                "explainableFeatures",
                "factorsReducingConfidence",
                "guidance"
              ]
            }
          }
        });

        const jsonText = response.text;
        if (jsonText) {
          const parsed = JSON.parse(jsonText);
          const safetyCheck = performSafetyCheck(symptomDetails);

          // Ensure probability numbers are scaled 0-100 integers
          const normalizedConditions = parsed.possibleConditions.map((c: any) => ({
            ...c,
            probability: c.probability <= 1 && c.probability > 0 ? Math.round(c.probability * 100) : Math.round(c.probability)
          }));

          const assessment: AssessmentRecord = {
            id: `assess-${Date.now()}`,
            createdAt: new Date().toISOString(),
            userInfo,
            symptomDetails,
            safetyCheck,
            topCondition: normalizedConditions[0],
            possibleConditions: normalizedConditions,
            riskScore: Math.min(95, Math.max(10, Math.round(parsed.riskScore))),
            riskLevel: (parsed.riskLevel ? String(parsed.riskLevel).toUpperCase() : 'MODERATE') as 'LOW' | 'MODERATE' | 'HIGH',
            riskBreakdown: parsed.riskBreakdown,
            explainableFeatures: parsed.explainableFeatures,
            factorsReducingConfidence: parsed.factorsReducingConfidence,
            guidance: parsed.guidance,
            symptomTimeline: [
              { dayLabel: "Day 1", dateStr: "2 days ago", intensityScore: Math.max(2, Math.round(parsed.riskScore / 15) - 2), notes: "Initial onset" },
              { dayLabel: "Day 2", dateStr: "Yesterday", intensityScore: Math.max(3, Math.round(parsed.riskScore / 12)), notes: "Symptom buildup" },
              { dayLabel: "Day 3", dateStr: "Today", intensityScore: Math.round(parsed.riskScore / 10), notes: "Screening logged" }
            ],
            symptomTrend: symptomDetails.some(s => s.trend === 'Worsening') ? 'Worsening' : 'Stable'
          };

          historyStore.unshift(assessment);
          return res.json(assessment);
        }
      } catch (geminiError) {
        console.warn("Gemini API call warning, using rule-based clinical engine:", geminiError);
      }
    }

    // Fallback rule-based clinical screening
    const ruleAssessment = generateRuleBasedAssessment(userInfo, symptomDetails);
    historyStore.unshift(ruleAssessment);
    return res.json(ruleAssessment);

  } catch (error) {
    console.error("Predict endpoint error:", error);
    return res.status(500).json({ error: "We couldn't complete the assessment right now. Please try again." });
  }
});

// AI Health Assistant Chatbot Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, assessmentContext } = req.body as {
      message: string;
      history?: { sender: string; text: string }[];
      assessmentContext?: AssessmentRecord;
    };

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message string is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: { 'User-Agent': 'aistudio-build' }
          }
        });

        let contextSummary = "No screening assessment has been completed yet in this session.";
        if (assessmentContext) {
          const symptomsList = assessmentContext.symptomDetails
            ?.map(s => `${s.symptomName} (${s.severity}, ${s.durationNumber} ${s.durationUnit}, ${s.trend})`)
            .join(", ") || "None";

          contextSummary = `
User's Recent Assessment Context:
- Primary Possible Condition: ${assessmentContext.topCondition?.conditionName || "Unknown"} (${assessmentContext.topCondition?.probability || 0}% confidence)
- Risk Score: ${assessmentContext.riskScore}/100 (${assessmentContext.riskLevel})
- Reported Symptoms: ${symptomsList}
- Other Possible Conditions: ${assessmentContext.possibleConditions?.map(c => `${c.conditionName} (${c.probability}%)`).join(", ") || "None"}
- Guidance summary: Monitor (${assessmentContext.guidance?.monitor?.slice(0, 2).join("; ")}), Care (${assessmentContext.guidance?.generalCare?.slice(0, 2).join("; ")})
`;
        }

        const systemInstructions = `
You are the MediScan AI Assistant, a compassionate, articulate, and medically safe health screening chatbot.
MANDATORY MEDICAL SAFETY CONSTRAINTS:
1. Always use terms like "Possible condition", "AI-generated screening assessment", or "Based on the information provided".
2. NEVER say "You have this disease", "You are diagnosed with...", or claim 100% accurate or confirmed diagnosis.
3. Keep answers clear, empathetic, scannable, and helpful in plain language.
4. Include a reminder that this AI assistant provides screening insights and does not replace a doctor or professional medical consultation.
5. If the user describes red-flag emergency symptoms (chest pain, severe shortness of breath, sudden numbness, confusion), instruct them to seek emergency care (911/112) immediately.

${contextSummary}
`;

        const promptText = `${systemInstructions}\nUser message: ${message}`;

        const chatResponse = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: promptText
        });

        const replyText = chatResponse.text || "Based on the information provided in your screening, please consult a healthcare professional for clinical guidance.";
        return res.json({ reply: replyText });

      } catch (geminiError) {
        console.warn("Gemini chat error, using fallback response:", geminiError);
      }
    }

    // Fallback Chatbot Logic
    const msgLower = message.toLowerCase();
    let reply = "";

    if (msgLower.includes("mean") || msgLower.includes("what is") || msgLower.includes("condition")) {
      const conditionName = assessmentContext?.topCondition?.conditionName || "the flagged condition";
      reply = `Based on the information provided, **${conditionName}** is an AI-generated screening indication. It represents a potential pattern match based on your reported symptoms. It is not a confirmed medical diagnosis. If you would like to know more about specific symptoms, feel free to ask!`;
    } else if (msgLower.includes("doctor") || msgLower.includes("hospital") || msgLower.includes("urgent") || msgLower.includes("emergency")) {
      reply = `If you are experiencing severe or worsening symptoms, difficulty breathing, chest tightness, or high fever, you should consult a licensed physician or visit an urgent care center promptly. For immediate emergencies, please contact emergency medical services (911 / 112).`;
    } else if (msgLower.includes("fever") || msgLower.includes("cough") || msgLower.includes("pain") || msgLower.includes("symptom")) {
      reply = `In your recent screening, we evaluated your reported symptoms. General care includes staying hydrated, getting adequate rest, and monitoring for changes over the next 24-48 hours. Please consult a doctor if your symptoms persist or deteriorate.`;
    } else {
      reply = `Thank you for asking! Based on your screening assessment (Risk Score: ${assessmentContext?.riskScore || 0}/100, Possible Condition: ${assessmentContext?.topCondition?.conditionName || "General"}), MediScan AI provides informational screening guidance. If you feel unwell or notice new symptoms, please consult a healthcare professional.`;
    }

    return res.json({ reply });

  } catch (err) {
    console.error("Chat endpoint error:", err);
    return res.status(500).json({ error: "Unable to process chat request." });
  }
});


// History Endpoints
app.get("/api/history", (req, res) => {
  res.json(historyStore);
});

app.get("/api/history/:id", (req, res) => {
  const item = historyStore.find(h => h.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: "Assessment record not found." });
  }
  res.json(item);
});

// Update symptom progression timeline
app.post("/api/symptoms/update", (req, res) => {
  const { assessmentId, dayLabel, dateStr, intensityScore, notes } = req.body;
  const assessment = historyStore.find(h => h.id === assessmentId);
  if (assessment) {
    assessment.symptomTimeline.push({
      dayLabel: dayLabel || `Day ${assessment.symptomTimeline.length + 1}`,
      dateStr: dateStr || "Today",
      intensityScore: Math.min(10, Math.max(1, Number(intensityScore) || 5)),
      notes: notes || "Daily check-in logged"
    });
    return res.json(assessment);
  }
  res.status(404).json({ error: "Assessment record not found." });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MediScan AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
