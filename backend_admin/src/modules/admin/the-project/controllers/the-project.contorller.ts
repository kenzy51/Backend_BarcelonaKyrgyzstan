import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { AdminTheProjectService } from '../services/the-project.service';
import {
  CreateTheProjectDTO,
  TheProjectParamsDTO,
  UpdateTheProjectDTO,
} from '../dto/the-project.dto';
import { ApiAdminTheProject } from '../decorators/the-project.decorator';
import { ApiPostTheProjectDecorator } from '../decorators/post-the-project.decorator';
import { ApiPutTheProjectDecorator } from '../decorators/update-the-project.decorator';
import { ApiGetTheProjectDecorator } from '../decorators/get-the-project.decorator';
import { ApiDeleteTheProjectDecorator } from '../decorators/delete-the-project.decorator';

@ApiAdminTheProject()
@Controller('admin/the-project')
export class AdminTheProjectController {
  constructor(private readonly _theProjectService: AdminTheProjectService) {}

  @Post()
  @ApiPostTheProjectDecorator()
  createTheProject(@Body() dto: CreateTheProjectDTO) {
    return this._theProjectService.createTheProject(dto);
  }

  @Put(':id')
  @ApiPutTheProjectDecorator()
  updateTheProject(
    @Body() dto: UpdateTheProjectDTO,
    @Param() { id }: TheProjectParamsDTO,
  ) {
    return this._theProjectService.updateTheProject(Number(id), dto);
  }

  @Get()
  @ApiGetTheProjectDecorator()
  getTheProject() {
    return this._theProjectService.findTheProject();
  }

  @Delete(':id')
  @ApiDeleteTheProjectDecorator()
  removeTheProject(@Param() { id }: TheProjectParamsDTO) {
    return this._theProjectService.removeTheProject(Number(id));
  }
}
