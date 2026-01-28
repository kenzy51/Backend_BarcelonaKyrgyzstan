import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminServiceItemsRepository } from '@src/modules/admin/service-item/repositories';

@Injectable()
export class DeleteServiceItemInterceptor implements NestInterceptor {
  constructor(
    private readonly _serviceItemRepository: AdminServiceItemsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const serviceItem = await this._serviceItemRepository.findById(id);
    if (!serviceItem) throw new NotFoundException('Service Item Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Service Item Deleted Successfully.',
      })),
    );
  }
}
