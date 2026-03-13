import type { ChatMessage } from '../types';

interface Props {
  message: ChatMessage;
}

export function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <div className={`message ${isUser ? 'message-user' : 'message-assistant'}`}>
      <div>
        <div className={`bubble ${isUser ? 'bubble-user' : 'bubble-assistant'}`}>
          {message.text}
        </div>
        {message.category && !isUser && (
          <div className="message-category">{message.category}</div>
        )}
      </div>
    </div>
  );
}
