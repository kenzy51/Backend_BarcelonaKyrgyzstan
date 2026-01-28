import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminFinreportsRepository } from '@modules/admin/finreport/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateFinreportsInterceptor implements NestInterceptor {
  constructor(
    private readonly _finreportsRepository: AdminFinreportsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const finreportTitle = await this._finreportsRepository.findByTitle(
      title.ru,
    );
    if (finreportTitle)
      throw new ConflictException('Finreport с таким title уже существует.');
    const finreport = await this._finreportsRepository.findByTitle(title.ru);
    if (finreport)
      throw new ConflictException('Finreport с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
