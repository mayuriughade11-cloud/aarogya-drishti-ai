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
  patientModeDescription: {
    en: 'Access screening and nearby referral support.',
    hi: 'स्क्रीनिंग और निकटवर्ती रेफरल समर्थन तक पहुंचें।',
    mr: 'स्क्रीनिंग आणि जवळील रेफरल समर्थनाची पहुँच मिळवा.',
  },
  workerModeDescription: {
    en: 'Track cases, manage referrals and monitor follow-up.',
    hi: 'मामलों का ट्रैक रखें, रेफरल प्रबंधित करें और फॉलो-अप monitore करें।',
    mr: 'प्रकरणे ट्रॅक करा, रेफरल व्यवस्थापित करा आणि फॉलो-अप मॉनिटर करा.',
  },
  chooseRoleTitle: {
    en: 'Choose your role',
    hi: 'अपनी भूमिका चुनें',
    mr: 'आपली भूमिका निवडा',
  },
  chooseRoleDescription: {
    en: 'Select the mode that best matches your use case.',
    hi: 'उस मोड का चयन करें जो आपके उपयोग के मामले से सबसे अधिक मेल खाता हो।',
    mr: 'आपल्या वापराच्या प्रकरणाशी जुळणारा मोड निवडा.',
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
  homeIntro: {
    en: 'AI-assisted preliminary health screening and referral support designed for rural communities.',
    hi: 'ग्रामीण समुदायों के लिए डिज़ाइन किया गया एआई-सहाय्यक प्रारंभिक स्वास्थ्य स्क्रीनिंग और रेफरल समर्थन।',
    mr: 'ग्रामीण समुदायांसाठी डिझाइन केलेले एआय-सहाय्यक प्राथमिक आरोग्य स्क्रीनिंग आणि रेफरल समर्थन।',
  },
  localLanguageSupport: {
    en: 'Local-language support',
    hi: 'स्थानीय भाषा समर्थन',
    mr: 'स्थानिक भाषा समर्थन',
  },
  privacyScreening: {
    en: 'Privacy-conscious screening',
    hi: 'गोपनीयता-चेतन स्क्रीनिंग',
    mr: 'गोपनीयता-जागरूक स्क्रीनिंग',
  },
  consultationRecommended: {
    en: 'Medical consultation recommended',
    hi: 'चिकित्सीय परामर्श की सिफ़ारिश की गई',
    mr: 'वैद्यकीय सल्ला सुचवला आहे',
  },
  lowBandwidth: {
    en: 'Low-bandwidth prototype design',
    hi: 'कम-बैंडविड्थ प्रोटोटाइप डिज़ाइन',
    mr: 'कम-बँडविड्थ प्रोटोटाइप डिझाइन',
  },
  homeStepCapture: {
    en: 'Capture the visible symptom',
    hi: 'दृश्यमान लक्षण कैप्चर करें',
    mr: 'दृश्यमान लक्षण कॅप्चर करा',
  },
  homeStepQuestions: {
    en: 'Answer simple questions',
    hi: 'सरल सवालों के जवाब दें',
    mr: 'सोप्या प्रश्नांची उत्तरे द्या',
  },
  homeStepCare: {
    en: 'Get urgency guidance and find nearby care',
    hi: 'तत्कालता मार्गदर्शन प्राप्त करें और निकटवर्ती देखभाल खोजें',
    mr: 'तातडीचा मार्गदर्शन मिळवा आणि जवळील काळजी शोधा',
  },
  patientDetailsTitle: {
    en: 'Patient details',
    hi: 'रोगी का विवरण',
    mr: 'रुग्ण तपशील',
  },
  patientDetailsDescription: {
    en: 'Only essential information is required to continue screening.',
    hi: 'स्क्रीनिंग जारी रखने के लिए केवल आवश्यक जानकारी की आवश्यकता है।',
    mr: 'स्क्रीनिंग सुरू ठेवण्यासाठी फक्त आवश्यक माहिती आवश्यक आहे.',
  },
  name: {
    en: 'Name',
    hi: 'नाम',
    mr: 'नाव',
  },
  age: {
    en: 'Age',
    hi: 'आयु',
    mr: 'वय',
  },
  gender: {
    en: 'Gender',
    hi: 'लिंग',
    mr: 'लिंग',
  },
  male: {
    en: 'Male',
    hi: 'पुरुष',
    mr: 'पुरुष',
  },
  female: {
    en: 'Female',
    hi: 'महिला',
    mr: 'महिला',
  },
  other: {
    en: 'Other',
    hi: 'अन्य',
    mr: 'इतर',
  },
  mobile: {
    en: 'Mobile number',
    hi: 'मोबाइल नंबर',
    mr: 'मोबाइल नंबर',
  },
  village: {
    en: 'Village',
    hi: 'गाँव',
    mr: 'गाव',
  },
  district: {
    en: 'District',
    hi: 'जिला',
    mr: 'जिल्हा',
  },
  pinCode: {
    en: 'PIN code',
    hi: 'पिन कोड',
    mr: 'पिन कोड',
  },
  existingCondition: {
    en: 'Existing condition',
    hi: 'मौजूदा स्थिति',
    mr: 'विद्यमान स्थिती',
  },
  conditionDiabetes: {
    en: 'Diabetes',
    hi: 'मधुमेह',
    mr: 'मधुमेह',
  },
  conditionHypertension: {
    en: 'Hypertension',
    hi: 'उच्च रक्तचाप',
    mr: 'उच्च रक्तदाब',
  },
  conditionAsthma: {
    en: 'Asthma',
    hi: 'दमा',
    mr: 'दम्य',
  },
  conditionNone: {
    en: 'None',
    hi: 'कोई नहीं',
    mr: 'काही नाही',
  },
  continue: {
    en: 'Continue',
    hi: 'जारी रखें',
    mr: 'सुरू ठेवा',
  },
  uploadTitle: {
    en: 'Capture or upload the symptom photo',
    hi: 'लक्षण फोटो कैप्चर या अपलोड करें',
    mr: 'लक्षणाची फोटो कॅप्चर किंवा अपलोड करा',
  },
  uploadDescription: {
    en: 'Use sufficient lighting, keep the camera steady, and show the affected area clearly.',
    hi: 'पर्याप्त रोशनी का उपयोग करें, कैमरा स्थिर रखें, और प्रभावित क्षेत्र को स्पष्ट दिखाएँ।',
    mr: 'पुरेशी उजेड वापरा, कॅमेरा स्थिर ठेवा आणि प्रभावित भाग स्पष्ट दाखवा.',
  },
  uploadInputLabel: {
    en: 'Upload from gallery or use camera',
    hi: 'गैलरी से अपलोड करें या कैमरा उपयोग करें',
    mr: 'गॅलरीतून अपलोड करा किंवा कॅमेरा वापरा',
  },
  uploadTips: {
    en: 'Photography guidance',
    hi: 'फोटोग्राफी मार्गदर्शन',
    mr: 'फोटोग्राफी मार्गदर्शन',
  },
  uploadTipLighting: {
    en: 'Use sufficient lighting.',
    hi: 'पर्याप्त रोशनी का उपयोग करें।',
    mr: 'पुरेशी उजेड वापरा.',
  },
  uploadTipSteady: {
    en: 'Keep camera steady.',
    hi: 'कैमरा स्थिर रखें।',
    mr: 'कॅमेरा स्थिर ठेवा.',
  },
  uploadTipFocus: {
    en: 'Focus on the affected area.',
    hi: 'प्रभावित क्षेत्र पर ध्यान केंद्रित करें।',
    mr: 'प्रभावित भागावर लक्ष केंद्रित करा.',
  },
  uploadTipFace: {
    en: 'Avoid including the patient’s face unless needed.',
    hi: 'जर आवश्यक न हो तो रोगी का चेहरा शामिल न करें।',
    mr: 'गरज नसल्यास रुग्णाचे चेहरे समाविष्ट करू नका.',
  },
  imageReview: {
    en: 'Image review',
    hi: 'छवि समीक्षा',
    mr: 'छायाचित्र पुनरावलोकन',
  },
  retake: {
    en: 'Retake',
    hi: 'फिर से लें',
    mr: 'पुन्हा घ्या',
  },
  noPhotoSelected: {
    en: 'No photo selected yet',
    hi: 'अभी तक कोई फोटो चयनित नहीं',
    mr: 'अद्याप कोणतीही फोटो निवडलेली नाही',
  },
  chooseImage: {
    en: 'Choose an image to continue screening.',
    hi: 'स्क्रीनिंग जारी रखने के लिए एक छवि चुनें।',
    mr: 'स्क्रीनिंग सुरू ठेवण्यासाठी छायाचित्र निवडा.',
  },
  duration: {
    en: 'Duration',
    hi: 'अवधि',
    mr: 'कालावधी',
  },
  symptoms: {
    en: 'Symptoms',
    hi: 'लक्षण',
    mr: 'लक्षणे',
  },
  riskFactors: {
    en: 'Risk factors',
    hi: 'जोखिम कारक',
    mr: 'जोखिम घटक',
  },
  symptomQuestionsTitle: {
    en: 'Symptom questions',
    hi: 'लक्षण प्रश्न',
    mr: 'लक्षणाचे प्रश्न',
  },
  symptomQuestionsDescription: {
    en: 'Answer the questions step by step to help the screening engine.',
    hi: 'स्क्रीनिंग इंजन की मदद के लिए चरण दर चरण प्रश्नों के उत्तर दें।',
    mr: 'स्क्रीनिंग इंजिनाला मदत करण्यासाठी चरणबद्ध पद्धतीने प्रश्नांची उत्तरे द्या.',
  },
  symptomLocationQuestion: {
    en: 'Where is the symptom located?',
    hi: 'लक्षण कहाँ स्थित है?',
    mr: 'लक्षण कुठे स्थित आहे?',
  },
  symptomLocationPlaceholder: {
    en: 'Arm, leg, face, chest',
    hi: 'बाहु, पैर, चेहरा, छाती',
    mr: 'बाहू, पाय, चेहरा, छाती',
  },
  symptomLocationRequired: {
    en: 'Please enter the symptom location.',
    hi: 'कृपया लक्षण स्थान दर्ज करें।',
    mr: 'कृपया लक्षणाचे स्थान प्रविष्ट करा.',
  },
  durationLessThanOneDay: {
    en: 'Less than 1 day',
    hi: '1 दिन से कम',
    mr: '1 दिवसापेक्षा कमी',
  },
  duration1To3Days: {
    en: '1–3 days',
    hi: '1–3 दिन',
    mr: '1–3 दिवस',
  },
  durationMoreThan1Week: {
    en: 'More than 1 week',
    hi: '1 सप्ताह से अधिक',
    mr: '1 आठवड्यापेक्षा जास्त',
  },
  durationMoreThan2Weeks: {
    en: 'More than 2 weeks',
    hi: '2 सप्ताह से अधिक',
    mr: '2 आठवड्यापेक्षा जास्त',
  },
  symptomPainful: {
    en: 'Is it painful?',
    hi: 'क्या यह दर्दनाक है?',
    mr: 'हे वेदनादायक आहे का?',
  },
  symptomItching: {
    en: 'Is it itching?',
    hi: 'क्या यह खुजली हो रही है?',
    mr: 'हे खाजरी आहे का?',
  },
  symptomSpreading: {
    en: 'Is it spreading?',
    hi: 'क्या यह फैल रहा है?',
    mr: 'हे पसरत आहे का?',
  },
  symptomSwelling: {
    en: 'Is there swelling?',
    hi: 'क्या सूजन है?',
    mr: 'सूज आहे का?',
  },
  symptomFever: {
    en: 'Is there fever?',
    hi: 'क्या बुखार है?',
    mr: 'ताप आहे का?',
  },
  symptomBleeding: {
    en: 'Is there bleeding?',
    hi: 'क्या खून है?',
    mr: 'रक्तस्राव आहे का?',
  },
  symptomPus: {
    en: 'Is there pus or discharge?',
    hi: 'क्या पसीना या निस्सरण है?',
    mr: 'मवाद किंवा स्राव आहे का?',
  },
  symptomSmell: {
    en: 'Is there a bad smell?',
    hi: 'क्या बदबू है?',
    mr: 'वाईटर वास आहे का?',
  },
  symptomDiabetes: {
    en: 'Does the patient have diabetes?',
    hi: 'क्या रोगी को मधुमेह है?',
    mr: 'रुग्णाला मधुमेह आहे का?',
  },
  symptomVulnerable: {
    en: 'Is the patient a child, pregnant woman, elderly person, or immunocompromised?',
    hi: 'क्या रोगी बच्चा, गर्भवती महिला, बुज़ुर्ग व्यक्ति, या प्रतिरक्षा-क्षीण है?',
    mr: 'रुग्ण बालक, गर्भवती महिला, वृद्ध व्यक्ती, किंवा रोगप्रतिकारक क्षमता कमी असलेला आहे का?',
  },
  processingTitle: {
    en: 'Processing your screening',
    hi: 'आपकी स्क्रीनिंग प्रसंस्करण हो रही है',
    mr: 'तुमची स्क्रीनिंग प्रक्रियेत आहे',
  },
  processingDescription: {
    en: 'The prototype screening engine is reviewing the symptom details and preparing your referral guidance.',
    hi: 'प्रोटोटाइप स्क्रीनिंग इंजन लक्षण विवरण की समीक्षा कर रहा है और आपके रेफरल मार्गदर्शन की तैयारी कर रहा है।',
    mr: 'प्रोटोटाइप स्क्रीनिंग इंजिन लक्षण तपशीलांचे पुनरावलोकन करत आहे आणि तुमचे रेफरल मार्गदर्शन तयार करत आहे.',
  },
  resultTitle: {
    en: 'Prototype screening result',
    hi: 'प्रोटोटाइप स्क्रीनिंग परिणाम',
    mr: 'प्रोटोटाइप स्क्रीनिंग परिणाम',
  },
  certainty: {
    en: 'Screening certainty',
    hi: 'स्क्रीनिंग निश्चितता',
    mr: 'स्क्रीनिंग निश्चितता',
  },
  certaintyLimited: {
    en: 'Limited',
    hi: 'सीमित',
    mr: 'मर्यादित',
  },
  certaintyModerate: {
    en: 'Moderate',
    hi: 'मध्यम',
    mr: 'मध्यम',
  },
  certaintyStrong: {
    en: 'Strong',
    hi: 'मज़बूत',
    mr: 'मजबूत',
  },
  certaintyUnableToAssess: {
    en: 'Unable to assess',
    hi: 'मूल्यांकन करने में असमर्थ',
    mr: 'मूल्यांकन करता येता नाही',
  },
  explanation: {
    en: 'Explanation',
    hi: 'व्याख्या',
    mr: 'स्पष्टीकरण',
  },
  possibleConditions: {
    en: 'Possible condition (examples)',
    hi: 'संभावित स्थिति (उदाहरण)',
    mr: 'संभाव्य स्थिती (उदाहरणे)',
  },
  nextAction: {
    en: 'Recommended next action',
    hi: 'अनुशंसित अगला कदम',
    mr: 'शिफारस केलेला पुढील उपाय',
  },
  warningSigns: {
    en: 'Warning signs',
    hi: 'चेतावनी संकेत',
    mr: 'चेतावनी संकेत',
  },
  screeningCategoryUnableToDetermine: {
    en: 'Unable to determine from the image',
    hi: 'छवि से निर्धारित नहीं किया जा सकता',
    mr: 'छायाचित्रावरून निश्चित करता येत नाही',
  },
  screeningCategoryWoundUlcer: {
    en: 'Wound or ulcer',
    hi: 'घाव या अल्सर',
    mr: 'जखम किंवा अल्सर',
  },
  screeningCategoryPossibleBacterialInfection: {
    en: 'Possible bacterial infection',
    hi: 'संभावित बैक्टीरियल संक्रमण',
    mr: 'संभाव्य बॅक्टेरियल संसर्ग',
  },
  screeningCategorySkinIrritation: {
    en: 'Skin irritation or rash-like condition',
    hi: 'त्वचा जलन या दाने जैसी स्थिति',
    mr: 'त्वचा जळजळ किंवा दानेसारखी स्थिती',
  },
  screeningCategorySwellingInflammation: {
    en: 'Swelling or inflammation',
    hi: 'सूजन या सूजन',
    mr: 'सूज किंवा जळजळ',
  },
  screeningImagePoor: {
    en: 'The image quality is too poor for the prototype screening engine to make a reliable assessment.',
    hi: 'छवि गुणवत्ता इतनी खराब है कि प्रोटोटाइप स्क्रीनिंग इंजन विश्वसनीय मूल्यांकन नहीं कर सकता।',
    mr: 'छायाचित्राची गुणवत्ता इतकी खराब आहे की प्रोटोटाइप स्क्रीनिंग इंजिन विश्वासार्ह मूल्यमापन करू शकत नाही.',
  },
  screeningReasonPoorImageQuality: {
    en: 'Poor image quality',
    hi: 'खराब छवि गुणवत्ता',
    mr: 'खराब छायाचित्र गुणवत्ता',
  },
  screeningReasonRetakeImage: {
    en: 'Please retake the image with better lighting and focus',
    hi: 'कृपया बेहतर रोशनी और फोकस के साथ छवि फिर से लें',
    mr: 'कृपया चांगल्या उजेडात आणि केंद्रितपणे छायाचित्र पुन्हा घ्या',
  },
  screeningReasonBleeding: {
    en: 'Active bleeding is a red-flag sign.',
    hi: 'सक्रिय रक्तस्राव एक लाल झंडा संकेत है।',
    mr: 'सक्रिय रक्तस्त्राव हा लाल-ध्वज संकेत आहे.',
  },
  screeningReasonBacterialInfection: {
    en: 'Fever with spreading redness and pus suggests possible infection.',
    hi: 'फैलती लालिमा और पसीने के साथ बुखार संभावित संक्रमण का संकेत देता है।',
    mr: 'फैलणारा लालपणा आणि pus सह ताप संभाव्य संसर्ग दर्शवतो.',
  },
  screeningReasonSwellingInflammation: {
    en: 'Rapid swelling with pain and fever requires same-day consultation.',
    hi: 'दर्द और बुखार के साथ तेजी से सूजन के लिए उसी दिन परामर्श की आवश्यकता होती है।',
    mr: 'दुख आणि तापासह वेगाने सूज होणे यासाठी त्याच दिवशी सल्ला आवश्यक आहे.',
  },
  screeningReasonRashItching: {
    en: 'Spreading rash with itching may need medical review soon.',
    hi: 'खुजली के साथ फैलता हुआ दाना जल्दी चिकित्सा समीक्षा की आवश्यकता हो सकती है।',
    mr: 'खाज सुटत असताना पसरत असलेले दाग लवकर वैद्यकीय पुनरावलोकन आवश्यक असू शकते.',
  },
  screeningReasonPusSmell: {
    en: 'Signs of pus or bad smell can point to infection.',
    hi: 'पीप या खराब गंध के संकेत संक्रमण की ओर इशारा कर सकते हैं।',
    mr: 'pus किंवा वाईट वासाच्या लक्षणांमुळे संसर्गाची शक्यता असते.',
  },
  screeningReasonDiabetesWound: {
    en: 'Non-healing wound in a person with diabetes needs urgent review.',
    hi: 'मधुमेह वाले व्यक्ति में नीरस घाव का त्वरित पुनर्मूल्यांकन आवश्यक है।',
    mr: 'मधुमेह असलेल्या व्यक्तीतील बरा न होणारी जखम तातडीने पुनरावलोकनाची गरज आहे.',
  },
  screeningReasonMildItching: {
    en: 'Mild itching without fever or spread is typically lower urgency.',
    hi: 'बुखार या फैलाव के बिना हल्की खुजली आमतौर पर कम तीव्रता होती है।',
    mr: 'ताप किंवा पसरत नसल्यानं सौम्य खाजकसाही कमी तातडीचा असतो.',
  },
  screeningReasonVulnerable: {
    en: 'Vulnerable patient with urgent signs should seek emergency care.',
    hi: 'आपातकालीन संकेतों वाले कमजोर रोगी को आपातकालीन देखभाल लेनी चाहिए।',
    mr: 'तातडीच्या लक्षणांसह असुरक्षित रुग्णाने आपत्कालीन उपचार घेणे आवश्यक आहे.',
  },
  screeningReasonYoungChild: {
    en: 'Young child with spreading symptoms may need emergency attention.',
    hi: 'फैलते लक्षणों वाले छोटे बच्चे को आपातकालीन ध्यान की आवश्यकता हो सकती है।',
    mr: 'पसरणाऱ्या लक्षणांसह लहान मुलाला आपत्कालीन लक्ष देणे आवश्यक असू शकते.',
  },
  screeningReasonReviewed: {
    en: 'Symptoms have been reviewed by the prototype screening engine.',
    hi: 'लक्षणों की समीक्षा प्रोटोटाइप स्क्रीनिंग इंजन द्वारा की गई है।',
    mr: 'लक्षणांचे पुनरावलोकन प्रोटोटाइप स्क्रीनिंग इंजिनने केले आहे.',
  },
  screeningExplanationEmergency: {
    en: 'Emergency care is recommended based on visible symptoms and reported signs.',
    hi: 'दृश्यमान लक्षणों और रिपोर्ट किए गए संकेतों के आधार पर आपातकालीन देखभाल की सिफारिश की जाती है।',
    mr: 'दृश्यमान लक्षण आणि नोंदवलेल्या संकेतांच्या आधारे आपत्कालीन काळजी सुचवली जाते.',
  },
  screeningExplanationSameDay: {
    en: 'Same-day healthcare facility visit is recommended for further medical review.',
    hi: 'अतिरिक्त चिकित्सा समीक्षा के लिए उसी दिन स्वास्थ्य सुविधाओं का दौरा करने की सिफारिश की जाती है।',
    mr: 'अधिक वैद्यकीय पुनरावलोकनासाठी त्याच दिवशी आरोग्य सुविधेवर जाण्याची शिफारस केली जाते.',
  },
  screeningExplanation24to48: {
    en: 'A medical consultation within 24–48 hours is recommended.',
    hi: '24–48 घंटों के भीतर चिकित्सा परामर्श की सिफारिश की जाती है।',
    mr: '24–48 तासांत वैद्यकीय सल्ला देण्याची शिफारस केली जाते.',
  },
  screeningExplanationRoutine: {
    en: 'A routine medical consultation is advised to review symptoms.',
    hi: 'लक्षणों की समीक्षा के लिए नियमित चिकित्सा परामर्श की सलाह दी जाती है।',
    mr: 'लक्षणांचे पुनरावलोकन करण्यासाठी नियमित वैद्यकीय सल्ला दिला जातो.',
  },
  screeningActionEmergency: {
    en: 'Go to the nearest emergency facility immediately.',
    hi: 'तुरंत निकटतम आपातकालीन सुविधा पर जाएं।',
    mr: 'त्वरित सर्वात जवळच्या आपत्कालीन सुविधेवर जा.',
  },
  screeningActionSameDay: {
    en: 'Visit a healthcare centre today and ask for a referral if needed.',
    hi: 'आज स्वास्थ्य केंद्र पर जाएं और यदि आवश्यक हो तो रेफरल के लिए पूछें।',
    mr: 'आज आरोग्य केंद्राला जा आणि गरज असल्यास रेफरल मागा.',
  },
  screeningAction24to48: {
    en: 'Schedule a consultation within the next two days.',
    hi: 'अगले दो दिनों के भीतर परामर्श शेड्यूल करें।',
    mr: 'पुढील दोन दिवसांत सल्ला शेड्यूल करा.',
  },
  screeningActionRoutine: {
    en: 'Book a routine healthcare check-up at your local clinic.',
    hi: 'अपने स्थानीय क्लिनिक में एक नियमित स्वास्थ्य जांच बुक करें।',
    mr: 'आपल्या स्थानिक क्लिनिकमध्ये नियमित आरोग्य तपासणी बुक करा.',
  },
  screeningActionRetakePhoto: {
    en: 'Retake the photo and provide clear symptom details.',
    hi: 'फोटो फिर से लें और स्पष्ट लक्षण विवरण दें।',
    mr: 'फोटो पुन्हा घ्या आणि स्पष्ट लक्षण तपशील द्या.',
  },
  screeningWarningBreathing: {
    en: 'If breathing becomes difficult, seek immediate help.',
    hi: 'यदि साँस लेना कठिन हो जाए, तो तुरंत मदद लें।',
    mr: 'श्वास घेणे कठीण झाल्यास त्वरित मदत घ्या.',
  },
  screeningWarningPainSwelling: {
    en: 'If pain or swelling worsens, visit a healthcare facility.',
    hi: 'यदि दर्द या सूजन बढ़ जाए, तो स्वास्थ्य सुविधा पर जाएं।',
    mr: 'दुख किंवा सूज वाढली तर आरोग्य सुविधेवर जा.',
  },
  screeningWarningFeverDischarge: {
    en: 'If fever continues or discharge increases, return for follow-up.',
    hi: 'यदि बुखार जारी रहता है या निर्वहन बढ़ता है, तो फॉलो-अप के लिए लौटें।',
    mr: 'ताप सुरू राहिला किंवा स्राव वाढला तर फॉलो-अपसाठी परत या.',
  },
  screeningWarningWorsen: {
    en: 'If symptoms worsen, seek immediate medical attention.',
    hi: 'यदि लक्षण बिगड़ जाएं, तो तुरंत चिकित्सा सहायता लें।',
    mr: 'लक्षणे वाढली तर त्वरित वैद्यकीय मदत घ्या.',
  },
  screeningPossibleConditionBacterial: {
    en: 'Possible bacterial infection (e.g., cellulitis, infected wound)',
    hi: 'संभावित बैक्टीरियल संक्रमण (उदा., सेलुलिटिस, संक्रमित घाव)',
    mr: 'संभाव्य बॅक्टेरियल संसर्ग (उदा., सेल्युलिटिस, संसर्गित जखम)',
  },
  screeningPossibleConditionWound: {
    en: 'Wound or ulcer (e.g., laceration, chronic ulcer)',
    hi: 'घाव या अल्सर (उदा., कट, क्रोनिक अल्सर)',
    mr: 'जखम किंवा अल्सर (उदा., फाड, दीर्घकाळीन अल्सर)',
  },
  screeningPossibleConditionSkinIrritation: {
    en: 'Irritation or dermatitis-like condition (e.g., contact dermatitis)',
    hi: 'जलन या डर्मेटाइटिस जैसी स्थिति (उदा., संपर्क डर्मेटाइटिस)',
    mr: 'जळजळ किंवा डर्माटायटिससारखी स्थिती (उदा., संपर्क डर्माटायटिस)',
  },
  screeningPossibleConditionSwelling: {
    en: 'Swelling or inflammation (e.g., allergic or traumatic)',
    hi: 'सूजन या सूजन (उदा., एलर्जी या आघातजन्य)',
    mr: 'सूज किंवा जळजळ (उदा., अॅलर्जी किंवा आघातजन्य)',
  },
  findFacility: {
    en: 'Find facility',
    hi: 'संस्थान खोजें',
    mr: 'सुविधा शोधा',
  },
  bookAppointment: {
    en: 'Book appointment',
    hi: 'अपॉइंटमेंट बुक करें',
    mr: 'अपॉइंटमेंट बुक करा',
  },
  followUp: {
    en: 'Follow-up',
    hi: 'फॉलो-अप',
    mr: 'फॉलो-अप',
  },
  important: {
    en: 'Important',
    hi: 'महत्वपूर्ण',
    mr: 'महत्त्वाचे',
  },
  routineConsultation: {
    en: 'Routine consultation',
    hi: 'नियमित परामर्श',
    mr: 'नियमित सल्ला',
  },
  consultation24to48: {
    en: '24–48 hour consultation',
    hi: '24–48 घंटों का परामर्श',
    mr: '24–48 तासांत सल्ला',
  },
  sameDayVisit: {
    en: 'Same-day visit',
    hi: 'उसी दिन यात्रा',
    mr: 'त्याच दिवशी भेट',
  },
  emergencyAttention: {
    en: 'Emergency attention',
    hi: 'आपातकालीन ध्यान',
    mr: 'आपत्कालीन लक्ष',
  },
  unableToAssess: {
    en: 'Unable to assess',
    hi: 'मूल्यांकन करने में असमर्थ',
    mr: 'मूल्यांकन करता येता नाही',
  },
  facilitiesTitle: {
    en: 'Nearby healthcare facilities',
    hi: 'आस-पास के स्वास्थ्य सुविधाएँ',
    mr: 'जवळील आरोग्य सुविधा',
  },
  facilitiesDescription: {
    en: 'Use your current location or search by village, district, or PIN code.',
    hi: 'अपने वर्तमान स्थान का उपयोग करें या गाँव, जिले या पिन कोड से खोजें।',
    mr: 'तुमच्या सध्याच्या स्थानाचा उपयोग करा किंवा गाव, जिल्हा किंवा पिन कोडाने शोधा.',
  },
  searchPlaceholder: {
    en: 'Search village, district, PIN',
    hi: 'गाँव, जिला, पिन खोजें',
    mr: 'गाव, जिल्हा, पिन शोधा',
  },
  allFacilityTypes: {
    en: 'All facility types',
    hi: 'सभी सुविधा प्रकार',
    mr: 'सर्व सुविधा प्रकार',
  },
  locationStatus: {
    en: 'Location status',
    hi: 'स्थान की स्थिति',
    mr: 'स्थान स्थिती',
  },
  facilitiesFound: {
    en: 'Facilities found',
    hi: 'सुविधाएँ मिलीं',
    mr: 'सुविधा सापडल्या',
  },
  distance: {
    en: 'Distance',
    hi: 'दूरी',
    mr: 'अंतर',
  },
  bookVisit: {
    en: 'Book visit',
    hi: 'भेंट बुक करें',
    mr: 'भेट बुक करा',
  },
  call: {
    en: 'Call',
    hi: 'कॉल',
    mr: 'कॉल',
  },
  resetFilters: {
    en: 'Reset filters',
    hi: 'फ़िल्टर रीसेट करें',
    mr: 'फिल्टर रीसेट करा',
  },
  note: {
    en: 'Note',
    hi: 'नोट',
    mr: 'नोट',
  },
  appointmentTitle: {
    en: 'Book a facility visit',
    hi: 'संस्थान यात्रा बुक करें',
    mr: 'सुविधा भेट बुक करा',
  },
  appointmentDescription: {
    en: 'Confirm a location, date, and time for the referral visit.',
    hi: 'रेफरल यात्रा के लिए स्थान, तारीख और समय की पुष्टि करें।',
    mr: 'रेफरल भेटीसाठी स्थान, तारीख आणि वेळ निश्चित करा.',
  },
  selectFacility: {
    en: 'Select facility',
    hi: 'संस्थान चुनें',
    mr: 'सुविधा निवडा',
  },
  selectDate: {
    en: 'Select date',
    hi: 'तारीख चुनें',
    mr: 'तारीख निवडा',
  },
  timeSlot: {
    en: 'Time slot',
    hi: 'समय स्लॉट',
    mr: 'वेळ स्लॉट',
  },
  facilityDetails: {
    en: 'Facility details',
    hi: 'संस्थान विवरण',
    mr: 'सुविधेचा तपशील',
  },
  phone: {
    en: 'Phone',
    hi: 'फोन',
    mr: 'फोन',
  },
  timings: {
    en: 'Timings',
    hi: 'समय',
    mr: 'वेळ',
  },
  confirmAppointment: {
    en: 'Confirm appointment',
    hi: 'अपॉइंटमेंट की पुष्टि करें',
    mr: 'अपॉइंटमेंट पुष्टी करा',
  },
  followTitle: {
    en: 'Follow-up report',
    hi: 'फॉलो-अप रिपोर्ट',
    mr: 'फॉलो-अप अहवाल',
  },
  followDescription: {
    en: 'Let us know whether the patient visited the facility and how the condition changed.',
    hi: 'हमें बताएं कि क्या रोगी नेfacilityvisited किया और स्थिति कैसे बदल गई।',
    mr: 'रुग्णाने सुविधा भेट दिली की नाही आणि स्थिती कशी बदलली हे आम्हाला सांगा.',
  },
  additionalNotes: {
    en: 'Additional notes',
    hi: 'अतिरिक्त नोट्स',
    mr: 'अतिरिक्त नोट्स',
  },
  notesPlaceholder: {
    en: 'Write any updates for the health worker.',
    hi: 'स्वास्थ्य कर्मी के लिए कोई अपडेट लिखें।',
    mr: 'आरोग्य कर्मचाऱ्यासाठी कोणतेही अपडेट लिहा.',
  },
  worsenedWarning: {
    en: 'If the condition has worsened, seek immediate medical attention and inform a health worker right away.',
    hi: 'यदि स्थिति बिगड़ गई है, तो तुरंत चिकित्सा ध्यान प्राप्त करें और तुरंत एक स्वास्थ्य कर्मी को सूचित करें।',
    mr: 'स्थिती बिघडल्यास तात्काळ वैद्यकीय मदत घ्या आणि लगेच आरोग्य कर्मचाऱ्याला कळवा.',
  },
  savedSuccess: {
    en: 'Follow-up record saved successfully.',
    hi: 'फॉलो-अप रिकॉर्ड सफलतापूर्वक सहेजा गया।',
    mr: 'फॉलो-अप रेकॉर्ड यशस्वीपणे जतन झाला.',
  },
  saveFollowUp: {
    en: 'Save follow-up',
    hi: 'फॉलो-अप सहेजें',
    mr: 'फॉलो-अप जतन करा',
  },
  referralTitle: {
    en: 'Referral summary',
    hi: 'रेफरल सारांश',
    mr: 'रेफरल सारांश',
  },
  referralSuccess: {
    en: 'Appointment confirmed',
    hi: 'अपॉइंटमेंट की पुष्टि हो गई',
    mr: 'अपॉइंटमेंट confirmed',
  },
  appointmentId: {
    en: 'Appointment ID',
    hi: 'अपॉइंटमेंट आईडी',
    mr: 'अपॉइंटमेंट आयडी',
  },
  facility: {
    en: 'Facility',
    hi: 'संस्थान',
    mr: 'सुविधा',
  },
  dateTime: {
    en: 'Date & time',
    hi: 'तारीख और समय',
    mr: 'तारीख आणि वेळ',
  },
  screeningUrgency: {
    en: 'Screening urgency',
    hi: 'स्क्रीनिंग तत्परता',
    mr: 'स्क्रीनिंग तातडी',
  },
  shareReferral: {
    en: 'Share referral with health worker',
    hi: 'स्वास्थ्य कर्मी के साथ रेफरल साझा करें',
    mr: 'आरोग्य कर्मचाऱ्याबरोबर रेफरल शेअर करा',
  },
  referralCard: {
    en: 'Referral card',
    hi: 'रेफरल कार्ड',
    mr: 'रेफरल कार्ड',
  },
  referralCardText: {
    en: 'Show this summary at the healthcare facility to help staff prepare for the case.',
    hi: 'कर्मियों को मामले की तैयारी में मदद करने के लिए इस सारांश को स्वास्थ्य सुविधा पर दिखाएँ।',
    mr: 'कर्मचाऱ्यांना प्रकरणाची तयारी करण्यात मदत करण्यासाठी या सारांशाला आरोग्य सुविधेत दाखवा.',
  },
  privacyTitle: {
    en: 'Privacy and safety',
    hi: 'गोपनीयता और सुरक्षा',
    mr: 'गोपनीयता आणि सुरक्षितता',
  },
  privacyBody1: {
    en: 'This app does not share images or personal data externally. Patient details remain on the local device.',
    hi: 'यह ऐप छवियों या व्यक्तिगत डेटा को बाहरी रूप से साझा नहीं करता है। रोगी विवरण स्थानीय डिवाइस पर बने रहते हैं।',
    mr: 'हे ॲप छायाचित्रे किंवा वैयक्तिक माहिती बाहेरीलपणे शेअर करत नाही. रुग्णाचे तपशील स्थानिक डिव्हाइसवर राहतात.',
  },
  privacyBody2: {
    en: 'Images are only used to support the prototype screening engine and are not transmitted to any server.',
    hi: 'छवियों का उपयोग केवल प्रोटोटाइप स्क्रीनिंग इंजन का समर्थन करने के लिए किया जाता है और उन्हें किसी सर्वर पर प्रेषित नहीं किया जाता है।',
    mr: 'छायाचित्रे फक्त प्रोटोटाइप स्क्रीनिंग इंजिनाला मदत करण्यासाठी वापरली जातात आणि कोणत्याही सर्वरवर पाठविली जात नाहीत.',
  },
  privacyBody3: {
    en: 'Always consult a qualified healthcare professional. This is not a confirmed medical diagnosis.',
    hi: 'हमेशा एक योग्य स्वास्थ्य पेशेवर से परामर्श करें। यह एक पुष्टि हुई चिकित्सा निदान नहीं है।',
    mr: 'नेहमी पात्र आरोग्य व्यावसायिकांचा सल्ला घ्या. हे निश्चित वैद्यकीय निदान नाही.',
  },
  workerLoginTitle: {
    en: 'Health worker login',
    hi: 'स्वास्थ्य कर्मी लॉगिन',
    mr: 'आरोग्य कर्मचाऱ्याचा लॉगिन',
  },
  workerLoginDescription: {
    en: 'Enter a name to access the worker dashboard for this prototype.',
    hi: 'इस प्रोटोटाइप के लिए कार्यकर्ता डैशबोर्ड तक पहुंचने के लिए एक नाम दर्ज करें।',
    mr: 'या प्रोटोटाइपसाठी वर्कर डॅशबोर्डमध्ये प्रवेश करण्यासाठी नाव प्रविष्ट करा.',
  },
  facilityLabel: {
    en: 'Facility',
    hi: 'संस्थान',
    mr: 'सुविधा',
  },
  dashboardTotal: {
    en: 'Total screenings',
    hi: 'कुल स्क्रीनिंग',
    mr: 'एकूण स्क्रीनिंग',
  },
  dashboardEmergency: {
    en: 'Emergency cases',
    hi: 'आपातकालीन मामले',
    mr: 'आपत्कालीन प्रकरणे',
  },
  dashboardUrgent: {
    en: 'Same-day referrals',
    hi: 'उसी दिन रेफरल',
    mr: 'त्याच दिवशी रेफरल',
  },
  dashboardFollowUp: {
    en: 'Follow-ups required',
    hi: 'फॉलो-अप आवश्यक',
    mr: 'फॉलो-अप आवश्यक',
  },
  dashboardCasesUrgency: {
    en: 'Cases by urgency',
    hi: 'तत्परता के अनुसार मामले',
    mr: 'तातडीनुसार प्रकरणे',
  },
  dashboardCasesVillage: {
    en: 'Cases by village',
    hi: 'गाँव के अनुसार मामले',
    mr: 'गावानुसार प्रकरणे',
  },
  dashboardRecent: {
    en: 'Recent patient cases',
    hi: 'हाल के रोगी मामले',
    mr: 'अलीकडील रुग्ण प्रकरणे',
  },
  dashboardSearch: {
    en: 'Search by name or village',
    hi: 'नाम या गाँव से खोजें',
    mr: 'नाव किंवा गावाने शोधा',
  },
  dashboardPatient: {
    en: 'Patient',
    hi: 'रोगी',
    mr: 'रुग्ण',
  },
  dashboardAge: {
    en: 'Age',
    hi: 'आयु',
    mr: 'वय',
  },
  dashboardVillage: {
    en: 'Village',
    hi: 'गाँव',
    mr: 'गाव',
  },
  dashboardCategory: {
    en: 'Category',
    hi: 'श्रेणी',
    mr: 'श्रेणी',
  },
  dashboardUrgency: {
    en: 'Urgency',
    hi: 'तातडी',
    mr: 'तातडी',
  },
  dashboardAppointment: {
    en: 'Appointment',
    hi: 'अपॉइंटमेंट',
    mr: 'अपॉइंटमेंट',
  },
  dashboardFollowLabel: {
    en: 'Follow-up',
    hi: 'फॉलो-अप',
    mr: 'फॉलो-अप',
  },
  dashboardAction: {
    en: 'Action',
    hi: 'कार्रवाई',
    mr: 'कृती',
  },
  dashboardView: {
    en: 'View',
    hi: 'देखें',
    mr: 'पहा',
  },
  dashboardNoCases: {
    en: 'No cases match the search.',
    hi: 'खोज से कोई मामला मेल नहीं खाता।',
    mr: 'शोधाशी कोणतेही प्रकरण जुळत नाही.',
  },
  confirmed: {
    en: 'Confirmed',
    hi: 'पुष्टि की गई',
    mr: 'पुष्टी केले',
  },
  pending: {
    en: 'Pending',
    hi: 'लंबित',
    mr: 'प्रलंबित',
  },
  none: {
    en: 'None',
    hi: 'कोई नहीं',
    mr: 'काही नाही',
  },
  dashboardBack: {
    en: 'Back to dashboard',
    hi: 'डैशबोर्ड पर वापस',
    mr: 'डॅशबोर्डवर परत',
  },
  casePatient: {
    en: 'Patient case',
    hi: 'रोगी मामला',
    mr: 'रुग्ण प्रकरण',
  },
  caseId: {
    en: 'Case ID',
    hi: 'केस आईडी',
    mr: 'केस आयडी',
  },
  createdOn: {
    en: 'Created on',
    hi: 'पर बनाया गया',
    mr: 'यावर तयार केले',
  },
  screeningSummary: {
    en: 'Screening summary',
    hi: 'स्क्रीनिंग सारांश',
    mr: 'स्क्रीनिंग सारांश',
  },
  category: {
    en: 'Category',
    hi: 'श्रेणी',
    mr: 'श्रेणी',
  },
  urgency: {
    en: 'Urgency',
    hi: 'तातडी',
    mr: 'तातडी',
  },
  appointment: {
    en: 'Appointment',
    hi: 'अपॉइंटमेंट',
    mr: 'अपॉइंटमेंट',
  },
  noAppointment: {
    en: 'No appointment has been confirmed yet.',
    hi: 'अभी तक कोई अपॉइंटमेंट पुष्टि नहीं हुई है।',
    mr: 'अद्याप कोणतेही अपॉइंटमेंट पुष्टी झालेले नाही.',
  },
  patientDetailsCard: {
    en: 'Patient details',
    hi: 'रोगी विवरण',
    mr: 'रुग्ण तपशील',
  },
  location: {
    en: 'Location',
    hi: 'स्थान',
    mr: 'स्थान',
  },
  pin: {
    en: 'PIN',
    hi: 'पिन',
    mr: 'पिन',
  },
  followUpStatus: {
    en: 'Follow-up',
    hi: 'फॉलो-अप',
    mr: 'फॉलो-अप',
  },
  noFollowUp: {
    en: 'No follow-up recorded yet.',
    hi: 'अभी तक कोई फॉलो-अप रिकॉर्ड नहीं है।',
    mr: 'अद्याप कोणताही फॉलो-अप रेकॉर्ड नाही.',
  },
  home: {
    en: 'Home',
    hi: 'घर',
    mr: 'मुख्यपृष्ठ',
  },
  facilitiesNav: {
    en: 'Facilities',
    hi: 'सुविधाएँ',
    mr: 'सुविधा',
  },
  facilityTypeSubCentre: {
    en: 'Sub-centre',
    hi: 'सब-केन्द्र',
    mr: 'सब-केन्द्र',
  },
  facilityTypeAyushmanArogyaMandir: {
    en: 'Ayushman Arogya Mandir',
    hi: 'आयुष्मान आरोग्य मंदिर',
    mr: 'आयुष्मान आरोग्य मंदिर',
  },
  facilityTypePrimaryHealthCentre: {
    en: 'Primary Health Centre',
    hi: 'प्राथमिक स्वास्थ्य केंद्र',
    mr: 'प्राथमिक आरोग्य केंद्र',
  },
  facilityTypeCommunityHealthCentre: {
    en: 'Community Health Centre',
    hi: 'सामुदायिक स्वास्थ्य केंद्र',
    mr: 'सामुदायिक आरोग्य केंद्र',
  },
  facilityTypeRuralHospital: {
    en: 'Rural Hospital',
    hi: 'ग्रामीण अस्पताल',
    mr: 'ग्रामीण रुग्णालय',
  },
  facilityTypeDistrictHospital: {
    en: 'District Hospital',
    hi: 'जिला अस्पताल',
    mr: 'जिल्हा रुग्णालय',
  },
  workerFacilityPrimaryHealthCentre: {
    en: 'Primary Health Centre',
    hi: 'प्राथमिक स्वास्थ्य केंद्र',
    mr: 'प्राथमिक आरोग्य केंद्र',
  },
  workerFacilitySubCentre: {
    en: 'Sub-centre',
    hi: 'सब-केन्द्र',
    mr: 'सब-केन्द्र',
  },
  workerFacilityCommunityHealthCentre: {
    en: 'Community Health Centre',
    hi: 'सामुदायिक स्वास्थ्य केंद्र',
    mr: 'सामुदायिक आरोग्य केंद्र',
  },
  workerFacilityRuralHospital: {
    en: 'Rural Hospital',
    hi: 'ग्रामीण अस्पताल',
    mr: 'ग्रामीण रुग्णालय',
  },
  dashboardNav: {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    mr: 'डॅशबोर्ड',
  },
  privacyNav: {
    en: 'Privacy',
    hi: 'गोपनीयता',
    mr: 'गोपनीयता',
  },
  voice: {
    en: 'Voice',
    hi: 'आवाज़',
    mr: 'आवाज',
  },
  chooseLanguage: {
    en: 'Choose language or start screening.',
    hi: 'भाषा चुनें या स्क्रीनिंग शुरू करें।',
    mr: 'भाषा निवडा किंवा स्क्रीनिंग सुरू करा.',
  },
};

export function t(key: string, lang: LanguageCode) {
  return translations[key]?.[lang] ?? translations[key]?.en ?? key;
}
