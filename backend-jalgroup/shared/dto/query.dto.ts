import { IsNumber, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { IAccessPayload } from '@src/modules/auth/interface';

export class PaginationQuery {
  @IsNumber()
  @Transform(({ value }) => +value)
  @IsOptional()
  skip?: number;

  @IsNumber()
  @Transform(({ value }) => +value)
  @IsOptional()
  limit?: number;
}

export class UserRequest {
  user: IAccessPayload;
}
