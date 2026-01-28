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
import { AdminFundersRepository } from '@modules/admin/funder/repositories';

@Injectable()
export class UpdateFundersInterceptor implements NestInterceptor {
  constructor(private readonly _fundersRepository: AdminFundersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const funder = await this._fundersRepository.findById(id);
    if (!funder) throw new NotFoundException('Funder Не найден');
    const name = request.body.name;
    if (name) {
      const funderName = await this._fundersRepository.findByName(name.ru);
      if (funderName)
        throw new ConflictException('Funder с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
