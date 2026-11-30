import { useCallback, useEffect, useRef, useState } from "react";

const SpeechRecognition =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : undefined;

// onResult(transcript) is called as the browser hears words
export function useSpeech(onResult, lang = "en-US") {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const supported = Boolean(SpeechRecognition);

  useEffect(() => {
    if (!supported) return;
    const rec = new SpeechRecognition();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = false;

    rec.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join("");
      onResultRef.current(transcript);
    };
    rec.onerror = (event) => {
    const messages = {
      "not-allowed": "Microphone access was blocked. Allow it in the browser settings.",
      "network": "Voice input couldn't reach the speech service. It works in Chrome and Edge, but not in Brave or Firefox. Also try turning off any VPN or ad blocker.",
      "no-speech": "I didn't hear anything. Try again.",
    };
    setError(messages[event.error] || `Voice input failed (${event.error}).`);
    setListening(false);
  };
    rec.onend = () => setListening(false);

    recognitionRef.current = rec;
    return () => rec.abort();
  }, [supported, lang]);

  const start = useCallback(() => {
    setError("");
    try {
      recognitionRef.current?.start();
      setListening(true);
    } catch {
      /* start() throws if already running */
    }
  }, []);

  const stop = useCallback(() => recognitionRef.current?.stop(), []);

  return { supported, listening, error, start, stop };
}
