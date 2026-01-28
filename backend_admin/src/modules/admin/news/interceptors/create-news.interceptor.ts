import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { isArray, isURL } from 'class-validator';
import { AdminNewsRepository } from '@modules/admin/news/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateNewsInterceptor implements NestInterceptor {
  constructor(private readonly _newsRepository: AdminNewsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const images = request.body.images;
    if (images) await validateImages(images);
    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const news = await this._newsRepository.findByTitle(title.ru);
    if (news) throw new ConflictException('News с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }

  async validateImages(images: string[]): Promise<void> {
    if (!isArray(images))
      throw new BadRequestException('Поле "images" должно быть массивом');
    const validationPromises = images.map(async (image: string) => {
      if (!isURL(image)) {
        throw new BadRequestException(`Id ${image} must be url`);
      }
    });

    await Promise.all(validationPromises);
  }
}
