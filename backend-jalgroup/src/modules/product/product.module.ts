import { Module } from '@nestjs/common';
import { ProductsController } from '@modules/product/controllers';
import { ProductService } from './services';
import { ProductsRepository } from './repositories';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  ProductCategoryEntity,
  ProductCollectionEntity,
  ProductEntity,
} from '@src/entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductEntity,
      ProductCategoryEntity,
      ProductCollectionEntity,
    ]),
  ],
  providers: [ProductService, ProductsRepository],
  controllers: [ProductsController],
  exports: [ProductsRepository],
})
export class ProductModule {}
