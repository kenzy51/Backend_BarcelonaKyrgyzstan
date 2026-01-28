import {
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductCategoriesRepository } from '@modules/admin/product-category/repositories';

@Injectable()
export class CreateProductCategoriesInterceptor implements NestInterceptor {
  constructor(
    private readonly _productCategoriesRepository: AdminProductCategoriesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const name = request.body.name;
    const productCategory = await this._productCategoriesRepository.findByName(
      name.ru,
    );
    if (productCategory)
      throw new ConflictException(
        'Product Categories с таким name уже существует.',
      );

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
