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
import { AdminChampionshipsRepository } from '@modules/admin/championship/repositories';

@Injectable()
export class UpdateChampionshipsInterceptor implements NestInterceptor {
  constructor(
    private readonly _championshipsRepository: AdminChampionshipsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const championship = await this._championshipsRepository.findById(id);
    if (!championship) throw new NotFoundException('Championship Не найден');
    const title = request.body.title;
    if (title) {
      const championshipTitle = await this._championshipsRepository.findByTitle(
        title.ru,
      );
      if (championshipTitle)
        throw new ConflictException(
          'Championship с таким title уже существует.',
        );
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
