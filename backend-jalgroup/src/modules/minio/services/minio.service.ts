import * as Minio from 'minio';
import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';

export class MFileDto {
  buffer: Buffer;
  mimetype: string;
  originalname: string;
  size: number;

  constructor(file: Express.Multer.File | MFileDto) {
    this.buffer = file.buffer;
    this.mimetype = file.mimetype;
    this.originalname = file.originalname;
    this.size = file.size;
  }
}

@Injectable()
export class MinioSevrice {
  private bucket: string;
  private readonly minioHost: string;
  private readonly minioClient: Minio.Client;

  constructor(private readonly config: ConfigService) {
    this.minioHost = config.get('minio.endPoint');
    this.minioClient = this.getMinioClient();
  }

  private getMinioClient() {
    const config: Minio.ClientOptions = {
      endPoint: this.minioHost,
      accessKey: this.config.get('minio.accessKey'),
      secretKey: this.config.get('minio.secretKey'),
      useSSL: this.config.get('minio.useSSL'),
      port: this.config.get('minio.port'),
    };
    return new Minio.Client(config);
  }

  async uploadFile(file: Express.Multer.File, bucket = 'dev') {
    try {
      this.bucket = bucket;
      const uploadFileName = await this.saveFile(file);
      return { url: this.cimpileLink(uploadFileName) };
    } catch (err) {
      console.log(err);
      return {
        uploaded: false,
        message: err.message,
      };
    }
  }

  private cimpileLink(fileName: string) {
    const http = this.config.get<boolean>('production') ? 'https' : 'http';
    return `${http}://${this.config.get('minio.viewHost')}/${
      this.bucket
    }/${fileName}`;
  }

  private generateFileName(): string {
    const number = Math.floor(Math.random() * 10000);
    const code = number.toString().padStart(4, '0');
    const timestamp = new Date().getTime().toString();
    const prefix = timestamp.substr(timestamp.length - 8);

    return `${prefix}-${code}`;
  }

  private async filterFile(file: MFileDto): Promise<MFileDto> {
    const mimetype = file.mimetype;
    const newName = this.generateFileName();
    const type = file.originalname.slice(file.originalname.lastIndexOf('.'));
    return new MFileDto({
      buffer: file.buffer,
      originalname: `${newName}${type}`,
      mimetype,
      size: file.size,
    });
  }

  private async saveFile(file: MFileDto) {
    const chekExistsBucket = await this.minioClient.bucketExists(this.bucket);
    if (!chekExistsBucket) {
      await this.minioClient.makeBucket(this.bucket);
      const policy = {
        Version: '2012-10-17',
        Statement: [
          {
            Sid: 'PublicReadGetObject',
            Effect: 'Allow',
            Principal: '*',
            Action: 's3:GetObject',
            Resource: `arn:aws:s3:::${this.bucket}/*`,
          },
        ],
      };
      const policyString = JSON.stringify(policy);
      await this.minioClient.setBucketPolicy(this.bucket, policyString);
    }
    const compileFile = await this.filterFile(file);
    await this.minioClient.putObject(
      this.bucket,
      compileFile.originalname,
      compileFile.buffer,
      0,
      {
        'Content-Type': compileFile.mimetype,
      },
    );
    return compileFile.originalname;
  }
}
