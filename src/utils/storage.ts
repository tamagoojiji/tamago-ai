import type { ChatSession, ErrorLogEntry, Theme } from '../types';

const KEYS = {
  HISTORY: 'tamago-ai-history',
  THEME: 'tamago-ai-theme',
  ERRORS: 'tamago-ai-errors',
} as const;

const MAX_ERROR_LOGS = 100;

// チャット履歴
export function loadSession(): ChatSession | null {
  try {
    const raw = localStorage.getItem(KEYS.HISTORY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: ChatSession): void {
  localStorage.setItem(KEYS.HISTORY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(KEYS.HISTORY);
}

// テーマ
export function loadTheme(): Theme {
  return (localStorage.getItem(KEYS.THEME) as Theme) || 'light';
}

export function saveTheme(theme: Theme): void {
  localStorage.setItem(KEYS.THEME, theme);
}

// エラーログ
export function loadErrorLogs(): ErrorLogEntry[] {
  try {
    const raw = localStorage.getItem(KEYS.ERRORS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addErrorLog(entry: ErrorLogEntry): void {
  const logs = loadErrorLogs();
  logs.unshift(entry);
  if (logs.length > MAX_ERROR_LOGS) logs.length = MAX_ERROR_LOGS;
  localStorage.setItem(KEYS.ERRORS, JSON.stringify(logs));
}

export function clearErrorLogs(): void {
  localStorage.removeItem(KEYS.ERRORS);
}
