import { useState, useCallback, useRef } from 'react';
import type { ChatMessage, ChatSession } from '../types';
import { sendChatMessage } from '../utils/api';
import { loadSession, saveSession, clearSession } from '../utils/storage';
import { useErrorLog } from './useErrorLog';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}

function createSession(): ChatSession {
  const now = Date.now();
  return { id: generateId(), messages: [], createdAt: now, updatedAt: now };
}

export function useChat() {
  const [session, setSession] = useState<ChatSession>(() => loadSession() || createSession());
  const [isLoading, setIsLoading] = useState(false);
  const { addError } = useErrorLog();
  const abortRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      text: text.trim(),
      timestamp: Date.now(),
    };

    const updatedSession = {
      ...session,
      messages: [...session.messages, userMsg],
      updatedAt: Date.now(),
    };
    setSession(updatedSession);
    saveSession(updatedSession);
    setIsLoading(true);

    try {
      const history = updatedSession.messages.map(m => ({
        role: m.role,
        text: m.text,
      }));

      const result = await sendChatMessage(text.trim(), history);

      if (result.success && result.reply) {
        const assistantMsg: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          text: result.reply,
          timestamp: Date.now(),
          category: result.category,
        };

        const finalSession = {
          ...updatedSession,
          messages: [...updatedSession.messages, assistantMsg],
          updatedAt: Date.now(),
        };
        setSession(finalSession);
        saveSession(finalSession);
      } else {
        const errorText = result.error || '回答の取得に失敗しました';
        const errorMsg: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          text: errorText,
          timestamp: Date.now(),
        };
        const finalSession = {
          ...updatedSession,
          messages: [...updatedSession.messages, errorMsg],
          updatedAt: Date.now(),
        };
        setSession(finalSession);
        saveSession(finalSession);

        if (!result.recoverable) {
          addError(errorText, 'sendMessage');
        }
      }
    } catch (error) {
      const errorText = 'ネットワークエラーが発生しました。接続を確認してください。';
      const errorMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        text: errorText,
        timestamp: Date.now(),
      };
      const finalSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, errorMsg],
        updatedAt: Date.now(),
      };
      setSession(finalSession);
      saveSession(finalSession);
      addError(String(error), 'sendMessage');
    } finally {
      setIsLoading(false);
    }
  }, [session, isLoading, addError]);

  const newChat = useCallback(() => {
    abortRef.current?.abort();
    const fresh = createSession();
    setSession(fresh);
    saveSession(fresh);
    setIsLoading(false);
  }, []);

  const deleteHistory = useCallback(() => {
    clearSession();
    const fresh = createSession();
    setSession(fresh);
    setIsLoading(false);
  }, []);

  return {
    messages: session.messages,
    isLoading,
    sendMessage,
    newChat,
    deleteHistory,
  };
}
