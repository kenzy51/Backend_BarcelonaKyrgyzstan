import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProjectsRepository } from '@src/modules/admin/project/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusProjectsInterceptor implements NestInterceptor {
  constructor(private readonly _projectsRepository: AdminProjectsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    await this.validateIds(ids);

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        projects: data,
      })),
    );
  }

  async validateIds(ids: number[]): Promise<void> {
    const validationPromises = ids.map(async (id: number) => {
      if (!isIdValid(id)) {
        throw new BadRequestException('Id ${id} должен быть целым числом');
      }
      const project = await this._projectsRepository.findById(id);
      if (!project) {
        throw new NotFoundException('Projects Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
