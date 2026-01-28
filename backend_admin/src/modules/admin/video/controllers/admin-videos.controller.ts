import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminVideos,
  ApiGetListVideosDecorator,
  ApiGetVideoIdDecorator,
  ApiPostCreateVideosDecorator,
  ApiPutUpdateVideosDecorator,
  ApiDeleteHardVideoDecorator,
} from '@modules/admin/video/decorators';
import { AdminVideosService } from '@modules/admin/video/services';
import {
  CreateVideosDto,
  ListVideosResponseDto,
  VideosQuery,
  UpdateVideosDto,
} from '@modules/admin/video/dto/admin.video.dto';
import { VideoEntity } from '@src/entities';

@Controller('admin/videos')
@ApiAdminVideos()
export class AdminVideosController {
  constructor(private readonly _videoService: AdminVideosService) {}

  @ApiPostCreateVideosDecorator()
  @Post()
  async createVideos(
    @Body() createVideosDto: CreateVideosDto,
  ): Promise<VideoEntity> {
    return this._videoService.createVideos(createVideosDto);
  }

  @ApiPutUpdateVideosDecorator()
  @Put(':id')
  async updateVideos(
    @Body() updateVideosDto: UpdateVideosDto,
    @Param('id') id: number,
  ): Promise<VideoEntity> {
    return this._videoService.updateVideos(updateVideosDto, id);
  }

  @ApiGetListVideosDecorator()
  @Get()
  async listVideos(
    @Query() query: VideosQuery,
  ): Promise<ListVideosResponseDto> {
    return this._videoService.listVideos(query.skip, query.limit);
  }

  @ApiGetVideoIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardVideoDecorator()
  @Delete('/delete/:id')
  async hardDeleteVideo(@Param('id') id: string): Promise<void> {
    return this._videoService.hardDeleteVideo(id);
  }
}
