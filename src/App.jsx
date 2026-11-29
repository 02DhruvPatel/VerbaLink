import { useState } from "react";
import TranslatorBox from "./components/TranslatorBox";
import LanguageSelector from "./components/LanguageSelector";
import ResultCard from "./components/ResultCard";
import { translateAll } from "./utils/translate";

export default function App() {
  const [text, setText] = useState("");
  const [selected, setSelected] = useState(["hi", "es", "fr"]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleLang = (code) =>
    setSelected((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );

  const handleTranslate = async () => {
    setLoading(true);
    setResults([]);
    const data = await translateAll(text.trim(), selected);
    setResults(data);
    setLoading(false);
  };

  const canTranslate = text.trim().length > 0 && selected.length > 0;

  return (
    <main className="app">
      <h1>Translate once, read in many languages</h1>
      <p className="lead">Type or speak in English and get every language at the same time.</p>

      <TranslatorBox
        text={text}
        setText={setText}
        onTranslate={handleTranslate}
        loading={loading}
        canTranslate={canTranslate}
      />
      <LanguageSelector selected={selected} onToggle={toggleLang} />

      <div className="results" aria-live="polite">
        {results.map((r) => (
          <ResultCard key={r.lang} {...r} />
        ))}
      </div>
    </main>
  );
}
