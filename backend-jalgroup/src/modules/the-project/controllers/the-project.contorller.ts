import { Controller, Get } from '@nestjs/common';
import { ApiGetTheProjectDecorator } from '../decorators/get-the-project.decorator';
import { TheProjectService } from '../services/the-project.service';
import { ApiTheProject } from '../decorators/the-project.decorator';

@Controller('the-project')
@ApiTheProject()
export class TheProjectController {
  constructor(private readonly _theProjectService: TheProjectService) {}

  @Get()
  @ApiGetTheProjectDecorator()
  getTheProject() {
    return this._theProjectService.findTheProject();
  }
}
