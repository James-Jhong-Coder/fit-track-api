import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsUUID, IsOptional, IsArray, ValidateNested, IsInt, IsNumber, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateSetRecordDto {
  @ApiProperty()
  @IsUUID()
  exercise_id: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  set_number: number;

  @ApiPropertyOptional()
  @IsInt()
  @IsOptional()
  reps?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  weight?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  rpe?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  note?: string;
}

export class CreateWorkoutSessionDto {
  @ApiProperty({ example: '2026-03-15' })
  @IsDateString()
  date: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  training_plan_id?: string;

  @ApiPropertyOptional({ type: [CreateSetRecordDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSetRecordDto)
  @IsOptional()
  set_records?: CreateSetRecordDto[];
}
