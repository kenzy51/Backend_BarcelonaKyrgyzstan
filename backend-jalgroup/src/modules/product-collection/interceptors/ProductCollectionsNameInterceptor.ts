import { errorNameEnum } from '@constants/error';
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { ProductCollectionsRepository } from '../repositories';

@Injectable()
export class ProductCollectionsNameInterceptor implements NestInterceptor {
  constructor(
    private readonly _productsRepository: ProductCollectionsRepository,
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
    if (!product)
      throw new NotFoundException(errorNameEnum.COLLECTION_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        product,
      })),
    );
  }
}
