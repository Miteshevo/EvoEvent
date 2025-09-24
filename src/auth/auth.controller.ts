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
import { ApiBody, ApiProperty } from '@nestjs/swagger';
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

  @Post('refresh')
  @ApiBody({ schema: { properties: { refreshToken: { type: 'string' } } } })
  async refresh(@Body('refreshToken') refreshToken: string) {
    const tokens = await this.authService.refresh(refreshToken);
    return tokens;
  }

  @Post('logout')
  async logout(@Body() body: { userId: number }) {
    return this.authService.removeRefreshToken(body.userId);
  }
}
