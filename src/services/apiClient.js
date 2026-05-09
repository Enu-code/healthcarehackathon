// Mock API Client - Frontend only
// These functions return static mock data
// Later, these will connect to actual backend endpoints

export const fetchReportAnalysis = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    urgency: "High",
    abnormal: ["Low Hemoglobin (8.5 g/dL)", "High Blood Glucose (280 mg/dL)"],
    borderline: ["Vitamin D (28 ng/mL)", "Thyroid TSH (4.2 mIU/L)"],
    normal: ["WBC (7.2 K/uL)", "Platelet Count (250 K/uL)", "RBC (4.8 M/uL)"],
    explanation: "Your hemoglobin is below normal range, indicating possible anemia. Blood glucose levels are significantly elevated and require immediate attention. Vitamin D levels are borderline low; consider supplementation.",
    suggestions: ["Increase iron-rich foods (spinach, red meat, lentils)", "Consult endocrinologist for diabetes management", "Start Vitamin D3 supplementation (2000 IU daily)", "Schedule follow-up tests in 4 weeks"]
  };
};

export const fetchPrescriptionAnalysis = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    medicines: [
      {
        name: "Paracetamol",
        purpose: "Fever reduction & pain relief",
        dosage: "Twice daily, 500mg each",
        warning: "Do not exceed 4 tablets per day. Avoid if allergic to acetaminophen."
      },
      {
        name: "Ibuprofen",
        purpose: "Anti-inflammatory & fever reduction",
        dosage: "Three times daily, 200mg each with food",
        warning: "May cause stomach upset. Take with meals. Not for people with ulcers."
      },
      {
        name: "Amoxicillin",
        purpose: "Antibiotic for bacterial infection",
        dosage: "Three times daily, 500mg each",
        warning: "Complete the full course. May cause allergic reactions. Stop and seek help if rash appears."
      }
    ],
    urgency: "Medium"
  };
};

export const fetchSkinAnalysis = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    condition: "Acne (mild to moderate)",
    severity: "Moderate",
    attention: "Monitor closely",
    suggestions: [
      "Keep skin clean twice daily with gentle cleanser",
      "Avoid touching face frequently",
      "Use non-comedogenic moisturizer",
      "Avoid oily and spicy food",
      "Get adequate sleep (7-8 hours)",
      "Reduce stress through yoga or meditation"
    ],
    urgency: "Medium"
  };
};

export const getHealthSummary = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return {
    overallHealthScore: 62,
    keyIssues: [
      "Low hemoglobin levels - possible anemia",
      "Elevated blood glucose - diabetes risk",
      "Vitamin D deficiency",
      "Mild skin condition - under monitoring",
      "Thyroid hormone slightly elevated"
    ],
    urgencyOverview: {
      high: 2,
      medium: 2,
      low: 1
    },
    lastUpdated: new Date().toLocaleDateString()
  };
};
