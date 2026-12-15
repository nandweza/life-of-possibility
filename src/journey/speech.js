import { useCallback, useEffect, useState } from "react";

// Reads text aloud with the phone's own voices. Nothing is sent by this site.
const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;

function findVoice(lang) {
  const voices = synth?.getVoices() || [];
  const matches = voices.filter((v) => v.lang.toLowerCase().replace("_", "-").split("-")[0] === lang);
  // Prefer voices that work without internet.
  return matches.find((v) => v.localService) || matches[0];
}

export function stopSpeaking() {
  synth?.cancel();
}

export function useSpeech(lang) {
  const [, refresh] = useState(0);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!synth) return undefined;
    const update = () => refresh((n) => n + 1);
    synth.addEventListener?.("voiceschanged", update);
    return () => {
      synth.removeEventListener?.("voiceschanged", update);
      synth.cancel();
    };
  }, []);

  const speak = useCallback((text) => {
    const voice = findVoice(lang);
    if (!synth || !voice) return false;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/[“”«»]/g, ""));
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.85;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = utterance.onerror = () => setSpeaking(false);
    synth.speak(utterance);
    return true;
  }, [lang]);

  return { speak, speaking, available: Boolean(findVoice(lang)) };
}
