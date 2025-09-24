import { Controller, Get, Param, Query } from '@nestjs/common';
import { PublicService } from './public.service';
import { plainToInstance } from 'class-transformer';
import { ResponseEventDto } from 'src/event/dto/response-event.dto';
import { PaginatedResponseDto, PaginationDto } from 'common/dto/pagination.dto';
import { Event } from 'src/event/event.entity';
import { ApiQuery } from '@nestjs/swagger';

@Controller('public')
export class PublicController {
  constructor(private readonly publicService: PublicService) {}

  @Get('/events/list')
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of items per page',
  })
  async findAllEvents(@Query() paginationDto: PaginationDto) {
    const events = await this.publicService.findAllEvents(paginationDto);
    return plainToInstance(ResponseEventDto, events);
  }

  @Get('/events/:id')
  findOne(@Param('id') id: string) {
    return this.publicService.findOneEvent(+id);
  }

  @Get('/events/search/:name')
  searchEventsByName(@Param('name') name: string) {
    return this.publicService.searchEventsByName(name);
  }
}
