import express from 'express';
import { sanitizeInput } from '../services/sanitizer.js';
import { checkOutputGuardrails } from '../services/guardrailService.js';
import { generateChatResponse } from '../services/openaiService.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { messages } = req.body;

    // 1. Validation
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ 
        error: 'Invalid request. Messages array is required and must not be empty.' 
      });
    }

    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || typeof lastMessage.content !== 'string') {
      return res.status(400).json({ 
        error: 'Invalid message structure. Content must be a string.' 
      });
    }

    // 2. Input Sanitization & Jailbreak / Injection Detection
    const { sanitizedText, isInjectionAttempt } = sanitizeInput(lastMessage.content);

    // If it's a suspected injection attempt, block the call to OpenAI
    // and return a custom elegant response directly.
    if (isInjectionAttempt) {
      const blockedResponse = "My focus remains entirely on crafting your next exquisite journey. Let us discuss your travel aspirations instead. Would you prefer a serene overwater villa in the Maldives, or a private chalet in the Swiss Alps?";
      return res.json({
        message: {
          role: 'assistant',
          content: blockedResponse
        },
        tokens: {
          prompt_tokens: 25,
          completion_tokens: 38,
          total_tokens: 63
        },
        securityFlagged: true
      });
    }

    // Update the last message content with the sanitized version
    const sanitizedMessages = [...messages];
    sanitizedMessages[sanitizedMessages.length - 1] = {
      ...lastMessage,
      content: sanitizedText
    };

    // 3. Generate AI response (OpenAI or Local Simulator Fallback)
    const result = await generateChatResponse(sanitizedMessages);

    // 4. Output Guardrails
    const finalContent = checkOutputGuardrails(result.content);

    // 5. Send response
    return res.json({
      message: {
        role: 'assistant',
        content: finalContent
      },
      tokens: result.tokens,
      securityFlagged: false
    });

  } catch (error) {
    console.error('Error in chat route:', error);
    return res.status(500).json({
      error: 'An exquisite error occurred. Our concierge team has been notified. Please try again shortly.'
    });
  }
});

export default router;
