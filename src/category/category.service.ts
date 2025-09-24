import {
  HttpException,
  Injectable,
  NotFoundException,
  Req,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './category.entity';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';
import { User } from 'src/users/users.entity';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(dto: CreateCategoryDto, userId: number) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const category = this.categoryRepo.create({ name: dto.name, user });
    return this.categoryRepo.save(category);
  }

  findAll(): Promise<Category[]> {
    return this.categoryRepo.find();
  }

  findUserAllCategory(userId: number): Promise<Category[]> {
    return this.categoryRepo.find({
      relations: ['user'],
      where: { user: { id: userId } },
    });
  }

  findUserOneCategory(id: number, userId: number): Promise<Category | null> {
    return this.categoryRepo.findOne({
      relations: ['user'],
      where: { id: id, user: { id: userId } },
    });
  }

  async findOne(id: number): Promise<Category> {
    const categoryData = await this.categoryRepo.findOneBy({ id });
    if (!categoryData) {
      throw new HttpException('Category not found', 404);
    }
    return categoryData;
  }

  async update(id: number, data: any): Promise<any> {
    await this.categoryRepo.update(id, data);
    return this.categoryRepo.findOne({ where: { id } });
  }

  async updateUserCategory(
    id: number,
    userId: number,
    data: UpdateCategoryDto,
  ) {
    const findCategory = await this.categoryRepo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!findCategory)
      throw new NotFoundException('Category not found in your added list.');

    await this.categoryRepo.update(
      {
        id: id,
        user: { id: userId },
      },
      { ...data },
    );

    return this.categoryRepo.findOne({ where: { id } });
  }

  async deleteUserCategory(id: number, userId: number) {
    const findCategory = await this.categoryRepo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!findCategory)
      throw new NotFoundException('Category not found from your added list');

    this.categoryRepo.delete(id);
    return [];
  }
}
