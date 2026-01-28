import { Module } from '@nestjs/common';
import { OrderController } from '@modules/order/controllers';
import { OrdersService } from './services';
import { OrdersRepository } from './repositories';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity, OrderItemEntity } from '@src/entities';
import { ProductModule, UserModule } from '@src/modules';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderEntity, OrderItemEntity]),
    ProductModule,
    UserModule,
    JwtModule,
  ],
  providers: [OrdersService, OrdersRepository],
  controllers: [OrderController],
  exports: [OrdersRepository, OrdersService],
})
export class OrdersModule {}
