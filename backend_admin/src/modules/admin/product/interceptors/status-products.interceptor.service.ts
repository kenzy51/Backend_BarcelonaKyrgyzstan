import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductsRepository } from '@src/modules/admin/product/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusProductsInterceptor implements NestInterceptor {
  constructor(private readonly _productsRepository: AdminProductsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    await this.validateIds(ids);

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        products: data,
      })),
    );
  }
  async validateIds(ids: number[]): Promise<void> {
    const validationPromises = ids.map(async (id: number) => {
      if (!isIdValid(id)) {
        throw new BadRequestException('Id ${id} должен быть целым числом');
      }
      const products = await this._productsRepository.findById(id);
      if (!products) {
        throw new NotFoundException('Products Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
