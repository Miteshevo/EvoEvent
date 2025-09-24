import { Injectable } from '@nestjs/common';
import { PaginationDto } from 'common/dto/pagination.dto';
import { EventService } from 'src/event/event.service';

@Injectable()
export class PublicService {
  constructor(private readonly eventService: EventService) {}

  findAllEvents(paginationDto: PaginationDto) {
    return this.eventService.getAllEvents(paginationDto);
  }

  findOneEvent(id: number) {
    return this.eventService.getEventById(id);
  }

  searchEventsByName(name: string) {
    return this.eventService.getEventByName(name);
  }
}
