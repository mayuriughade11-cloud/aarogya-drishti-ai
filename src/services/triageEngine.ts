import type { ScreeningResult, SymptomAnswers, UrgencyLevel } from '../types/health';

function chooseUrgency(levels: UrgencyLevel[]) {
  if (levels.includes('RED')) return 'RED';
  if (levels.includes('ORANGE')) return 'ORANGE';
  if (levels.includes('YELLOW')) return 'YELLOW';
  return 'GREEN';
}

export function assessSymptoms(symptoms: SymptomAnswers, patientAge: number, imageValid: boolean): ScreeningResult {
  const reasons: string[] = [];
  const categories: string[] = [];
  const urgencies: UrgencyLevel[] = [];

  if (!imageValid) {
    return {
      category: 'Unable to determine from the image',
      urgency: 'UNKNOWN',
      explanation: 'The image quality is too poor for the prototype screening engine to make a reliable assessment.',
      reasons: ['Poor image quality', 'Please retake the image with better lighting and focus'],
      nextAction: 'Retake the photo and provide clear symptom details.',
      warningSigns: ['If symptoms worsen, seek immediate medical attention.'],
      certainty: 'Unable to assess',
      possibleConditions: [],
    };
  }

  if (symptoms.bleeding) {
    urgencies.push('RED');
    categories.push('Wound or ulcer');
    reasons.push('Active bleeding is a red-flag sign.');
  }
  if (symptoms.fever && symptoms.spreading && symptoms.pus) {
    urgencies.push('ORANGE');
    categories.push('Possible bacterial infection');
    reasons.push('Fever with spreading redness and pus suggests possible infection.');
  }
  if (symptoms.swelling && symptoms.painful && symptoms.fever) {
    urgencies.push('ORANGE');
    categories.push('Swelling or inflammation');
    reasons.push('Rapid swelling with pain and fever requires same-day consultation.');
  }
  if (symptoms.spreading && symptoms.itching) {
    urgencies.push('YELLOW');
    categories.push('Skin irritation or rash-like condition');
    reasons.push('Spreading rash with itching may need medical review soon.');
  }
  if (symptoms.pus || symptoms.smell) {
    urgencies.push('ORANGE');
    categories.push('Possible bacterial infection');
    reasons.push('Signs of pus or bad smell can point to infection.');
  }
  if (symptoms.duration === 'More than 2 weeks' && symptoms.diabetes) {
    urgencies.push('ORANGE');
    categories.push('Wound or ulcer');
    reasons.push('Non-healing wound in a person with diabetes needs urgent review.');
  }
  if (!symptoms.spreading && !symptoms.fever && !symptoms.bleeding && !symptoms.pus && symptoms.itching) {
    urgencies.push('GREEN');
    categories.push('Skin irritation or rash-like condition');
    reasons.push('Mild itching without fever or spread is typically lower urgency.');
  }
  if (symptoms.vulnerable && urgencies.includes('ORANGE')) {
    urgencies.push('RED');
    reasons.push('Vulnerable patient with urgent signs should seek emergency care.');
  }
  if (patientAge < 5 && symptoms.fever && symptoms.spreading) {
    urgencies.push('RED');
    reasons.push('Young child with spreading symptoms may need emergency attention.');
  }

  const urgency = chooseUrgency(urgencies.length ? urgencies : ['YELLOW']);
  const category = categories.length ? categories[0] : 'Swelling or inflammation';
  const certainty = urgency === 'GREEN' || urgency === 'YELLOW' ? 'Moderate' : 'Strong';

  const explanation = urgency === 'RED'
    ? 'Emergency care is recommended based on visible symptoms and reported signs.'
    : urgency === 'ORANGE'
      ? 'Same-day healthcare facility visit is recommended for further medical review.'
      : urgency === 'YELLOW'
        ? 'A medical consultation within 24–48 hours is recommended.'
        : 'A routine medical consultation is advised to review symptoms.';

  const nextAction = urgency === 'RED'
    ? 'Go to the nearest emergency facility immediately.'
    : urgency === 'ORANGE'
      ? 'Visit a healthcare centre today and ask for a referral if needed.'
      : urgency === 'YELLOW'
        ? 'Schedule a consultation within the next two days.'
        : 'Book a routine healthcare check-up at your local clinic.';

  const warningSigns = [
    'If breathing becomes difficult, seek immediate help.',
    'If pain or swelling worsens, visit a healthcare facility.',
    'If fever continues or discharge increases, return for follow-up.',
  ];
  // Map categories to illustrative possible condition names (examples only)
  const conditionSuggestions: Record<string, string[]> = {
    'Possible bacterial infection': ['Possible bacterial infection (e.g., cellulitis, infected wound)'],
    'Wound or ulcer': ['Wound or ulcer (e.g., laceration, chronic ulcer)'],
    'Skin irritation or rash-like condition': ['Irritation or dermatitis-like condition (e.g., contact dermatitis)'],
    'Fungal-infection-like condition': ['Possible fungal infection (e.g., tinea)'],
    'Burn-related injury': ['Burn injury'],
    'Swelling or inflammation': ['Swelling or inflammation (e.g., allergic or traumatic)'],
    'Suspicious skin lesion': ['Suspicious lesion (requires specialist review)'],
    'Unable to determine from the image': [],
  };

  const possibleConditions = conditionSuggestions[category] ?? [];

  return {
    category,
    urgency,
    explanation,
    reasons: reasons.length ? reasons : ['Symptoms have been reviewed by the prototype screening engine.'],
    nextAction,
    warningSigns,
    certainty,
    possibleConditions,
  };
}
