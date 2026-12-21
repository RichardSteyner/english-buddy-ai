import { Injectable } from '@nestjs/common';
import { Conversation } from '../domain/conversation.entity';
import { Message } from '../domain/message.entity';
import { ConversationRepository } from './conversation.repository';

@Injectable()
export class InMemoryConversationRepository implements ConversationRepository {
  private readonly conversations = new Map<string, Conversation>();
  private readonly messages = new Map<string, Message>();

  async createConversation(conversation: Conversation): Promise<Conversation> {
    this.conversations.set(conversation.id, this.cloneConversation(conversation));
    return this.cloneConversation(conversation);
  }

  async findAllConversations(): Promise<Conversation[]> {
    return [...this.conversations.values()]
      .sort((left, right) => right.updatedAt.getTime() - left.updatedAt.getTime())
      .map((conversation) => this.cloneConversation(conversation));
  }

  async findConversationById(id: string): Promise<Conversation | null> {
    const conversation = this.conversations.get(id);
    return conversation ? this.cloneConversation(conversation) : null;
  }

  async updateConversation(conversation: Conversation): Promise<Conversation> {
    this.conversations.set(conversation.id, this.cloneConversation(conversation));
    return this.cloneConversation(conversation);
  }

  async createMessage(message: Message): Promise<Message> {
    this.messages.set(message.id, this.cloneMessage(message));
    return this.cloneMessage(message);
  }

  async findMessagesByConversationId(conversationId: string): Promise<Message[]> {
    return [...this.messages.values()]
      .filter((message) => message.conversationId === conversationId)
      .sort((left, right) => left.createdAt.getTime() - right.createdAt.getTime())
      .map((message) => this.cloneMessage(message));
  }

  private cloneConversation(conversation: Conversation): Conversation {
    return {
      ...conversation,
      createdAt: new Date(conversation.createdAt),
      updatedAt: new Date(conversation.updatedAt),
      closedAt: conversation.closedAt ? new Date(conversation.closedAt) : null,
    };
  }

  private cloneMessage(message: Message): Message {
    return {
      ...message,
      createdAt: new Date(message.createdAt),
    };
  }
}
