import { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useChat } from './hooks/useChat';
import { useErrorLog } from './hooks/useErrorLog';
import { Header } from './components/Header';
import { ChatView } from './components/ChatView';
import { InputBar } from './components/InputBar';
import { SettingsPanel } from './components/SettingsPanel';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { messages, isLoading, sendMessage, newChat, deleteHistory } = useChat();
  const { errors, clearErrors } = useErrorLog();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="app">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewChat={newChat}
        onOpenSettings={() => setShowSettings(true)}
      />
      <ChatView messages={messages} isLoading={isLoading} />
      <InputBar onSend={sendMessage} disabled={isLoading} />
      {showSettings && (
        <SettingsPanel
          theme={theme}
          onToggleTheme={toggleTheme}
          onDeleteHistory={deleteHistory}
          errors={errors}
          onClearErrors={clearErrors}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
