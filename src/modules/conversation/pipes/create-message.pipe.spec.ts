import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { CreateMessagePipe } from './create-message.pipe';

describe('CreateMessagePipe', () => {
  const pipe = new CreateMessagePipe();

  it('trims and returns a valid message body', () => {
    expect(pipe.transform({ content: '  Hello there  ' })).toEqual({
      content: 'Hello there',
    });
  });

  it.each([
    null,
    undefined,
    [],
    'not-an-object',
    {},
    { content: 42 },
    { content: '   ' },
    { content: 'a'.repeat(4001) },
  ])('rejects an invalid message body: %s', (value) => {
    expect(() => pipe.transform(value)).toThrow(BadRequestException);
  });
});
