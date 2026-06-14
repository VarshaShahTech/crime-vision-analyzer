export type RiskLevel = "MINIMAL" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type Severity = "MINOR" | "MODERATE" | "SERIOUS" | "CRITICAL";
export type Likelihood = "UNLIKELY" | "POSSIBLE" | "LIKELY" | "HIGHLY LIKELY";

export interface CrimeScenario {
  id: number;
  crime_type: string;
  category: string;
  likelihood: Likelihood;
  likelihood_percentage: number;
  severity: Severity;
  description: string;
  evidence: string[];
  perpetrator_profile: string;
  victim_vulnerability: string;
  recommended_action: string;
}

export interface AnalysisReport {
  scene_description: string;
  time_of_day_estimate: string;
  location_type: string;
  overall_risk_level: RiskLevel;
  risk_score: number;
  confidence: number;
  scenarios: CrimeScenario[];
  environmental_risk_factors: string[];
  preventive_measures: string[];
  emergency_recommendation: string;
  pattern_indicators: string[];
}
