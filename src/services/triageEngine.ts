import { t } from '../i18n/translations';
import type { LanguageCode, ScreeningResult, SymptomAnswers, UrgencyLevel } from '../types/health';

function chooseUrgency(levels: UrgencyLevel[]) {
  if (levels.includes('RED')) return 'RED';
  if (levels.includes('ORANGE')) return 'ORANGE';
  if (levels.includes('YELLOW')) return 'YELLOW';
  return 'GREEN';
}

export function assessSymptoms(symptoms: SymptomAnswers, patientAge: number, imageValid: boolean, language: LanguageCode = 'en'): ScreeningResult {
  const reasons: string[] = [];
  const categories: string[] = [];
  const urgencies: UrgencyLevel[] = [];

  if (!imageValid) {
    return {
      category: t('screeningCategoryUnableToDetermine', language),
      urgency: 'UNKNOWN',
      explanation: t('screeningImagePoor', language),
      reasons: [t('screeningReasonPoorImageQuality', language), t('screeningReasonRetakeImage', language)],
      nextAction: t('screeningActionRetakePhoto', language),
      warningSigns: [t('screeningWarningWorsen', language)],
      certainty: t('certaintyUnableToAssess', language),
      possibleConditions: [],
    };
  }

  if (symptoms.bleeding) {
    urgencies.push('RED');
    categories.push(t('screeningCategoryWoundUlcer', language));
    reasons.push(t('screeningReasonBleeding', language));
  }
  if (symptoms.fever && symptoms.spreading && symptoms.pus) {
    urgencies.push('ORANGE');
    categories.push(t('screeningCategoryPossibleBacterialInfection', language));
    reasons.push(t('screeningReasonBacterialInfection', language));
  }
  if (symptoms.swelling && symptoms.painful && symptoms.fever) {
    urgencies.push('ORANGE');
    categories.push(t('screeningCategorySwellingInflammation', language));
    reasons.push(t('screeningReasonSwellingInflammation', language));
  }
  if (symptoms.spreading && symptoms.itching) {
    urgencies.push('YELLOW');
    categories.push(t('screeningCategorySkinIrritation', language));
    reasons.push(t('screeningReasonRashItching', language));
  }
  if (symptoms.pus || symptoms.smell) {
    urgencies.push('ORANGE');
    categories.push(t('screeningCategoryPossibleBacterialInfection', language));
    reasons.push(t('screeningReasonPusSmell', language));
  }
  if (symptoms.duration === 'More than 2 weeks' && symptoms.diabetes) {
    urgencies.push('ORANGE');
    categories.push(t('screeningCategoryWoundUlcer', language));
    reasons.push(t('screeningReasonDiabetesWound', language));
  }
  if (!symptoms.spreading && !symptoms.fever && !symptoms.bleeding && !symptoms.pus && symptoms.itching) {
    urgencies.push('GREEN');
    categories.push(t('screeningCategorySkinIrritation', language));
    reasons.push(t('screeningReasonMildItching', language));
  }
  if (symptoms.vulnerable && urgencies.includes('ORANGE')) {
    urgencies.push('RED');
    reasons.push(t('screeningReasonVulnerable', language));
  }
  if (patientAge < 5 && symptoms.fever && symptoms.spreading) {
    urgencies.push('RED');
    reasons.push(t('screeningReasonYoungChild', language));
  }

  const urgency = chooseUrgency(urgencies.length ? urgencies : ['YELLOW']);
  const category = categories.length ? categories[0] : t('screeningCategorySwellingInflammation', language);
  const certainty = urgency === 'GREEN' || urgency === 'YELLOW' ? t('certaintyModerate', language) : t('certaintyStrong', language);

  const explanation = urgency === 'RED'
    ? t('screeningExplanationEmergency', language)
    : urgency === 'ORANGE'
      ? t('screeningExplanationSameDay', language)
      : urgency === 'YELLOW'
        ? t('screeningExplanation24to48', language)
        : t('screeningExplanationRoutine', language);

  const nextAction = urgency === 'RED'
    ? t('screeningActionEmergency', language)
    : urgency === 'ORANGE'
      ? t('screeningActionSameDay', language)
      : urgency === 'YELLOW'
        ? t('screeningAction24to48', language)
        : t('screeningActionRoutine', language);

  const warningSigns = [
    t('screeningWarningBreathing', language),
    t('screeningWarningPainSwelling', language),
    t('screeningWarningFeverDischarge', language),
  ];
  // Map categories to illustrative possible condition names (examples only)
  const conditionSuggestions: Record<string, string[]> = {
    [t('screeningCategoryPossibleBacterialInfection', language)]: [t('screeningPossibleConditionBacterial', language)],
    [t('screeningCategoryWoundUlcer', language)]: [t('screeningPossibleConditionWound', language)],
    [t('screeningCategorySkinIrritation', language)]: [t('screeningPossibleConditionSkinIrritation', language)],
    [t('screeningCategorySwellingInflammation', language)]: [t('screeningPossibleConditionSwelling', language)],
    [t('screeningCategoryUnableToDetermine', language)]: [],
  };

  const possibleConditions = conditionSuggestions[category] ?? [];

  return {
    category,
    urgency,
    explanation,
    reasons: reasons.length ? reasons : [t('screeningReasonReviewed', language)],
    nextAction,
    warningSigns,
    certainty,
    possibleConditions,
  };
}
