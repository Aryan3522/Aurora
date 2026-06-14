/**
 * Normalizes transcribed text to improve quality.
 * Handles duplicate words, repeated phrases, punctuation, and casing.
 */
export const normalizeTranscript = (text: string): string => {
  if (!text) return '';

  let normalized = text.trim();

  // 1. Basic casing (Sentence case)
  normalized = normalized.charAt(0).toUpperCase() + normalized.slice(1);

  // 2. Remove repeated words (e.g., "hello hello" -> "hello")
  // Using a regex that handles case-insensitive duplicates
  normalized = normalized.replace(/\b(\w+)(?:\s+\1\b)+/gi, '$1');

  // 3. Remove repeated phrases (e.g., "fever since yesterday fever since yesterday" -> "fever since yesterday")
  // This is a bit more complex, we can handle common 2-3 word phrase repeats
  normalized = normalized.replace(/\b(.+?)\s+\1\b/gi, '$1');

  // 4. Normalize punctuation
  // Remove multiple spaces
  normalized = normalized.replace(/\s+/g, ' ');
  // Ensure single space after punctuation
  normalized = normalized.replace(/([.!?,])\s*/g, '$1 ');
  // Remove multiple punctuations (e.g., "!!" -> "!")
  normalized = normalized.replace(/([.!?,])\1+/g, '$1');
  // Trim trailing spaces before punctuation
  normalized = normalized.replace(/\s+([.!?,])/g, '$1');

  // 5. Deduplicate specific health-related patterns
  // e.g. "I ate I ate"
  normalized = normalized.replace(/\b(I\s+ate)\s+\1\b/gi, '$1');
  // e.g. "drank drank"
  normalized = normalized.replace(/\b(drank)\s+\1\b/gi, '$1');

  return normalized.trim();
};

/**
 * Appends new transcript chunk to existing text with proper spacing and punctuation.
 */
export const appendTranscript = (existingText: string, newChunk: string): string => {
  if (!newChunk) return existingText;
  if (!existingText) return normalizeTranscript(newChunk);

  const normalizedExisting = existingText.trim();
  const normalizedNew = normalizeTranscript(newChunk);

  // If the existing text ends with punctuation, just add a space and the new text
  if (/[.!?,]$/.test(normalizedExisting)) {
    return `${normalizedExisting} ${normalizedNew}`;
  }

  // Otherwise, decide if we need a period or just a space
  // For logging, we usually prefer a space unless it's a new sentence
  return `${normalizedExisting} ${normalizedNew}`;
};
