import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { OrderEntity } from '@src/entities';
import { PaginationQuery } from '@shared/dto';
import {
  OrdersStatuses,
  OrdersSubStatuses,
  PaymentMethods,
  ShippingMethods,
} from '@shared/enums';

export class ListOrdersResponseDto {
  @IsArray()
  @ApiProperty()
  items: OrderEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class OrdersQuery extends PaginationQuery {
  @ApiProperty({ example: ShippingMethods.delivery })
  @IsEnum(ShippingMethods)
  @IsOptional()
  shipping_method?: ShippingMethods;

  @ApiProperty({ example: PaymentMethods.card })
  @IsEnum(PaymentMethods)
  @IsOptional()
  payment_method?: PaymentMethods;

  @ApiProperty({ example: OrdersStatuses.active })
  @IsEnum(OrdersStatuses)
  @IsOptional()
  status?: OrdersStatuses;

  @ApiProperty({ example: OrdersSubStatuses.delivered })
  @IsEnum(OrdersSubStatuses)
  @IsOptional()
  sub_status?: OrdersSubStatuses;
}

export class StatusOrdersDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
