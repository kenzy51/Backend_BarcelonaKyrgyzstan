import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { SocialNetworksRepository } from '@modules/social-network/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class SocialNetworksInterceptor implements NestInterceptor {
  constructor(
    private readonly _socialNetworksRepository: SocialNetworksRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const socialNetwork = await this._socialNetworksRepository.findById(id);
    if (!socialNetwork)
      throw new NotFoundException(errorNameEnum.SOCIAL_NETWORK_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        socialNetwork,
      })),
    );
  }
}
