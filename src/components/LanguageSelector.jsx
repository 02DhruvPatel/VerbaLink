import { LANGUAGES } from "../utils/languages";

export default function LanguageSelector({ selected, onToggle }) {
  return (
    <fieldset className="langs">
      <legend>Translate into</legend>
      {LANGUAGES.map(({ code, name }) => (
        <label key={code} className={`chip ${selected.includes(code) ? "chip-on" : ""}`}>
          <input
            type="checkbox"
            checked={selected.includes(code)}
            onChange={() => onToggle(code)}
          />
          {name}
        </label>
      ))}
    </fieldset>
  );
}
