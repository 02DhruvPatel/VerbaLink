const API = "https://api.mymemory.translated.net/get";

async function translateOne(text, lang) {
  const url = `${API}?q=${encodeURIComponent(text)}&langpair=en|${lang}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    // MyMemory reports quota problems inside the JSON, not via HTTP status
    if (Number(data.responseStatus) !== 200) {
      throw new Error(data.responseDetails || "Translation failed");
    }
    return { lang, text: data.responseData.translatedText, error: null };
  } catch (err) {
    // One failed language should not break the others
    return { lang, text: "", error: err.message };
  }
}

// All languages are requested in parallel
export function translateAll(text, langs) {
  return Promise.all(langs.map((lang) => translateOne(text, lang)));
}
