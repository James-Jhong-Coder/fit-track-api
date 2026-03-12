import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsArray, IsUUID } from 'class-validator';

export class UpdateTrainingPlanDto {
  @ApiPropertyOptional({ example: '胸肩訓練' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ type: [String], description: '動作 ID 陣列（完整覆蓋）' })
  @IsArray()
  @IsUUID('all', { each: true })
  @IsOptional()
  exercise_ids?: string[];
}
