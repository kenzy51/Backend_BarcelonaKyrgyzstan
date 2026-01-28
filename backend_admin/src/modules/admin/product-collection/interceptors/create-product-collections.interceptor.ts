import {
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductCollectionsRepository } from '@modules/admin/product-collection/repositories';

@Injectable()
export class CreateProductCollectionsInterceptor implements NestInterceptor {
  constructor(
    private readonly _productCollectionsRepository: AdminProductCollectionsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const name = request.body.name;
    const productCollection =
      await this._productCollectionsRepository.findByName(name.ru);
    if (productCollection)
      throw new ConflictException(
        'Product Collections с таким name уже существует.',
      );

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
