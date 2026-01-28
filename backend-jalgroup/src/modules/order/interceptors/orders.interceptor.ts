import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { OrdersRepository } from '@modules/order/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class OrdersInterceptor implements NestInterceptor {
  constructor(private readonly _productsRepository: OrdersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const order = await this._productsRepository.findById(id);
    if (!order) throw new NotFoundException(errorNameEnum.ORDER_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        order,
      })),
    );
  }
}
