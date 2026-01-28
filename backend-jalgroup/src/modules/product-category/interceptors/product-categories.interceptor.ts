import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ProductCategoriesRepository } from '@modules/product-category/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ProductCategoriesInterceptor implements NestInterceptor {
  constructor(
    private readonly _productCategoriesRepository: ProductCategoriesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const productCategories = await this._productCategoriesRepository.findById(
      id,
    );
    if (!productCategories)
      throw new NotFoundException(errorNameEnum.CATEGORY_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        productCategories,
      })),
    );
  }
}

@Injectable()
export class ProductCategoriesNameInterceptor implements NestInterceptor {
  constructor(
    private readonly _productsRepository: ProductCategoriesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const name = request.params.name;
    if (!name || name === 'null')
      throw new BadRequestException(errorNameEnum.NAME_MUST_BE_PROVIDED);
    const product = await this._productsRepository.findByName(name);
    if (!product) throw new NotFoundException(errorNameEnum.CATEGORY_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        product,
      })),
    );
  }
}
