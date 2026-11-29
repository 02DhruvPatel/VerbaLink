import { useSpeech } from "../hooks/useSpeech";

export default function TranslatorBox({ text, setText, onTranslate, loading, canTranslate }) {
  const { supported, listening, error, start, stop } = useSpeech(setText);

  return (
    <section className="box">
      <label htmlFor="source" className="box-label">English text</label>
      <textarea
        id="source"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something, or press the mic and speak"
        rows={5}
        maxLength={500}
      />
      <div className="box-actions">
        <button
          type="button"
          className={`mic ${listening ? "mic-on" : ""}`}
          onClick={listening ? stop : start}
          disabled={!supported}
          aria-pressed={listening}
          title={supported ? "Voice input" : "Voice input needs Chrome or Edge"}
        >
          {listening ? "Stop listening" : "Speak"}
        </button>
        <span className="count">{text.length}/500</span>
        <button
          type="button"
          className="primary"
          onClick={onTranslate}
          disabled={loading || !canTranslate}
        >
          {loading ? "Translating…" : "Translate"}
        </button>
      </div>
      {!supported && (
        <p className="note">Voice input isn’t available in this browser. Use Chrome or Edge.</p>
      )}
      {error && <p className="error" role="alert">{error}</p>}
    </section>
  );
}
