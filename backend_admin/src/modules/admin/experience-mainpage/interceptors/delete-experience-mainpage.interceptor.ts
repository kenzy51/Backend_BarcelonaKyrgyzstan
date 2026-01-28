import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminExperienceMainpagesRepository } from '@src/modules/admin/experience-mainpage/repositories';

@Injectable()
export class DeleteExperienceMainpageInterceptor implements NestInterceptor {
  constructor(
    private readonly _experienceMainpageRepository: AdminExperienceMainpagesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const experienceMainpage =
      await this._experienceMainpageRepository.findById(id);
    if (!experienceMainpage)
      throw new NotFoundException('Experience Mainpage Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Experience Mainpage Deleted Successfully.',
      })),
    );
  }
}
