import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumberString, IsOptional, IsPositive, Min } from "class-validator";

export class PaginationDto {
    @IsOptional()
    @Type(() => Number)
    @Min(5, { message: 'Number of items must be at least 5' })
    @ApiProperty({ default: 10, required: false,description: 'Number of items per page' })
    limit: number;

    @IsOptional()
    @Type(() => Number)
    @Min(1, { message: 'Page number must be at least 1' })
    @ApiProperty({ default: 1, required: false, description: 'Page number' })
    page: number;

}

export class PaginatedResponseDto<T> {
  @ApiProperty({ description: 'Array of items' })
  data: T[];

  @ApiProperty({ description: 'Total number of items' })
  total: number;

  @ApiProperty({ description: 'Current page number' })
  page: number;

  @ApiProperty({ description: 'Number of items per page' })
  limit: number;

  @ApiProperty({ description: 'Total number of pages' })
  totalPages: number;
}