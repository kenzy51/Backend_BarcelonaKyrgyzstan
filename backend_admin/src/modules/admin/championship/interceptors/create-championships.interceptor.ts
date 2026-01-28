import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminChampionshipsRepository } from '@modules/admin/championship/repositories';

@Injectable()
export class CreateChampionshipsInterceptor implements NestInterceptor {
  constructor(
    private readonly _championshipsRepository: AdminChampionshipsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const currentChampionship = await this._championshipsRepository.find();
    if (currentChampionship.length)
      throw new ConflictException(
        'Table "Championship" exists in the database',
      );

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const championshipTitle = await this._championshipsRepository.findByTitle(
      title.ru,
    );
    if (championshipTitle)
      throw new ConflictException('Championship с таким title уже существует.');
    const championship = await this._championshipsRepository.findByTitle(
      title.ru,
    );
    if (championship)
      throw new ConflictException('Championship с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
