import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Put,
  Req,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Controller('user')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth('access-token')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('/get')
  async get(@Req() req: any) {
    const loggedInUserId = req.user.userId;

    return this.usersService.findOneById(loggedInUserId);
  }

  @Put('/update')
  // @ApiResponse({ type: [UpdateUserDto], description: 'User updated',status:200 })
  async update(
    @Req() req: any,
    @Body(new ValidationPipe()) updateUserDto: UpdateUserDto,
  ) {
    const loggedInUserId = req.user.userId;

    const user = await this.usersService.findOneById(loggedInUserId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (updateUserDto.password) {
      const saltOrRounds = 10;
      updateUserDto.password = await bcrypt.hash(
        updateUserDto.password,

        saltOrRounds,
      );
    }

    return this.usersService.update(loggedInUserId, updateUserDto);
  }

  @Delete('/delete')
  async delete(@Req() req: any) {
    const loggedInUserId = req.user.userId;

    const user = await this.usersService.findOneById(loggedInUserId);
    if (!user) {
      throw new NotFoundException('User does not exist!');
    }

    return this.usersService.delete(loggedInUserId);
  }
}
