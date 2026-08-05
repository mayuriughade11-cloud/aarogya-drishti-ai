export type LanguageCode = 'en' | 'hi' | 'mr';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  village: string;
  district: string;
  pinCode: string;
  existingConditions: string[];
  consent: boolean;
  coordinates?: [number, number];
}

export interface SymptomAnswers {
  location: string;
  duration: string;
  painful: boolean;
  itching: boolean;
  spreading: boolean;
  swelling: boolean;
  fever: boolean;
  bleeding: boolean;
  pus: boolean;
  smell: boolean;
  vulnerable: boolean;
  diabetes: boolean;
}

export type UrgencyLevel = 'GREEN' | 'YELLOW' | 'ORANGE' | 'RED' | 'UNKNOWN';

export interface ScreeningResult {
  category: string;
  urgency: UrgencyLevel;
  explanation: string;
  reasons: string[];
  nextAction: string;
  warningSigns: string[];
  certainty: 'Limited' | 'Moderate' | 'Strong' | 'Unable to assess';
  possibleConditions: string[];
}

export interface HealthFacility {
  id: string;
  name: string;
  type: string;
  address: string;
  village: string;
  district: string;
  pinCode: string;
  phone: string;
  timings: string;
  services: string[];
  coordinates: [number, number];
}

export interface Appointment {
  id: string;
  caseId: string;
  facilityId: string;
  facilityName: string;
  date: string;
  timeSlot: string;
  confirmedAt: string;
}

export interface FollowUp {
  caseId: string;
  visited: boolean;
  status: 'Improved' | 'Unchanged' | 'Worsened' | 'Need assistance';
  notes?: string;
  updatedAt: string;
}

export interface ScreeningCase {
  id: string;
  patient: Patient;
  imageDataUrl?: string;
  imageQuality: { valid: boolean; message: string };
  symptoms: SymptomAnswers;
  result: ScreeningResult;
  createdAt: string;
  appointmentId?: string;
  followUp?: FollowUp;
}
