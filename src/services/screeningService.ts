import type { LanguageCode, ScreeningResult, SymptomAnswers } from '../types/health';
import { assessSymptoms } from './triageEngine';

export function runPrototypeScreening(symptoms: SymptomAnswers, patientAge: number, imageValid: boolean, language: LanguageCode = 'en'): ScreeningResult {
  return assessSymptoms(symptoms, patientAge, imageValid, language);
}
