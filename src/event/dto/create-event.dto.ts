import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsOptional } from 'class-validator';

export class CreateEventDto {
  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @IsOptional()
  image?: string;

  @ApiProperty({ example: 'One Direction Concert' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2025-09-22T12:00:00Z',
  })
  @Type(() => Date)
  @IsNotEmpty()
  date: Date;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNotEmpty()
  categoryId: number;
}
