import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ProductsRepository } from '../repositories';
import { ProductsStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ProductsInterceptor implements NestInterceptor {
  constructor(private readonly _productsRepository: ProductsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const product = await this._productsRepository.findById(id);
    if (!product || product.status !== ProductsStatuses.active)
      throw new NotFoundException(errorNameEnum.PRODUCT_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        product,
      })),
    );
  }
}
