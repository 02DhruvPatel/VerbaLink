// code = MyMemory language code, name = label shown in the UI
export const LANGUAGES = [
  { code: "hi", name: "Hindi" },
  { code: "gu", name: "Gujarati" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "ja", name: "Japanese" },
];

export const getLanguageName = (code) =>
  LANGUAGES.find((l) => l.code === code)?.name ?? code;
