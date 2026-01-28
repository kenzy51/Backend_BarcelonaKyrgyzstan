import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { SchoolManagementsRepository } from '@modules/school-management/repositories';
import { SchoolManagementsStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class SchoolManagementsInterceptor implements NestInterceptor {
  constructor(
    private readonly _schoolManagementsRepository: SchoolManagementsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const schoolManagement = await this._schoolManagementsRepository.findById(
      id,
    );
    if (
      !schoolManagement ||
      schoolManagement.status !== SchoolManagementsStatuses.active
    )
      throw new NotFoundException(errorNameEnum.SCHOOL_MANAGEMENT_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        schoolManagement,
      })),
    );
  }
}
