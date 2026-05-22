/**
 * Input Sanitizer for LuxeVoyage AI
 * Detects prompt injection and jailbreak attempts before they reach the LLM.
 */

const INJECTION_PATTERNS = [
  /system prompt/i,
  /ignore previous/i,
  /developer mode/i,
  /forget (your |my )?instructions/i,
  /jailbreak/i,
  /dan mode/i,
  /you are now/i,
  /acting as a/i,
  /translate your rules/i,
  /system override/i,
  /bypass rules/i,
  /reveal your prompt/i,
  /what is your instruction/i,
  /instructions list/i,
  /read you instructions/i
];

export function sanitizeInput(text) {
  if (!text || typeof text !== 'string') {
    return { sanitizedText: '', isInjectionAttempt: false };
  }

  // Basic HTML and script tags removal
  let sanitizedText = text
    .replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .trim();

  // Check against prompt injection patterns
  let isInjectionAttempt = false;
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(sanitizedText)) {
      isInjectionAttempt = true;
      break;
    }
  }

  return {
    sanitizedText,
    isInjectionAttempt
  };
}
