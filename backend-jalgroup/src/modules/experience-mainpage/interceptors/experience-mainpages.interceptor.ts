import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ExperienceMainpagesRepository } from '@modules/experience-mainpage/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ExperienceMainpagesInterceptor implements NestInterceptor {
  constructor(
    private readonly _experienceMainpagesRepository: ExperienceMainpagesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const experienceMainpage =
      await this._experienceMainpagesRepository.findById(id);
    if (!experienceMainpage)
      throw new NotFoundException(errorNameEnum.INFO_PAGE_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        experienceMainpage,
      })),
    );
  }
}
