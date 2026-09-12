type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: { 0: { 0: { transcript: string } } } }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

export function isSpeechRecognitionSupported(): boolean {
  return typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

const LANGUAGE_MAP: Record<string, string> = {
  hindi: 'hi-IN',
  marathi: 'mr-IN',
  english: 'en-IN',
};

export function startSpeechRecognition(
  language: string,
  onResult: (text: string) => void,
  onError: (error: string) => void,
  onEnd: () => void
): { stop: () => void } | null {
  if (!isSpeechRecognitionSupported()) {
    onError('Voice recognition is not supported in this browser.');
    return null;
  }

  const SpeechRecognitionClass =
    (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;

  if (!SpeechRecognitionClass) {
    onError('Voice recognition is not available.');
    return null;
  }

  const recognition = new SpeechRecognitionClass();
  recognition.lang = LANGUAGE_MAP[language] || 'en-IN';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };

  recognition.onerror = () => {
    onError('Voice recognition error. Please try again.');
  };

  recognition.onend = () => {
    onEnd();
  };

  recognition.start();

  return {
    stop: () => {
      recognition.stop();
    },
  };
}

export function speakText(text: string, language: string): void {
  if (!isSpeechSynthesisSupported()) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = LANGUAGE_MAP[language] || 'en-IN';
  utterance.rate = 0.9;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}
