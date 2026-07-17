export type MessageSender = 'user' | 'agent';

export interface ChatMessage {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: string;
}
