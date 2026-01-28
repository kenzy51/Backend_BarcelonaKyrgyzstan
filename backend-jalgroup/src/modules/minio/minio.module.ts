import { Module } from '@nestjs/common';
import { MinioSevrice } from './services/minio.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  providers: [MinioSevrice],
  exports: [MinioSevrice],
})
export class MinioModule {}
