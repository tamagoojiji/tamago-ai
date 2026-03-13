import type { Theme } from '../types';

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
  onNewChat: () => void;
  onOpenSettings: () => void;
}

export function Header({ theme, onToggleTheme, onNewChat, onOpenSettings }: Props) {
  return (
    <header className="header">
      <span className="header-title">
        {'\u{1F95A}'} たまごAI
      </span>
      <div className="header-actions">
        <button className="icon-btn" onClick={onNewChat} title="新しいチャット">
          +
        </button>
        <button className="icon-btn" onClick={onToggleTheme} title="テーマ切替">
          {theme === 'light' ? '\u{1F319}' : '\u2600\uFE0F'}
        </button>
        <button className="icon-btn" onClick={onOpenSettings} title="設定">
          {'\u2699\uFE0F'}
        </button>
      </div>
    </header>
  );
}
