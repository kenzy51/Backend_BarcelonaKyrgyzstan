import * as Minio from 'minio';
import sharp from 'sharp';
import { ConfigService } from '@nestjs/config';
import { BadRequestException, Injectable } from '@nestjs/common';
import { MFileDto } from './dto/mfile.dto';
import { DeleteFileDto } from './dto/delete.dto';
import { getFileName } from '@utils/file.utils';
import { isArray, isString } from 'class-validator';
import { ResizeDto } from './dto/upload.dto';

@Injectable()
export class MinioSevrice {
  private readonly bucket: string;
  private readonly minioHost: string;
  private readonly minioClient: Minio.Client;

  constructor(private readonly config: ConfigService) {
    this.bucket = config.get('minio.bucket');
    this.minioHost = config.get('minio.endPoint');
    this.minioClient = this.getMinioClient();
  }

  private getMinioClient() {
    const config: Minio.ClientOptions = {
      endPoint: this.config.get('minio.endPoint'),
      accessKey: this.config.get('minio.accessKey'),
      secretKey: this.config.get('minio.secretKey'),
      useSSL: this.config.get('minio.useSSL'),
      port: this.config.get('minio.port'),
    };
    return new Minio.Client(config);
  }

  async uploadFiles(files: Express.Multer.File[]) {
    try {
      const uploadQueuePromises: Promise<string>[] = [];
      for (const file of files) {
        uploadQueuePromises.push(this.saveFile(file));
      }
      const filesNames = await Promise.all(uploadQueuePromises);
      const urls = filesNames.map((fileName) => this.cimpileLink(fileName));
      return { urls };
    } catch (err) {
      console.log(err);
      return {
        uploaded: false,
        message: err.message,
      };
    }
  }

  async uploadFile(file: Express.Multer.File, dto: ResizeDto) {
    try {
      const uploadFileName = await this.saveFile(file, dto);
      return { url: this.cimpileLink(uploadFileName) };
    } catch (err) {
      console.log(err);
      return {
        uploaded: false,
        message: err.message,
      };
    }
  }

  async deleteFile(fileDto: DeleteFileDto) {
    try {
      const { file } = fileDto;
      await this.minioClient.statObject(this.bucket, file);
      await this.minioClient.removeObject(this.bucket, file);
      return {
        deleted: true,
      };
    } catch (err) {
      console.log(err);
      return {
        deleted: false,
        message: err.message,
      };
    }
  }

  async deleteFilesByLink(fileLink: string[] | string) {
    if (!fileLink) return;
    if (isArray(fileLink)) {
      for (const file of fileLink) {
        const fileName = getFileName(file);

        await this.deleteFile({ file: fileName });
      }
    } else if (isString(fileLink)) {
      const fileName = getFileName(fileLink);
      await this.deleteFile({ file: fileName });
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

  private async filterFile(
    file: MFileDto,
    resizeDto: ResizeDto,
  ): Promise<MFileDto> {
    const mimetype = file.mimetype;
    const currentFileType = file.mimetype.split('/')[1];
    const newName = this.generateFileName();
    const type = file.originalname.slice(file.originalname.lastIndexOf('.'));
    if (mimetype.includes('image')) {
      if (currentFileType != 'svg+xml') {
        const buffer = await this.convertToWebp(file.buffer, resizeDto);
        return new MFileDto({
          buffer,
          originalname: `${newName}.webp`,
          mimetype: 'image/webp',
        });
      }
      return new MFileDto({
        buffer: file.buffer,
        originalname: `${newName}.svg`,
        mimetype,
      });
    }
    return new MFileDto({
      buffer: file.buffer,
      originalname: `${newName}${type}`,
      mimetype,
    });
  }

  private async convertToWebp(bufferFile: Buffer, resizeDto: ResizeDto = {}) {
    try {
      const {
        maxWidth: queryWidth,
        maxHeight: queryHieght,
        preserveAspectRatio = true,
      } = resizeDto;

      const maxWidth = Number(queryWidth) || 2048;
      const maxHeight = Number(queryHieght) || 1080;

      if (isNaN(maxWidth) || isNaN(maxHeight))
        throw new BadRequestException(
          'Invalid query parametrs queryWidth or queryHieght',
        );

      const metadata = await sharp(bufferFile).metadata();

      const currentWidth = metadata.width;
      const currentHeight = metadata.height;

      let width = currentWidth;
      let height = currentHeight;
      console.log(currentWidth, maxWidth, '====', currentHeight, maxHeight);
      if (preserveAspectRatio !== 'false') {
        // Сохранение соотношения сторон
        console.log(1);
        if (currentWidth > maxWidth || currentHeight > maxHeight) {
          const aspectRatio = currentWidth / currentHeight;

          if (currentWidth > currentHeight) {
            width = maxWidth;
            height = Math.round(maxWidth / aspectRatio);
          } else {
            height = maxHeight;
            width = Math.round(maxHeight * aspectRatio);
          }
        }
      } else {
        // Игнорирование соотношения сторон
        if (currentWidth > maxWidth) {
          width = maxWidth;
        }
        if (currentHeight > maxHeight) {
          height = maxHeight;
        }
      }
      console.log(preserveAspectRatio, width, height);
      return sharp(bufferFile)
        .resize({
          width,
          height,
          withoutEnlargement: true,
        })
        .webp()
        .toBuffer();
    } catch (error) {
      throw error;
    }
  }

  private async saveFile(file: MFileDto, resizeDto?: ResizeDto) {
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
    const compileFile = await this.filterFile(file, resizeDto);
    await this.minioClient.putObject(
      this.bucket,
      compileFile.originalname,
      compileFile.buffer,
      {
        'Content-Type': compileFile.mimetype,
      },
    );
    return compileFile.originalname;
  }
}
