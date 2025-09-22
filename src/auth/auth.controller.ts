import {
  Controller,
  Post,
  Body,
  BadRequestException,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiResponse,
} from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    if (!loginDto) {
      throw new BadRequestException('Invalid request body');
    }

    const { email, password } = loginDto;

    return this.authService.login(email, password);
  }

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    if (!registerDto) {
      throw new BadRequestException('Invalid request body');
    }

    const { email, password } = registerDto;
    return this.authService.register(email, password);
  }
}
