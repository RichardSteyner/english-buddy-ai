import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  Conversation,
  ConversationStatus,
} from '../domain/conversation.entity';
import { Message, MessageRole } from '../domain/message.entity';
import { MAX_MESSAGE_LENGTH } from '../dto/create-message.dto';
import {
  CONVERSATION_REPOSITORY,
  ConversationRepository,
} from '../repositories/conversation.repository';

@Injectable()
export class ConversationService {
  constructor(
    @Inject(CONVERSATION_REPOSITORY)
    private readonly repository: ConversationRepository,
  ) {}

  async createConversation(): Promise<Conversation> {
    const now = new Date();

    return this.repository.createConversation({
      id: randomUUID(),
      status: ConversationStatus.ACTIVE,
      createdAt: now,
      updatedAt: now,
      closedAt: null,
    });
  }

  async listConversations(): Promise<Conversation[]> {
    return this.repository.findAllConversations();
  }

  async getConversation(id: string): Promise<Conversation> {
    const conversation = await this.repository.findConversationById(id);

    if (!conversation) {
      throw new NotFoundException(`Conversation ${id} was not found`);
    }

    return conversation;
  }

  async addMessage(
    conversationId: string,
    content: string,
    role: MessageRole,
  ): Promise<Message> {
    const normalizedContent = this.normalizeContent(content);
    const conversation = await this.getConversation(conversationId);

    if (conversation.status === ConversationStatus.CLOSED) {
      throw new ConflictException('Cannot add messages to a closed conversation');
    }

    const message = await this.repository.createMessage({
      id: randomUUID(),
      conversationId,
      role,
      content: normalizedContent,
      createdAt: new Date(),
    });

    await this.repository.updateConversation({
      ...conversation,
      updatedAt: message.createdAt,
    });

    return message;
  }

  async listMessages(conversationId: string): Promise<Message[]> {
    await this.getConversation(conversationId);
    return this.repository.findMessagesByConversationId(conversationId);
  }

  async closeConversation(id: string): Promise<Conversation> {
    const conversation = await this.getConversation(id);

    if (conversation.status === ConversationStatus.CLOSED) {
      return conversation;
    }

    const closedAt = new Date();

    return this.repository.updateConversation({
      ...conversation,
      status: ConversationStatus.CLOSED,
      updatedAt: closedAt,
      closedAt,
    });
  }

  private normalizeContent(content: string): string {
    if (typeof content !== 'string') {
      throw new BadRequestException('content must be a string');
    }

    const normalizedContent = content.trim();

    if (!normalizedContent) {
      throw new BadRequestException('content must not be empty');
    }

    if (normalizedContent.length > MAX_MESSAGE_LENGTH) {
      throw new BadRequestException(
        `content must not exceed ${MAX_MESSAGE_LENGTH} characters`,
      );
    }

    return normalizedContent;
  }
}
