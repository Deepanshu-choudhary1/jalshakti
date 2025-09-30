import React from "react";
import { useTranslation } from "react-i18next";

const languages = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हिंदी" },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const handleChangeLanguage = (code) => {
    i18n.changeLanguage(code);
  };

  return (
    <div className="flex space-x-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => handleChangeLanguage(lang.code)}
          className={`px-3 py-1 rounded border ${
            i18n.language === lang.code
              ? "bg-ocean-dark text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          } transition`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
