import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ProductCollectionsRepository } from '@modules/product-collection/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ProductCollectionsInterceptor implements NestInterceptor {
  constructor(
    private readonly _productCollectionsRepository: ProductCollectionsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const productCollection = await this._productCollectionsRepository.findById(
      id,
    );
    if (!productCollection)
      throw new NotFoundException(errorNameEnum.COLLECTION_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        productCollection,
      })),
    );
  }
}
