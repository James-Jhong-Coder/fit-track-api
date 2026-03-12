import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsArray, IsUUID } from 'class-validator';

export class CreateTrainingPlanDto {
  @ApiProperty({ example: '胸肩訓練' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ type: [String], description: '動作 ID 陣列' })
  @IsArray()
  @IsUUID('all', { each: true })
  @IsOptional()
  exercise_ids?: string[];
}
