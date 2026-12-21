import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { MessageRole } from '../domain/message.entity';
import { CreateMessageDto } from '../dto/create-message.dto';
import { CreateMessagePipe } from '../pipes/create-message.pipe';
import { ConversationService } from '../services/conversation.service';

@Controller('conversations')
export class ConversationController {
  constructor(private readonly conversationService: ConversationService) {}

  @Post()
  createConversation() {
    return this.conversationService.createConversation();
  }

  @Get()
  listConversations() {
    return this.conversationService.listConversations();
  }

  @Get(':id/messages')
  listMessages(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {
    return this.conversationService.listMessages(id);
  }

  @Post(':id/messages')
  addMessage(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Body(new CreateMessagePipe()) body: CreateMessageDto,
  ) {
    return this.conversationService.addMessage(id, body.content, MessageRole.USER);
  }

  @Patch(':id/close')
  closeConversation(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ) {
    return this.conversationService.closeConversation(id);
  }

  @Get(':id')
  getConversation(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {
    return this.conversationService.getConversation(id);
  }
}
