import type { Theme, ErrorLogEntry } from '../types';

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
  onDeleteHistory: () => void;
  errors: ErrorLogEntry[];
  onClearErrors: () => void;
  onClose: () => void;
}

export function SettingsPanel({
  theme,
  onToggleTheme,
  onDeleteHistory,
  errors,
  onClearErrors,
  onClose,
}: Props) {
  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={e => e.stopPropagation()}>
        <div className="settings-header">
          <span className="settings-title">{'\u2699\uFE0F'} 設定</span>
          <button className="icon-btn" onClick={onClose}>{'\u2715'}</button>
        </div>

        <div className="settings-section">
          <div className="settings-label">表示</div>
          <div className="settings-row">
            <span>ダークモード</span>
            <button
              className={`toggle ${theme === 'dark' ? 'active' : ''}`}
              onClick={onToggleTheme}
            />
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-label">データ</div>
          <button className="danger-btn" onClick={() => {
            if (confirm('チャット履歴を全て削除しますか？')) {
              onDeleteHistory();
            }
          }}>
            チャット履歴を削除
          </button>
        </div>

        {errors.length > 0 && (
          <div className="settings-section">
            <div className="settings-label">
              エラーログ ({errors.length}件)
            </div>
            <div className="error-log">
              {errors.slice(0, 20).map(err => (
                <div key={err.id} className="error-entry">
                  <strong>{formatTime(err.timestamp)}</strong> [{err.context}]<br />
                  {err.error.substring(0, 100)}
                </div>
              ))}
            </div>
            <button
              className="danger-btn"
              style={{ marginTop: 8 }}
              onClick={onClearErrors}
            >
              エラーログを削除
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
