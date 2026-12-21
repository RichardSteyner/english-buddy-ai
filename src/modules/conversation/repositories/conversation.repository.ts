import { Conversation } from '../domain/conversation.entity';
import { Message } from '../domain/message.entity';

export const CONVERSATION_REPOSITORY = Symbol('CONVERSATION_REPOSITORY');

export interface ConversationRepository {
  createConversation(conversation: Conversation): Promise<Conversation>;
  findAllConversations(): Promise<Conversation[]>;
  findConversationById(id: string): Promise<Conversation | null>;
  updateConversation(conversation: Conversation): Promise<Conversation>;
  createMessage(message: Message): Promise<Message>;
  findMessagesByConversationId(conversationId: string): Promise<Message[]>;
}
