/**
 * Helper utilities for LuxeVoyage AI
 */

/**
 * Estimates GPT-4o API costs based on token counts
 * Input: $5.00 / 1M tokens ($0.000005 per token)
 * Output: $15.00 / 1M tokens ($0.000015 per token)
 */
export function calculateTokenCost(promptTokens = 0, completionTokens = 0) {
  const inputCostPerToken = 0.000005;
  const outputCostPerToken = 0.000015;
  const total = (promptTokens * inputCostPerToken) + (completionTokens * outputCostPerToken);
  return total.toFixed(4);
}

/**
 * Exports chat history to a text file
 */
export function exportChatToText(messages, sessionTitle = 'LuxeVoyage_Consultation') {
  if (!messages || messages.length === 0) return;

  let textContent = `====================================================\n`;
  textContent += `LUXEVOYAGE AI — BESPOKE CONSULTATION RECORD\n`;
  textContent += `Consultant: Amelia Laurent (Senior Luxury Travel Consultant)\n`;
  textContent += `Date: ${new Date().toLocaleDateString()}\n`;
  textContent += `====================================================\n\n`;

  messages.forEach((msg, idx) => {
    const role = msg.role === 'user' ? 'Client' : 'Amelia Laurent';
    textContent += `[${role}] - ${new Date().toLocaleTimeString()}\n`;
    textContent += `${msg.content}\n`;
    textContent += `\n----------------------------------------------------\n\n`;
  });

  textContent += `====================================================\n`;
  textContent += `End of Luxury Consultation Record. Thank you for choosing LuxeVoyage.\n`;
  textContent += `====================================================`;

  const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${sessionTitle.replace(/\s+/g, '_')}_${Date.now()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Exports chat history to a JSON file
 */
export function exportChatToJSON(messages, sessionTitle = 'LuxeVoyage_Consultation') {
  if (!messages || messages.length === 0) return;

  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(messages, null, 2));
  const link = document.createElement('a');
  link.setAttribute("href", dataStr);
  link.setAttribute("download", `${sessionTitle.replace(/\s+/g, '_')}_${Date.now()}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
