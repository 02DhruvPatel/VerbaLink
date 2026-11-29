import { useState } from "react";
import { getLanguageName } from "../utils/languages";

export default function ResultCard({ lang, text, error }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard can be blocked; ignore */
    }
  };

  return (
    <article className="card">
      <header>
        <h3>{getLanguageName(lang)}</h3>
        {!error && (
          <button type="button" className="copy" onClick={copy}>
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </header>
      {error ? (
        <p className="error">Couldn’t translate: {error}</p>
      ) : (
        <p lang={lang}>{text}</p>
      )}
    </article>
  );
}
