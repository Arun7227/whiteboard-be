import { applyDecorators, SetMetadata } from '@nestjs/common';

export const RESPONSE_MESSAGE_METADATA = 'responseMessage';
export const RESPONSE_MESSAGE_STATUS_CODE = 'responseStatusCode';

export const ResponseMessage = (message: string, statusCode: number = 200) => {
  return applyDecorators(
    SetMetadata(RESPONSE_MESSAGE_METADATA, message),
    SetMetadata(RESPONSE_MESSAGE_STATUS_CODE, statusCode),
  );
};
