import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { Column, OneToOne } from 'typeorm';

export class UpdateCategoryDto {
  @IsNotEmpty()
  @ApiProperty({
    example: 'Singing Concert',
  })
  name: string;
}
