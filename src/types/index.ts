export type ScamRiskLevel = 'SAFE' | 'CAUTION' | 'DANGER';

export interface ExtractedEntities {
  upi_ids: string[];
  phone_numbers: string[];
  demanded_amount: string;
  authorities_claimed: string[];
}

export interface AnalysisResult {
  risk_score: number;
  scam_type: string;
  red_flags: string[];
  plain_english_advice: string;
  decoy_reply: string;
  extracted_entities: ExtractedEntities;
  source: 'gemini-3.5-flash-lite' | 'gemini-4-hydrogen' | 'local_heuristic' | string;
  timestamp: number;
}

export interface ScamScenario {
  id: string;
  title: string;
  badge: string;
  pillLabel: string;
  risk: 'CRITICAL' | 'HIGH' | 'SAFE';
  scenarioType: 'digital_arrest' | 'voice_clone' | 'safe_bank' | 'electricity_bill';
  caller: string;
  transcript: string;
  description: string;
}

export type AppMode = 'parent' | 'guardian';

export type NavTab = 'check' | 'upi-lock' | 'decoy-bot' | 'report-1930' | 'guardian';

export interface GuardianSettings {
  safeWord: string;
  guardianName: string;
  guardianPhone: string;
  guardianRelation: string;
  emergencyPIN: string;
  remoteLockActive: boolean;
  soundAlerts: boolean;
}

export interface BlockedTransactionRecord {
  id: string;
  timestamp: string;
  amount: string;
  payeeUpi: string;
  reason: string;
  riskScore: number;
}
