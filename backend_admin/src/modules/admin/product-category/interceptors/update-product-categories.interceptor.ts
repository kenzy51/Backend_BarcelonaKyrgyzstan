import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductCategoriesRepository } from '@modules/admin/product-category/repositories';

@Injectable()
export class UpdateProductCategoriesInterceptor implements NestInterceptor {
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
    const productCategory =
      await this._productCategoriesRepository.findById(id);
    if (!productCategory)
      throw new NotFoundException('Product Categories Не найден');

    const name = request.body.name;
    const projectCategory = await this._productCategoriesRepository.findByName(
      name.ru,
    );
    if (projectCategory)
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
