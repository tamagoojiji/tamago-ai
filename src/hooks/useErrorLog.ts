import { useState, useCallback } from 'react';
import type { ErrorLogEntry } from '../types';
import { loadErrorLogs, addErrorLog, clearErrorLogs } from '../utils/storage';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}

export function useErrorLog() {
  const [errors, setErrors] = useState<ErrorLogEntry[]>(loadErrorLogs);

  const addError = useCallback((error: string, context: string, recovered = false) => {
    const entry: ErrorLogEntry = {
      id: generateId(),
      timestamp: Date.now(),
      error,
      context,
      recovered,
    };
    addErrorLog(entry);
    setErrors(loadErrorLogs());
  }, []);

  const clearErrors = useCallback(() => {
    clearErrorLogs();
    setErrors([]);
  }, []);

  return { errors, addError, clearErrors };
}
