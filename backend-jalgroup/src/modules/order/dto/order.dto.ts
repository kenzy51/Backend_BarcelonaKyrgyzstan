import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  Min,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import {
  CombinedProductSizesType,
  OrderType,
  PaymentMethods,
  ProductSizeKeyType,
  ProductsShoesSizeKeyType,
  ShippingMethods,
} from '@shared/enums';
import { OrderEntity, ProductEntity } from '@src/entities';
import { Type } from 'class-transformer';
import { RecepientDTO } from '@shared/entities';

export class CreateOrdersDto {
  @IsArray()
  @ApiProperty({
    example: [
      {
        productId: 1,
        size: 'XL',
        quantity: 2,
      },
      {
        productId: 2,
        size: '39',
        quantity: 1,
      },
      {
        productId: 3,
        quantity: 2,
      },
    ],
  })
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => CreateOrderItemsDto)
  productIds: CreateOrderItemsDto[];

  @IsNotEmpty()
  @ApiProperty()
  @ValidateNested()
  @Type(() => RecepientDTO)
  recepient: RecepientDTO;

  @ApiProperty({ example: PaymentMethods.card, enum: PaymentMethods })
  @IsEnum(PaymentMethods)
  @IsNotEmpty()
  payment_method: PaymentMethods;

  @ApiProperty({ enum: OrderType, example: OrderType.buying })
  @IsEnum(OrderType)
  @IsNotEmpty()
  order_type: OrderType;

  @ApiProperty({ example: ShippingMethods.delivery, enum: ShippingMethods })
  @IsEnum(ShippingMethods)
  @IsNotEmpty()
  shipping_method?: ShippingMethods;
}

export class CreateOrderItemsDto {
  @IsNumber()
  @ApiProperty({ example: 1, required: true })
  @IsNotEmpty()
  productId: number;

  @ApiProperty()
  @IsOptional()
  size?: keyof CombinedProductSizesType;

  @IsNumber()
  @ApiProperty({ example: 1, required: true })
  @Min(1, { message: 'quantity must be at least 1' })
  @IsNotEmpty()
  quantity: number;
}

export class OrdersQuery extends PaginationQuery {
  @ApiProperty({
    required: false,
    enum: ShippingMethods,
  })
  @IsEnum(ShippingMethods)
  @IsOptional()
  shipping_method?: ShippingMethods;

  @ApiProperty({
    required: false,
    enum: PaymentMethods,
  })
  @IsEnum(PaymentMethods)
  @IsOptional()
  payment_method?: PaymentMethods;

  @ApiProperty({
    enum: OrderType,
    required: false,
  })
  @IsEnum(OrderType)
  @IsOptional()
  order_type?: OrderType;
}

export class ListOrdersResponseDto {
  @IsArray()
  @ApiProperty()
  items: OrderEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ArgumentCreateOrderItems {
  product: ProductEntity;
  quantity: number;
  size: keyof ProductSizeKeyType | keyof ProductsShoesSizeKeyType;
}
