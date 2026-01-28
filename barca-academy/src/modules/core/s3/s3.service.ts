import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { s3 } from '@src/modules/core/s3/config';
import process from 'process';

@Injectable()
export class S3Service {
  private readonly _logger = new Logger(S3Service.name);
  constructor() {}
  async s3_upload(
    file: Buffer,
    bucket: string,
    name: string,
    mimetype: string,
  ) {
    const params = {
      Bucket: bucket,
      Key: String(name),
      Body: file,
      ACL: 'public-read',
      ContentType: mimetype,
      ContentDisposition: 'inline',
      CreateBucketConfiguration: {
        LocationConstraint: process.env.S3_BUCKET_REGION,
      },
    };
    try {
      return await s3.upload(params).promise();
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  async s3_delete(path: string) {
    const AWS_S3_BUCKET = process.env.S3_BUCKET_NAME;
    return s3
      .deleteObject({
        Bucket: AWS_S3_BUCKET,
        Key: path.split('.com/')[1],
      })
      .promise();
  }
}
