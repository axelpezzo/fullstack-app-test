import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { type ChangeEvent, useState } from 'react';
import { MAX_MESSAGES, MOCK_RESPONSE } from './consts';
import type { AIChatProps, ChatMessage } from './types';

function makeMessage(role: ChatMessage['role'], content: string): ChatMessage {
  return { id: crypto.randomUUID(), role, content };
}

export default function AIChat({ title = 'AI Chat' }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');

  const onSubmit = (event: ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => {
      const next = [
        ...prev,
        makeMessage('user', text),
        makeMessage('assistant', MOCK_RESPONSE),
      ];
      return next.slice(Math.max(0, next.length - MAX_MESSAGES));
    });
    setInput('');
  };

  return (
    <div className="flex h-full flex-col gap-4">
      <h2 className="text-base font-semibold">{title}</h2>

      <ScrollArea className="flex-1 min-h-0">
        <div className="space-y-3 pr-2">
          {messages.length === 0 && (
            <p className="text-sm text-muted-foreground">Nessun messaggio.</p>
          )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={message.role === 'user' ? 'text-right' : 'text-left'}
            >
              <span className="text-xs font-medium text-muted-foreground">
                {message.role === 'user' ? 'Tu' : 'AI'}
              </span>
              <p className="mt-0.5 text-sm">{message.content}</p>
            </div>
          ))}
        </div>
      </ScrollArea>

      <form onSubmit={onSubmit} className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Scrivi un messaggio..."
          className="flex-1"
        />
        <Button type="submit" size="sm">
          Invia
        </Button>
      </form>
    </div>
  );
}
