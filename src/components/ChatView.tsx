import { useEffect, useRef } from 'react';
import type { ChatMessage } from '../types';
import { MessageBubble } from './MessageBubble';
import { LoadingDots } from './LoadingDots';

interface Props {
  messages: ChatMessage[];
  isLoading: boolean;
}

export function ChatView({ messages, isLoading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="chat-view">
        <div className="chat-empty">
          <div className="chat-empty-icon">{'\u{1F3A2}'}</div>
          <div className="chat-empty-text">
            USJのことなら何でも聞いてな〜{'\u2728'}<br />
            レストラン、アトラクション、チケット…
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-view">
      {messages.map(msg => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {isLoading && <LoadingDots />}
      <div ref={bottomRef} />
    </div>
  );
}
