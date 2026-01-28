import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductsRepository } from '@modules/admin/product/repositories';

@Injectable()
export class DeleteProductsInterceptor implements NestInterceptor {
  constructor(private readonly _productsRepository: AdminProductsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const product = await this._productsRepository.findById(id);
    if (!product) throw new NotFoundException('Products Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Product Is Deleted Successfully.',
      })),
    );
  }
}
