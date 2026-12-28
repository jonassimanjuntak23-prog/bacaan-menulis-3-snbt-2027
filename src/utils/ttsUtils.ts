const ENGLISH_STOPWORDS = new Set([
  'the',
  'and',
  'of',
  'to',
  'in',
  'is',
  'are',
  'that',
  'with',
  'for',
  'which',
  'from',
  'this',
  'these',
  'those',
  'have',
  'has',
  'been',
  'would',
  'should',
  'because',
  'according',
  'passage',
  'author',
  'statement',
  'following',
]);

const INDONESIAN_STOPWORDS = new Set([
  'yang',
  'dan',
  'di',
  'ke',
  'dari',
  'pada',
  'dengan',
  'untuk',
  'adalah',
  'tidak',
  'ini',
  'itu',
  'tersebut',
  'kalimat',
  'dalam',
  'sebagai',
  'karena',
  'tetapi',
  'namun',
  'bahwa',
  'atau',
  'juga',
  'lebih',
  'dapat',
  'akan',
  'paling',
  'tepat',
]);

/**
 * Detects whether a given text is predominantly Indonesian or English.
 * Returns BCP-47 locale tag suitable for Web Speech API synthesis.
 */
export function detectSpeechLanguage(text: string): 'id-ID' | 'en-US' {
  const words = text
    .toLowerCase()
    .replace(/[^a-zA-Z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  let idScore = 0;
  let enScore = 0;

  for (const word of words) {
    if (INDONESIAN_STOPWORDS.has(word)) idScore += 1;
    if (ENGLISH_STOPWORDS.has(word)) enScore += 1;
  }

  return enScore > idScore ? 'en-US' : 'id-ID';
}

/**
 * Cleans markup markers, blanks, and UI symbols so TTS narrates natural, pleasant prose.
 */
export function sanitizeTextForSpeech(raw: string): string {
  return raw
    .replace(/\[\.\.\.\]/g, ' bagian rumpang ')
    .replace(/\.\.\.\./g, ' titik titik ')
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/[`_#<>|~^]/g, '')
    .replace(/→|↔/g, ' menjadi ')
    .replace(/≥/g, ' lebih dari atau sama dengan ')
    .replace(/≠/g, ' tidak sama dengan ')
    .replace(/✓|✗|●|▲/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits long text into natural sentence chunks under ~180 characters
 * so Web Speech API never abruptly cuts off narration on Chromium browsers.
 */
export function chunkSpeechText(raw: string, maxChars = 190): string[] {
  const clean = sanitizeTextForSpeech(raw);
  if (!clean) return [];

  const sentences = clean.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let buffer = '';

  for (const sentence of sentences) {
    if (!sentence) continue;
    if (sentence.length > maxChars) {
      if (buffer) {
        chunks.push(buffer.trim());
        buffer = '';
      }
      const subParts = sentence.split(/(?<=[,;:])\s+/);
      let subBuf = '';
      for (const part of subParts) {
        if ((subBuf + ' ' + part).trim().length <= maxChars) {
          subBuf = (subBuf + ' ' + part).trim();
        } else {
          if (subBuf) chunks.push(subBuf);
          subBuf = part;
        }
      }
      if (subBuf) chunks.push(subBuf);
    } else if ((buffer + ' ' + sentence).trim().length <= maxChars) {
      buffer = (buffer + ' ' + sentence).trim();
    } else {
      if (buffer) chunks.push(buffer.trim());
      buffer = sentence;
    }
  }

  if (buffer.trim()) chunks.push(buffer.trim());
  return chunks;
}
