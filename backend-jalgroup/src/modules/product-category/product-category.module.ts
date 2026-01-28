import { Module } from '@nestjs/common';
import { ProductCategoryEntity } from '@src/entities';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductCategoriesService } from './services';
import { ProductCategoryController } from './controllers';
import { ProductCategoriesRepository } from './repositories';

@Module({
  imports: [TypeOrmModule.forFeature([ProductCategoryEntity])],
  providers: [ProductCategoriesService, ProductCategoriesRepository],
  controllers: [ProductCategoryController],
})
export class ProductCategoryModule {}
