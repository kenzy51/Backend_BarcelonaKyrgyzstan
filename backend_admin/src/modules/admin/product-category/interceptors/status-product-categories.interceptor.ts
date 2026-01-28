import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductCategoriesRepository } from '@src/modules/admin/product-category/repositories';

@Injectable()
export class StatusProductCategoriesInterceptor implements NestInterceptor {
  constructor(
    private readonly _productCategoriesRepository: AdminProductCategoriesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    ids.map(async (id: number) => {
      const productCategories =
        await this._productCategoriesRepository.findById(id);
      if (!productCategories)
        throw new NotFoundException('Product Categories Не найден');
    });

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        productCategories: data,
      })),
    );
  }
}
