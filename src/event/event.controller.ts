import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiConsumes } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import { CategoryService } from 'src/category/category.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { UpdateEventDto } from './dto/update-event.dto';
import { PaginationDto } from 'common/dto/pagination.dto';

@Controller('event')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth('access-token')
export class EventController {
  constructor(
    private eventService: EventService,
    private categoryService: CategoryService,
  ) {}

  @Post('/create')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('image', {
      limits: { fileSize: Math.pow(1024, 2) * 1 },
    }),
  )
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        image: { type: 'string', format: 'binary' },
        name: { type: 'string' },
        date: { type: 'string', format: 'date-time' },
        categoryId: { type: 'number' },
      },
    },
  })
  create(
    @UploadedFile() image: Express.Multer.File,
    @Body() dto: CreateEventDto,
    @Req() req: any,
  ) {
    const userId = req.user?.userId ?? 1;
    dto.image = image?.filename;
    return this.eventService.create(dto, userId);
  }

  @Get('/list')
  findAll(@Query() paginationDto: PaginationDto, @Req() req: any) {
    const userId = req.user.userId;
    return this.eventService.findUserAllEvent(paginationDto, userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: number, @Req() req: any) {
    const userId = req.user.userId;
    const event = await this.eventService.findUserOneEvent(id, userId);
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  @Put(':id')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(
            null,
            file.fieldname + '-' + uniqueSuffix + extname(file.originalname),
          );
        },
      }),
    }),
  )
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        image: { type: 'string', format: 'binary' },
        name: { type: 'string' },
        date: { type: 'string', format: 'date-time' },
        categoryId: { type: 'number' },
      },
    },
  })
  update(
    @Param('id') id: number,
    @UploadedFile() image: Express.Multer.File,
    @Body() updateEventDto: UpdateEventDto,
    @Req() req: any,
  ) {
    const userId = req.user.userId;
    if (image) {
      updateEventDto.image = image.filename;
    }
    return this.eventService.updateUserEvent(id, userId, updateEventDto);
  }

  @Delete(':id')
  delete(@Param('id') id: number, @Req() req: any) {
    const userId = req.user.userId;
    return this.eventService.deleteUserEvent(id, userId);
  }
}
