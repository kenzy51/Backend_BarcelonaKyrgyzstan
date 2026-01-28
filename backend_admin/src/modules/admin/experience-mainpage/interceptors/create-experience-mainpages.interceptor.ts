import {
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminExperienceMainpagesRepository } from '@modules/admin/experience-mainpage/repositories';

@Injectable()
export class CreateExperienceMainpagesInterceptor implements NestInterceptor {
  constructor(
    private readonly _experienceMainpagesRepository: AdminExperienceMainpagesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const currentExperienceMainpage =
      await this._experienceMainpagesRepository.find();
    if (currentExperienceMainpage.length)
      throw new ConflictException(
        'Table "Experience Mainpage" exists in the database',
      );
    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
