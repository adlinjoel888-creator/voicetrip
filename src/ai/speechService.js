// Web Speech API wrapper for Speech-to-Text (SpeechRecognition) and Text-to-Speech (SpeechSynthesis)

export class VoiceSpeechService {
  constructor() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognitionSupported = Boolean(SpeechRecognition);
    this.synthesisSupported = 'speechSynthesis' in window;
    this.SpeechRecognitionCtor = SpeechRecognition || null;
    this.recognition = null;
    this.isListening = false;
    this.isMuted = false;
    this.lang = 'en-IN';
    this.voices = [];
    this._silenceTimer = null;
    this._latestTranscript = '';
    this._delivered = false;

    if (this.synthesisSupported) {
      this.loadVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices() {
    if (!this.synthesisSupported) return;
    this.voices = window.speechSynthesis.getVoices() || [];
  }

  setLanguage(langCode) {
    this.lang = langCode === 'ta-IN' ? 'ta-IN' : 'en-IN';
  }

  setMuted(muted) {
    this.isMuted = Boolean(muted);
    if (this.isMuted) {
      this.stopSpeaking();
    }
  }

  hasTamilVoice() {
    if (!this.voices.length) this.loadVoices();
    return this.voices.some((v) => v.lang?.toLowerCase().startsWith('ta'));
  }

  async checkMicrophoneStatus() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return { ok: false, reason: 'unavailable' };
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const tracks = stream.getAudioTracks();
      const trackLabel = tracks[0]?.label || 'Default Microphone';
      tracks.forEach((t) => t.stop());
      return { ok: true, label: trackLabel };
    } catch (err) {
      return { ok: false, reason: err?.name || 'denied' };
    }
  }

  startListening({ onStart, onInterim, onResult, onError, onEnd }) {
    if (!this.recognitionSupported) {
      onError?.('Voice recognition is unavailable in this browser. Please use Google Chrome or Edge, or type below.');
      return false;
    }

    this.stopSpeaking();
    if (this.isListening && this.recognition) {
      this.stopListening();
      return false;
    }

    // Start immediately in the button's click gesture. Awaiting getUserMedia first
    // can consume the browser's transient activation and make SpeechRecognition fail.
    const recognition = new this.SpeechRecognitionCtor();
    recognition.lang = this.lang;
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.maxAlternatives = 3;

    this._latestTranscript = '';
    this._delivered = false;
    let finalText = '';

    const clearTimer = () => {
      if (this._silenceTimer) {
        clearTimeout(this._silenceTimer);
        this._silenceTimer = null;
      }
    };

    const finishWithTranscript = () => {
      clearTimer();
      const text = (finalText || this._latestTranscript).trim();
      if (text && !this._delivered) {
        this._delivered = true;
        try {
          recognition.stop();
        } catch (_) {
          // Recognition may already have ended.
        }
        onResult?.(text);
      }
    };

    recognition.onstart = () => {
      this.isListening = true;
      onStart?.('Browser microphone');
    };

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalText += chunk + ' ';
        } else {
          interim += chunk;
        }
      }

      const combined = (finalText + interim).trim();
      this._latestTranscript = combined;
      if (combined) onInterim?.(combined);

      clearTimer();
      if (finalText.trim()) {
        this._silenceTimer = setTimeout(finishWithTranscript, 650);
      } else if (interim.trim()) {
        this._silenceTimer = setTimeout(finishWithTranscript, 1600);
      }
    };

    recognition.onerror = (event) => {
      clearTimer();
      this.isListening = false;

      if (this._latestTranscript.trim() && !this._delivered) {
        this._delivered = true;
        onResult?.(this._latestTranscript.trim());
        return;
      }

      const errors = {
        'not-allowed': 'Microphone access is blocked. Allow microphone access for this site in your browser settings, then try again.',
        'service-not-allowed': 'Voice recognition is blocked by the browser. Use Chrome or Edge, or type your request below.',
        'no-speech': 'No speech was heard. Check that your microphone is not muted and try speaking again.',
        'audio-capture': 'No active microphone was detected. Connect or enable a microphone, or type below.',
        network: 'Voice recognition needs an internet connection. Check your connection or type below.'
      };
      onError?.(errors[event.error] || ('Voice input error (' + event.error + '). Try again or type below.'));
    };

    recognition.onend = () => {
      clearTimer();
      this.isListening = false;
      if (this._latestTranscript.trim() && !this._delivered) {
        this._delivered = true;
        onResult?.(this._latestTranscript.trim());
      }
      onEnd?.();
    };

    this.recognition = recognition;
    try {
      recognition.start();
      return true;
    } catch (error) {
      this.isListening = false;
      const message = error?.name === 'NotAllowedError'
        ? 'Microphone access is blocked. Allow microphone access for this site, then try again.'
        : 'Could not start the microphone. Check site permissions and try again, or type below.';
      onError?.(message);
      return false;
    }
  }

  stopListening() {
    if (this._silenceTimer) {
      clearTimeout(this._silenceTimer);
      this._silenceTimer = null;
    }
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (_) {
        // Ignore stop errors if already ended
      }
    }
    this.isListening = false;
  }

  speak(text, { onStart, onEnd } = {}) {
    if (!this.synthesisSupported || this.isMuted || !text) {
      onEnd?.();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = this.lang;
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      if (!this.voices.length) this.loadVoices();
      const langPrefix = this.lang.split('-')[0];
      const preferred =
        this.voices.find((v) => v.lang === this.lang) ||
        this.voices.find((v) => v.lang?.toLowerCase().startsWith(langPrefix)) ||
        this.voices.find((v) => v.lang?.toLowerCase().startsWith('en'));

      if (preferred) {
        utterance.voice = preferred;
        utterance.lang = preferred.lang;
      }
      utterance.onstart = () => onStart?.();
      utterance.onend = () => onEnd?.();
      utterance.onerror = () => onEnd?.();

      window.speechSynthesis.speak(utterance);
    } catch (_) {
      onEnd?.();
    }
  }

  stopSpeaking() {
    if (this.synthesisSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {
        // Ignore
      }
    }
  }
}

