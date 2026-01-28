import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductCategoriesRepository } from '@modules/admin/product-category/repositories';

@Injectable()
export class DeleteProductCategoriesInterceptor implements NestInterceptor {
  constructor(
    private readonly _productCategoriesRepository: AdminProductCategoriesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const product = await this._productCategoriesRepository.findById(id);
    if (!product) throw new NotFoundException('Product Categories Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Product Category Is Deleted Successfully.',
      })),
    );
  }
}
