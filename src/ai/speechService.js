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

  async startListening({ onStart, onInterim, onResult, onError, onEnd }) {
    if (!this.recognitionSupported) {
      onError?.(
        this.lang === 'ta-IN'
          ? 'இந்த உலாவியில் குரல் உள்ளீடு இல்லை. Chrome அல்லது Edge பயன்படுத்தவும் அல்லது கீழே தட்டச்சு செய்யவும்.'
          : 'Voice recognition is unavailable in this browser. Please use Google Chrome or Edge, or type below.'
      );
      return false;
    }

    this.stopSpeaking();
    if (this.isListening && this.recognition) {
      this.stopListening();
      return false;
    }

    // Request / verify mic permission before starting SpeechRecognition
    const micCheck = await this.checkMicrophoneStatus();
    if (!micCheck.ok) {
      const msg =
        this.lang === 'ta-IN'
          ? 'மைக்ரோஃபோன் அனுமதி இல்லை அல்லது மைக் இணைக்கப்படவில்லை. Chrome-ல் மைக் அனுமதி அளித்து மீண்டும் முயற்சிக்கவும்.'
          : 'Microphone access is blocked or no mic was found. Click the camera/mic icon in Chrome’s address bar to allow microphone access, or type below.';
      onError?.(msg);
      return false;
    }

    const recognition = new this.SpeechRecognitionCtor();
    recognition.lang = this.lang;
    recognition.interimResults = true;
    // continuous=true prevents premature 2-second timeout before user begins speaking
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
          // ignore
        }
        onResult?.(text);
      }
    };

    recognition.onstart = () => {
      this.isListening = true;
      onStart?.(micCheck.label);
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
      if (combined) {
        onInterim?.(combined);
      }

      clearTimer();
      if (finalText.trim()) {
        // Submit shortly after a completed phrase
        this._silenceTimer = setTimeout(finishWithTranscript, 650);
      } else if (interim.trim()) {
        // If browser stalls on interim text, auto-submit after 1.6s pause
        this._silenceTimer = setTimeout(finishWithTranscript, 1600);
      }
    };

    recognition.onerror = (event) => {
      clearTimer();
      this.isListening = false;
      // If we already captured partial speech, deliver it instead of failing
      if (this._latestTranscript.trim() && !this._delivered) {
        this._delivered = true;
        onResult?.(this._latestTranscript.trim());
        return;
      }
      const isTa = this.lang === 'ta-IN';
      const errMap = {
        'not-allowed': isTa
          ? 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. Chrome முகவரிப் பட்டியில் மைக் அனுமதி வழங்கவும்.'
          : 'Microphone permission denied. Allow microphone access in Chrome site settings or type your message.',
        'no-speech': isTa
          ? `குரல் கேட்கவில்லை (${micCheck.label}). மைக் மியூட் ஆகாமல் உள்ளதா எனப் பார்த்து, சத்தமாகப் பேசவும் அல்லது கீழே உள்ள பட்டன்களைத் தட்டவும்.`
          : `No voice audio reached "${micCheck.label}". Check that your laptop mic isn’t muted in Windows Sound settings, speak closer, or tap any prompt chip below.`,
        'audio-capture': isTa
          ? 'மைக்ரோஃபோன் கண்டறியப்படவில்லை. கீழே தட்டச்சு செய்யலாம்.'
          : 'No active microphone hardware detected. You can type or tap prompt chips below.',
        network: isTa
          ? 'குரல் சேவை இணையப் பிழை. கீழே தட்டச்சு செய்து பார்க்கவும்.'
          : 'Chrome Speech Recognition needs an active internet connection. You can type your request below.'
      };
      onError?.(errMap[event.error] || `Voice input error (${event.error}). Try typing below.`);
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
    } catch (_) {
      this.isListening = false;
      onError?.(
        this.lang === 'ta-IN'
          ? 'மைக்கை தொடங்க முடியவில்லை. மீண்டும் தட்டவும் அல்லது தட்டச்சு செய்யவும்.'
          : 'Could not start microphone. Please try again or type below.'
      );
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

