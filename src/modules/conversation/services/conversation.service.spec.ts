import { beforeEach, describe, expect, it } from 'vitest';
import { ConversationStatus } from '../domain/conversation.entity';
import { MessageRole } from '../domain/message.entity';
import { InMemoryConversationRepository } from '../repositories/in-memory-conversation.repository';
import { ConversationService } from './conversation.service';

describe('ConversationService', () => {
  let service: ConversationService;

  beforeEach(() => {
    service = new ConversationService(new InMemoryConversationRepository());
  });

  it('creates an active conversation', async () => {
    const conversation = await service.createConversation();

    expect(conversation.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );
    expect(conversation.status).toBe(ConversationStatus.ACTIVE);
    expect(conversation.closedAt).toBeNull();
  });

  it('stores a user message and updates the conversation timestamp', async () => {
    const conversation = await service.createConversation();

    const message = await service.addMessage(
      conversation.id,
      '  Hello, English Buddy!  ',
      MessageRole.USER,
    );
    const updatedConversation = await service.getConversation(conversation.id);

    expect(message.role).toBe(MessageRole.USER);
    expect(message.content).toBe('Hello, English Buddy!');
    expect(message.conversationId).toBe(conversation.id);
    expect(updatedConversation.updatedAt.getTime()).toBe(
      message.createdAt.getTime(),
    );
  });

  it('returns messages in their creation order', async () => {
    const conversation = await service.createConversation();

    const first = await service.addMessage(
      conversation.id,
      'First message',
      MessageRole.USER,
    );
    const second = await service.addMessage(
      conversation.id,
      'Second message',
      MessageRole.USER,
    );

    const messages = await service.listMessages(conversation.id);

    expect(messages.map((message) => message.id)).toEqual([first.id, second.id]);
  });

  it('throws when the conversation does not exist', async () => {
    await expect(
      service.getConversation('00000000-0000-4000-8000-000000000000'),
    ).rejects.toMatchObject({ status: 404 });
  });

  it('does not allow messages in a closed conversation', async () => {
    const conversation = await service.createConversation();
    await service.closeConversation(conversation.id);

    await expect(
      service.addMessage(conversation.id, 'This should fail', MessageRole.USER),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('closes a conversation and is safe to call more than once', async () => {
    const conversation = await service.createConversation();

    const closed = await service.closeConversation(conversation.id);
    const closedAgain = await service.closeConversation(conversation.id);

    expect(closed.status).toBe(ConversationStatus.CLOSED);
    expect(closed.closedAt).toBeInstanceOf(Date);
    expect(closedAgain.closedAt?.getTime()).toBe(closed.closedAt?.getTime());
  });

  it('rejects empty and oversized messages', async () => {
    const conversation = await service.createConversation();

    await expect(
      service.addMessage(conversation.id, '   ', MessageRole.USER),
    ).rejects.toMatchObject({ status: 400 });

    await expect(
      service.addMessage(conversation.id, 'a'.repeat(4001), MessageRole.USER),
    ).rejects.toMatchObject({ status: 400 });
  });
});
