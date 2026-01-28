import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminOrdersRepository } from '@src/modules/admin/order/repositories';

@Injectable()
export class StatusOrdersInterceptor implements NestInterceptor {
  constructor(private readonly _ordersRepository: AdminOrdersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    ids.map(async (id: number) => {
      const orders = await this._ordersRepository.findById(id);
      if (!orders) throw new NotFoundException('Orders Не найден');
    });

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        orders: data,
      })),
    );
  }
}
