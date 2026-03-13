import type { ApiResponse } from '../types';

// GAS Web App URL（デプロイ後に設定）
const API_URL = 'https://script.google.com/macros/s/AKfycbxYQy0MX6tZxNz817u8yHbaJXVTJQ-NfYxR4kBrW3MarBuSha3BOX3K0izsqsMqR0OJyA/exec';

interface ChatRequest {
  action: 'chat';
  message: string;
  history: { role: string; text: string }[];
}

export async function sendChatMessage(
  message: string,
  history: { role: string; text: string }[]
): Promise<ApiResponse> {
  const body: ChatRequest = {
    action: 'chat',
    message,
    history: history.slice(-20), // 最新20件に制限
  };

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' }, // GAS CORS対策
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}
