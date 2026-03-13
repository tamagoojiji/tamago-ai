export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
  category?: string;
}

export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

export interface ApiResponse {
  success: boolean;
  reply?: string;
  category?: string;
  error?: string;
  recoverable?: boolean;
}

export interface ErrorLogEntry {
  id: string;
  timestamp: number;
  error: string;
  context: string;
  recovered: boolean;
}

export type Theme = 'light' | 'dark';
