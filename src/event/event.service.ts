import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEventDto } from './dto/create-event.dto';
import { Event } from './event.entity';
import { Category } from 'src/category/category.entity';
import { User } from 'src/users/users.entity';
import { PaginatedResponseDto, PaginationDto } from 'common/dto/pagination.dto';

@Injectable()
export class EventService {
  constructor(
    @InjectRepository(Event)
    private eventRepo: Repository<Event>,

    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(dto: CreateEventDto, userId: number) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const categoryId = dto.categoryId;
    const category = await this.categoryRepo.findOne({
      where: { id: categoryId, user: { id: userId } },
    });
    if (!category)
      throw new NotFoundException('Category not found in your added list.');

    const eventData = this.eventRepo.create({
      name: dto.name,
      date: dto.date,
      image: dto.image,
      category,
      user,
    });
    return this.eventRepo.save(eventData);
  }

  async getAllEvents(
    paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<Event>> {
    const page = paginationDto.page || 1;
    const limit = paginationDto.limit || 10;
    const skip = (page - 1) * limit;

    const [data, total] = await this.eventRepo.findAndCount({
      skip,
      take: limit,
      relations: {
        category: true,
      },
    });

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async getEventById(id: number): Promise<Event | null> {
    return this.eventRepo.findOne({
      relations: {
        category: true,
      },
      where: { id },
    });
  }

  async getEventByName(name: string): Promise<Event[]> {
    return this.eventRepo.find({
      relations: {
        category: true,
      },
      where: { name },
    });
  }

  async findUserOneEvent(id: number, userId: number): Promise<Event | null> {
    return this.eventRepo.findOne({
      relations: ['user', 'category'],
      where: { id: id, user: { id: userId } },
    });
  }

  async findUserAllEvent(
    paginationDto,
    userId: number,
  ): Promise<PaginatedResponseDto<Event>> {
    const limit = paginationDto.limit || 10;
    const page = paginationDto.page || 1;
    const skip = (page - 1) * limit;

    console.log(paginationDto, page);

    const [data, total] = await this.eventRepo.findAndCount({
      skip,
      take: limit,
      relations: ['user', 'category'],
      where: { user: { id: userId } },
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async updateUserEvent(id: number, userId: number, data: any): Promise<any> {
    const event = await this.eventRepo.findOne({
      relations: ['user'],
      where: { id: id, user: { id: userId } },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    if (data.categoryId) {
      const category = await this.categoryRepo.findOne({
        where: { id: data.categoryId, user: { id: userId } },
      });
      if (!category) {
        throw new NotFoundException('Category not found in your added list.');
      }
      data.category = category;
      delete data.categoryId;
    }

    await this.eventRepo.update(id, data);
    return this.eventRepo.findOne({ where: { id } });
  }

  async deleteUserEvent(id: number, userId: number) {
    const event = await this.eventRepo.findOne({
      relations: ['user'],
      where: { id: id, user: { id: userId } },
    });
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return this.eventRepo.delete(id);
  }
}
