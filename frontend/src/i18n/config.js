// import React from "react";
// import i18n from "i18next";
// import { initReactI18next } from "react-i18next";

// const resources = {
//   en: {
//     translation: {
//       "Submit Hazard Report": "Submit Hazard Report",
//       "Hazard Type": "Hazard Type",
//       "Description": "Description",
//       "Select Location": "Select Location",
//       "Submit": "Submit",
//     },
//   },
//   hi: {
//     translation: {
//       "Submit Hazard Report": "खतरे की रिपोर्ट सबमिट करें",
//       "Hazard Type": "खतरे का प्रकार",
//       "Description": "विवरण",
//       "Select Location": "स्थान चुनें",
//       "Submit": "सबमिट करें",
//     },
//   },
// };

// i18n.use(initReactI18next).init({
//   resources,
//   lng: "en", // default
//   interpolation: { escapeValue: false },
// });

// export default i18n;

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Translation resources
const resources = {
  en: {
    translation: {
      "Submit Hazard Report": "Submit Hazard Report",
      "Hazard Type": "Hazard Type",
      "Description": "Description",
      "Select Location": "Select Location",
      "Submit": "Submit",
      "Flooding": "Flooding",
      "High Tide": "High Tide",
      "Storm Surge": "Storm Surge",
      "Tsunami": "Tsunami",
    },
  },
  hi: {
    translation: {
      "Submit Hazard Report": "खतरे की रिपोर्ट सबमिट करें",
      "Hazard Type": "खतरे का प्रकार",
      "Description": "विवरण",
      "Select Location": "स्थान चुनें",
      "Submit": "सबमिट करें",
      "Flooding": "बाढ़",
      "High Tide": "उच्च ज्वार",
      "Storm Surge": "तूफ़ान की लहर",
      "Tsunami": "सुनामी",
    },
  },
  ta: {
    translation: {
      "Submit Hazard Report": "பாதிப்பு அறிக்கையை சமர்ப்பிக்கவும்",
      "Hazard Type": "பாதிப்பு வகை",
      "Description": "விபரம்",
      "Select Location": "இடத்தைத் தேர்ந்தெடுக்கவும்",
      "Submit": "சமர்ப்பிக்கவும்",
      "Flooding": "பெருங்கெள்ளம்",
      "High Tide": "உயர் அலை",
      "Storm Surge": "புயல் அலை",
      "Tsunami": "சுனாமி",
    },
  },
  bn: {
    translation: {
      "Submit Hazard Report": "ঝুঁকিপূর্ণ রিপোর্ট জমা দিন",
      "Hazard Type": "ঝুঁকির ধরণ",
      "Description": "বিবরণ",
      "Select Location": "অবস্থান নির্বাচন করুন",
      "Submit": "জমা দিন",
      "Flooding": "বন্যা",
      "High Tide": "উচ্চ জোয়ার",
      "Storm Surge": "ঝড়ের ঢেউ",
      "Tsunami": "সুনামি",
    },
  },
  te: {
    translation: {
      "Submit Hazard Report": "పాదసారహిత నివేదికను సమర్పించండి",
      "Hazard Type": "హానికరమైన రకం",
      "Description": "వివరణ",
      "Select Location": "స్థానాన్ని ఎంచుకోండి",
      "Submit": "సమర్పించండి",
      "Flooding": "నిర్మూలనం",
      "High Tide": "అధిక అల్లిక",
      "Storm Surge": "వర్షపు అల",
      "Tsunami": "సునామి",
    },
  },
  mr: {
    translation: {
      "Submit Hazard Report": "जोखमी अहवाल सादर करा",
      "Hazard Type": "जोखमी प्रकार",
      "Description": "तपशील",
      "Select Location": "स्थान निवडा",
      "Submit": "सादर करा",
      "Flooding": "पुर",
      "High Tide": "उच्च ज्वार",
      "Storm Surge": "वादळाची लाट",
      "Tsunami": "सुनामी",
    },
  },
  gu: {
    translation: {
      "Submit Hazard Report": "ખતરની અહેવાલ રજૂ કરો",
      "Hazard Type": "ખતરા પ્રકાર",
      "Description": "વર્ણન",
      "Select Location": "સ્થાન પસંદ કરો",
      "Submit": "રજુ કરો",
      "Flooding": "વરસાદી પાણી",
      "High Tide": "ઉચ્ચ જ્વાર",
      "Storm Surge": "તોફાનની લહેર",
      "Tsunami": "સુનામી",
    },
  },
};

// Initialize i18n
i18n.use(initReactI18next).init({
  resources,
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  react: { useSuspense: false }, // avoid Suspense for simple simulation
});

export default i18n;
