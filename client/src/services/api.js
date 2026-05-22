/**
 * API Service for LuxeVoyage AI
 */

const API_BASE_URL = '/api';

export async function sendChatMessage(messages) {
  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ messages })
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error('Too many requests. Please wait a moment before sending another message to Amelia.');
      }
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || 'A premium connection issue occurred. Please try again.');
    }

    return await response.json();
  } catch (error) {
    console.error('Error in sendChatMessage:', error);
    throw error;
  }
}

export async function checkServerHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) return false;
    const data = await response.json();
    return data.status === 'healthy';
  } catch (e) {
    return false;
  }
}
