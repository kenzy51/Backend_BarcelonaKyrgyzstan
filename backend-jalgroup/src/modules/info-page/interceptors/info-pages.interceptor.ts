import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { InfoPagesRepository } from '@modules/info-page/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class InfoPagesInterceptor implements NestInterceptor {
  constructor(private readonly _infoPagesRepository: InfoPagesRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const infoPage = await this._infoPagesRepository.findById(id);
    if (!infoPage)
      throw new NotFoundException(errorNameEnum.INFO_PAGE_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        infoPage,
      })),
    );
  }
}
