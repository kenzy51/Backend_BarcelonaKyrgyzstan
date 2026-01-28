import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminOrdersRepository } from '@modules/admin/order/repositories';

@Injectable()
export class OrdersInterceptor implements NestInterceptor {
  constructor(private readonly _productsRepository: AdminOrdersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const order = await this._productsRepository.findById(id);
    if (!order) throw new NotFoundException('Orders Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        order,
      })),
    );
  }
}
