import { describe, expect, it } from 'vitest';
import { ConversationStatus } from '../domain/conversation.entity';
import { MessageRole } from '../domain/message.entity';
import { InMemoryConversationRepository } from './in-memory-conversation.repository';

describe('InMemoryConversationRepository', () => {
  it('returns conversations ordered by most recently updated', async () => {
    const repository = new InMemoryConversationRepository();
    const older = new Date('2026-01-01T10:00:00.000Z');
    const newer = new Date('2026-01-02T10:00:00.000Z');

    await repository.createConversation({
      id: 'older',
      status: ConversationStatus.ACTIVE,
      createdAt: older,
      updatedAt: older,
      closedAt: null,
    });
    await repository.createConversation({
      id: 'newer',
      status: ConversationStatus.ACTIVE,
      createdAt: newer,
      updatedAt: newer,
      closedAt: null,
    });

    const conversations = await repository.findAllConversations();

    expect(conversations.map((conversation) => conversation.id)).toEqual([
      'newer',
      'older',
    ]);
  });

  it('returns only messages belonging to the requested conversation', async () => {
    const repository = new InMemoryConversationRepository();
    const createdAt = new Date('2026-01-01T10:00:00.000Z');

    await repository.createMessage({
      id: 'message-1',
      conversationId: 'conversation-1',
      role: MessageRole.USER,
      content: 'Hello',
      createdAt,
    });
    await repository.createMessage({
      id: 'message-2',
      conversationId: 'conversation-2',
      role: MessageRole.USER,
      content: 'Other conversation',
      createdAt,
    });

    const messages = await repository.findMessagesByConversationId(
      'conversation-1',
    );

    expect(messages).toHaveLength(1);
    expect(messages[0].content).toBe('Hello');
  });
});
