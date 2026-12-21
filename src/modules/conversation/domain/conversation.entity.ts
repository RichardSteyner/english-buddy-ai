export enum ConversationStatus {
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
}

export interface Conversation {
  id: string;
  status: ConversationStatus;
  createdAt: Date;
  updatedAt: Date;
  closedAt: Date | null;
}
