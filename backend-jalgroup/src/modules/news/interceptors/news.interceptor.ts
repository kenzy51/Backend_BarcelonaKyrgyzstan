import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { NewsRepository } from '@src/modules/news/repositories';
import { validate as uuidValidate, version as uuidVersion } from 'uuid';
import { NewsAndCommentAmountResponseDto } from '../dto';
import { NewsStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class NewsInterceptor implements NestInterceptor {
  constructor(private readonly _newsRepository: NewsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    if (!(uuidValidate(id) && uuidVersion(id) === 4)) {
      throw new BadRequestException(errorNameEnum.INVALID_UUID_FORMAT);
    }
    const news = await this._newsRepository.findById(id);
    if (!news || news.status !== NewsStatuses.active)
      throw new NotFoundException(errorNameEnum.NEWS_NOT_FOUND);
    const commentAmount = news.comments.length;
    const newsAndCommentAmount: NewsAndCommentAmountResponseDto = Object.assign(
      news,
      { commentAmount },
    );

    return next.handle().pipe(
      map(() => ({
        news: newsAndCommentAmount,
      })),
    );
  }
}
