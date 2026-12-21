export enum MessageRole {
  USER = 'USER',
  ASSISTANT = 'ASSISTANT',
}

export interface Message {
  id: string;
  conversationId: string;
  role: MessageRole;
  content: string;
  createdAt: Date;
}
