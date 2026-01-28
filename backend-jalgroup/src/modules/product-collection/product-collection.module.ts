import { Module } from '@nestjs/common';
import { ProductCollectionEntity } from '@src/entities';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductCollectionsService } from './services';
import { ProductCollectionController } from './controllers';
import { ProductCollectionsRepository } from './repositories';

@Module({
  imports: [TypeOrmModule.forFeature([ProductCollectionEntity])],
  providers: [ProductCollectionsService, ProductCollectionsRepository],
  controllers: [ProductCollectionController],
})
export class ProductCollectionModule {}
