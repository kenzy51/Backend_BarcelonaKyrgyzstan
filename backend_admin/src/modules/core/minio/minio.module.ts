import { Module } from '@nestjs/common';
import { MinioSevrice } from './minio.service';
import { MinioController } from './minio.controller';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [MinioController],
  providers: [MinioSevrice],
  imports: [JwtModule],
  exports: [MinioSevrice],
})
export class MinioModule {}
