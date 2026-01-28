import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductCollectionsRepository } from '@src/modules/admin/product-collection/repositories';

@Injectable()
export class StatusProductCollectionsInterceptor implements NestInterceptor {
  constructor(
    private readonly _productCollectionsRepository: AdminProductCollectionsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    ids.map(async (id: number) => {
      const productCollections =
        await this._productCollectionsRepository.findById(id);
      if (!productCollections)
        throw new NotFoundException('Product Collections Не найден');
    });

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        productCollections: data,
      })),
    );
  }
}
