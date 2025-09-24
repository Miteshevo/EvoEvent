import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { Category } from './category.entity';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('category')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth('access-token')
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @Post('/create')
  create(@Body() createCategoryDto: CreateCategoryDto, @Req() req: any) {
    const userId = req.user.userId;
    return this.categoryService.create(createCategoryDto, userId);
  }

  @Get('/list')
  async findAll(@Req() req: any) {
    const userId = req.user.userId;
    const category = await this.categoryService.findUserAllCategory(userId);
    return category;
  }

  @Get(':id')
  async findOne(@Param('id') id: number, @Req() req: any) {
    const userId = req.user.userId;
    const category = await this.categoryService.findUserOneCategory(id, userId);
    if (!category) {
      throw new NotFoundException('Categry not found');
    }
    return category;
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
    @Req() req: any,
  ) {
    const userId = req.user.userId;

    return this.categoryService.updateUserCategory(
      id,
      userId,
      updateCategoryDto,
    );
  }

  @Delete(':id')
  async delete(@Param('id') id: number, @Req() req: any) {
    const userId = req.user.userId;
    return this.categoryService.deleteUserCategory(id, userId);
  }
}
