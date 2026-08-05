import type { LanguageCode } from '../types/health';

type Translations = Record<string, Record<LanguageCode, string>>;

export const translations: Translations = {
  appName: {
    en: 'Aarogya Drishti AI',
    hi: 'आरोग्य दृष्टि एआई',
    mr: 'आरोग्य दृष्टि एआय',
  },
  tagline: {
    en: 'Photo Se Pehchaan, Samay Par Ilaaj',
    hi: 'फोटो से पहचान, समय पर इलाज',
    mr: 'फोटोने ओळखा, वेळीच उपचार',
  },
  welcome: {
    en: 'Understand visible symptoms. Reach the right care earlier.',
    hi: 'दृश्यमान लक्षण समझें। सही देखभाल जल्दी पायें।',
    mr: 'दृश्य लक्षण समजून घ्या. योग्य काळजी लवकर मिळवा.',
  },
  startScreening: {
    en: 'Start Health Screening',
    hi: 'स्वास्थ्य स्क्रीनिंग शुरू करें',
    mr: 'आरोग्य स्क्रीनिंग सुरू करा',
  },
  healthWorkerLogin: {
    en: 'Health Worker Login',
    hi: 'स्वास्थ्य कर्मी लॉगिन',
    mr: 'आरोग्य कर्मचाऱ्याचा लॉगिन',
  },
  patientMode: {
    en: 'I am a patient or family member',
    hi: 'मैं मरीज या परिवार का सदस्य हूं',
    mr: 'मी रुग्ण किंवा कुटुंबाचा सदस्य आहे',
  },
  workerMode: {
    en: 'I am a health worker',
    hi: 'मैं एक स्वास्थ्य कार्यकर्ता हूं',
    mr: 'मी आरोग्य कर्मचाऱ्य आहे',
  },
  next: {
    en: 'Next',
    hi: 'अगला',
    mr: 'पुढे',
  },
  back: {
    en: 'Back',
    hi: 'पीछे',
    mr: 'मागे',
  },
  submit: {
    en: 'Submit',
    hi: 'जमा करें',
    mr: 'सबमिट करा',
  },
  consentText: {
    en: 'I consent to use this app for preliminary screening and referral guidance.',
    hi: 'मैं प्राथमिक स्क्रीनिंग और रेफरल मार्गदर्शन के लिए इस ऐप का उपयोग करने के लिए सहमत हूं।',
    mr: 'मी प्राथमिक स्क्रीनिंग आणि रेफरल मार्गदर्शनासाठी हे ॲप वापरण्यास संमती देतो.',
  },
  privacyNotice: {
    en: 'This is an AI-assisted preliminary screening and not a confirmed medical diagnosis. Please consult a qualified healthcare professional.',
    hi: 'यह एक एआई-सहायक प्रारंभिक स्क्रीनिंग है और निश्चित चिकित्सा निदान नहीं है। कृपया एक योग्य स्वास्थ्य पेशेवर से परामर्श करें।',
    mr: 'हे एआय-सहाय्यक प्राथमिक स्क्रीनिंग आहे आणि निश्चित वैद्यकीय निदान नाही. कृपया पात्र आरोग्य व्यावसायिकांचा सल्ला घ्या.',
  },
  captureGuidance: {
    en: 'Use enough light, keep camera steady, show the affected area clearly, avoid including the face unless necessary.',
    hi: 'पर्याप्त रोशनी का उपयोग करें, कैमरा स्थिर रखें, प्रभावित क्षेत्र को स्पष्ट दिखाएँ, यदि आवश्यक न हो तो चेहरे को शामिल न करें।',
    mr: 'पुरेशी उजेड वापरा, कॅमेरा स्थिर ठेवा, प्रभावित भाग स्पष्ट दाखवा, गरज नसल्यास चेहरा टाळा.',
  },
};

export function t(key: string, lang: LanguageCode) {
  return translations[key]?.[lang] ?? translations[key]?.en ?? key;
}
