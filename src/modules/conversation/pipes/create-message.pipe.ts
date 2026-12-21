import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { CreateMessageDto, MAX_MESSAGE_LENGTH } from '../dto/create-message.dto';

@Injectable()
export class CreateMessagePipe implements PipeTransform<unknown, CreateMessageDto> {
  transform(value: unknown): CreateMessageDto {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      throw new BadRequestException('Request body must be an object');
    }

    const content = (value as Record<string, unknown>).content;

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

    return { content: normalizedContent };
  }
}
