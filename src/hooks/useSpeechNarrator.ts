import { useCallback, useEffect, useRef, useState } from 'react';
import { chunkSpeechText, detectSpeechLanguage } from '../utils/ttsUtils';

export type NarrationStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

interface UseSpeechNarratorResult {
  status: NarrationStatus;
  activeSourceId: string | null;
  detectedLang: 'id-ID' | 'en-US';
  play: (text: string, explicitLang?: 'id-ID' | 'en-US', sourceId?: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  isSupported: boolean;
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: 'id-ID' | 'en-US',
): SpeechSynthesisVoice | undefined {
  const prefix = targetLang.slice(0, 2).toLowerCase();
  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (matching.length === 0) return undefined;

  // Prefer natural/neural/Google/Microsoft voices when available
  const preferred = matching.find((v) =>
    /natural|google|microsoft|gadis|ardi|aria|jenny|samantha/i.test(v.name),
  );
  if (preferred) return preferred;

  const exact = matching.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
  return exact ?? matching[0];
}

export function useSpeechNarrator(): UseSpeechNarratorResult {
  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [status, setStatus] = useState<NarrationStatus>(isSupported ? 'idle' : 'unsupported');
  const [activeSourceId, setActiveSourceId] = useState<string | null>(null);
  const [detectedLang, setDetectedLang] = useState<'id-ID' | 'en-US'>('id-ID');

  const chunksRef = useRef<string[]>([]);
  const chunkIndexRef = useRef<number>(0);
  const langRef = useRef<'id-ID' | 'en-US'>('id-ID');
  const sessionTokenRef = useRef<number>(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!isSupported) return;
    const synth = window.speechSynthesis;

    const loadVoices = () => {
      voicesRef.current = synth.getVoices();
    };
    loadVoices();
    synth.addEventListener('voiceschanged', loadVoices);

    return () => {
      synth.removeEventListener('voiceschanged', loadVoices);
      synth.cancel();
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    sessionTokenRef.current += 1;
    chunksRef.current = [];
    chunkIndexRef.current = 0;
    setActiveSourceId(null);
    if (!isSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser quirks when canceling inactive synthesis
    }
    setStatus('idle');
  }, [isSupported]);

  const speakNextChunk = useCallback(
    (token: number) => {
      if (!isSupported || token !== sessionTokenRef.current) return;
      const chunks = chunksRef.current;
      const index = chunkIndexRef.current;

      if (index >= chunks.length) {
        setStatus('idle');
        setActiveSourceId(null);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.lang = langRef.current;
      utterance.rate = langRef.current === 'id-ID' ? 0.98 : 0.95;
      utterance.pitch = 1.0;

      const voices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
      const matchedVoice = pickBestVoice(voices, langRef.current);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
        utterance.lang = matchedVoice.lang;
      }

      utterance.onend = () => {
        if (token !== sessionTokenRef.current) return;
        chunkIndexRef.current += 1;
        speakNextChunk(token);
      };

      utterance.onerror = (event) => {
        if (token !== sessionTokenRef.current) return;
        if (event.error === 'interrupted' || event.error === 'canceled') {
          return;
        }
        setStatus('idle');
        setActiveSourceId(null);
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        setStatus('idle');
        setActiveSourceId(null);
      }
    },
    [isSupported],
  );

  const play = useCallback(
    (text: string, explicitLang?: 'id-ID' | 'en-US', sourceId = 'default') => {
      if (!isSupported) {
        setStatus('unsupported');
        return;
      }
      const chunks = chunkSpeechText(text);
      if (chunks.length === 0) return;

      const lang = explicitLang ?? detectSpeechLanguage(text);
      langRef.current = lang;
      setDetectedLang(lang);

      // Cancel any ongoing speech cleanly before starting a new queue
      sessionTokenRef.current += 1;
      const currentToken = sessionTokenRef.current;
      window.speechSynthesis.cancel();

      chunksRef.current = chunks;
      chunkIndexRef.current = 0;
      setActiveSourceId(sourceId);
      setStatus('playing');

      // Short delay avoids Chromium swallowing speech immediately after cancel()
      window.setTimeout(() => {
        if (currentToken === sessionTokenRef.current) {
          speakNextChunk(currentToken);
        }
      }, 60);
    },
    [isSupported, speakNextChunk],
  );

  const pause = useCallback(() => {
    if (!isSupported) return;
    try {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        setStatus('paused');
      }
    } catch {
      // Ignore unsupported pause states
    }
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported) return;
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setStatus('playing');
      }
    } catch {
      // Ignore unsupported resume states
    }
  }, [isSupported]);

  return {
    status,
    activeSourceId,
    detectedLang,
    play,
    pause,
    resume,
    stop,
    isSupported,
  };
}
