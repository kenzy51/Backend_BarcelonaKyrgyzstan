import { createApiPropertyDecorator } from '@nestjs/swagger/dist/decorators/api-property.decorator';

export const ApiMultipleFilesProperty = FileProperty.bind(null, true);
export const ApiSinglFileProperty = FileProperty.bind(null, false);

function FileProperty(array = false) {
  const type = array ? 'array' : 'file';
  return createApiPropertyDecorator({
    description: 'Upload files',
    type: type,
    required: false,
    items: {
      type: 'string',
      format: 'binary',
    },
  });
}
