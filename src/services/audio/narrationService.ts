/**
 * NarrationService uses the Web Speech API (window.speechSynthesis)
 * to provide crystal-clear voice narration during Map Story Mode.
 *
 * Includes cancellation protection against cascading onend/onerror loops
 * when users manually jump between chapters.
 */

export class NarrationService {
  private static instance: NarrationService;
  private synth: SpeechSynthesis | null = null;
  private currentSpeechId: number = 0;
  private fallbackTimerId: ReturnType<typeof setTimeout> | null = null;

  private constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public static getInstance(): NarrationService {
    if (!NarrationService.instance) {
      NarrationService.instance = new NarrationService();
    }
    return NarrationService.instance;
  }

  public speak(
    text: string,
    onEnd?: () => void,
    isMuted: boolean = false
  ): void {
    // 1. Stop any currently playing speech and clear pending timers
    this.stop();

    // Increment speechId so callbacks from previous cancelled utterances are ignored
    const speechId = ++this.currentSpeechId;

    if (isMuted || !this.synth) {
      if (onEnd) {
        this.fallbackTimerId = setTimeout(() => {
          if (this.currentSpeechId === speechId) {
            onEnd();
          }
        }, 10000);
      }
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    const voices = this.synth.getVoices();
    const preferredVoice = voices.find(
      (v) => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural'))
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    if (onEnd) {
      utterance.onend = () => {
        // ONLY call onEnd if this speech session is still the active, non-cancelled speech!
        if (this.currentSpeechId === speechId) {
          onEnd();
        }
      };

      utterance.onerror = (e) => {
        // Ignore canceled / interrupted errors caused by speech.cancel()
        if (
          this.currentSpeechId === speechId &&
          e.error !== 'interrupted' &&
          e.error !== 'canceled'
        ) {
          onEnd();
        }
      };
    }

    this.synth.speak(utterance);
  }

  public stop(): void {
    // Invalidate any active speechId so previous onend/onerror handlers do nothing
    this.currentSpeechId++;

    if (this.fallbackTimerId) {
      clearTimeout(this.fallbackTimerId);
      this.fallbackTimerId = null;
    }

    if (this.synth) {
      this.synth.cancel();
    }
  }

  public pause(): void {
    if (this.synth && this.synth.speaking) {
      this.synth.pause();
    }
  }

  public resume(): void {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
    }
  }
}

export const narrationService = NarrationService.getInstance();
