export type Lang = 'en' | 'hi' | 'gu' | 'mr' | 'ta' | 'te';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'gu', label: 'ગુ' },
  { code: 'mr', label: 'मरा' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
];

export type Dict = { cta: string; sub: string; name: string; wa: string; submit: string };

export const I18N: Record<Lang, Dict> = {
  en: {
    cta: 'Join Waitlist',
    sub: 'Verified mills, fabric traders, garment makers, exporters, and job-work processors in one fast marketplace. Join in 20 seconds.',
    name: 'Your name',
    wa: 'WhatsApp number',
    submit: 'Reserve my early access',
  },
  hi: {
    cta: 'लिस्ट में जुड़ें',
    sub: 'वेरिफाइड मिल्स, कपड़ा व्यापारी, गारमेंट मेकर और एक्सपोर्टर एक ही प्लेटफॉर्म पर। 20 सेकंड में जुड़ें।',
    name: 'आपका नाम',
    wa: 'WhatsApp नंबर',
    submit: 'अर्ली एक्सेस बुक करें',
  },
  gu: {
    cta: 'જોડાઓ',
    sub: 'વેરિફાઇડ મિલો, કાપડના વેપારીઓ, ગારમેન્ટ મેકર્સ અને એક્સપોર્ટર્સ એક જ પ્લેટફોર્મ પર. 20 સેકન્ડમાં જોડાઓ.',
    name: 'તમારું નામ',
    wa: 'WhatsApp નંબર',
    submit: 'અર્લી એક્સેસ બુક કરો',
  },
  mr: {
    cta: 'सामील व्हा',
    sub: 'व्हेरिफाईड मिल्स, कापड व्यापारी, गारमेंट निर्माते आणि एक्सपोर्टर्स एकाच प्लॅटफॉर्मवर. २० सेकंदात सामील व्हा.',
    name: 'तुमचे नाव',
    wa: 'WhatsApp क्रमांक',
    submit: 'अर्ली ॲक्सेस राखीव करा',
  },
  ta: {
    cta: 'இணையவும்',
    sub: 'சரிபார்க்கப்பட்ட ஆலைகள், துணி வியாபாரிகள் மற்றும் ஆடை தயாரிப்பாளர்கள் ஒரே தளத்தில். 20 வினாடிகளில் இணையுங்கள்.',
    name: 'உங்கள் பெயர்',
    wa: 'WhatsApp எண்',
    submit: 'முன்கூட்டிய அணுகலைப் பெறுங்கள்',
  },
  te: {
    cta: 'చేరండి',
    sub: 'ధృవీకరించబడిన మిల్లులు, వస్త్ర వ్యాపారులు మరియు గార్మెంట్ తయారీదారులు ఒకే వేదికపై. 20 సెకన్లలో చేరండి.',
    name: 'మీ పేరు',
    wa: 'WhatsApp నంబర్',
    submit: 'ముందస్తు యాక్సెస్ రిజర్వ్ చేయండి',
  },
};
