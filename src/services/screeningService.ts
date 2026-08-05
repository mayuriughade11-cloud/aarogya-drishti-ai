import type { ScreeningResult, SymptomAnswers } from '../types/health';
import { assessSymptoms } from './triageEngine';

export function runPrototypeScreening(symptoms: SymptomAnswers, patientAge: number, imageValid: boolean): ScreeningResult {
  return assessSymptoms(symptoms, patientAge, imageValid);
}
