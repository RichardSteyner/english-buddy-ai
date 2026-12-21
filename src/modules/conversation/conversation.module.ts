import { Module } from '@nestjs/common';
import { ConversationController } from './controllers/conversation.controller';
import { CONVERSATION_REPOSITORY } from './repositories/conversation.repository';
import { InMemoryConversationRepository } from './repositories/in-memory-conversation.repository';
import { ConversationService } from './services/conversation.service';

@Module({
  controllers: [ConversationController],
  providers: [
    ConversationService,
    InMemoryConversationRepository,
    {
      provide: CONVERSATION_REPOSITORY,
      useExisting: InMemoryConversationRepository,
    },
  ],
  exports: [ConversationService],
})
export class ConversationModule {}
