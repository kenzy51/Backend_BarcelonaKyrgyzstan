import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminChampionshipsRepository } from '@src/modules/admin/championship/repositories';

@Injectable()
export class DeleteChampionshipInterceptor implements NestInterceptor {
  constructor(
    private readonly _championshipRepository: AdminChampionshipsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const championship = await this._championshipRepository.findById(id);
    if (!championship) throw new NotFoundException('Championship Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Championship Deleted Successfully.',
      })),
    );
  }
}
