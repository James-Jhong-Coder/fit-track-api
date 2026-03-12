import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TrainingPlansService } from './training-plans.service';
import { CreateTrainingPlanDto } from './dto/create-training-plan.dto';
import { UpdateTrainingPlanDto } from './dto/update-training-plan.dto';

@ApiTags('training-plans')
@Controller('training-plans')
export class TrainingPlansController {
  constructor(private readonly trainingPlansService: TrainingPlansService) {}

  @Get()
  @ApiOperation({ summary: '取得所有課表（含動作）' })
  findAll() {
    return this.trainingPlansService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: '取得單一課表' })
  findOne(@Param('id') id: string) {
    return this.trainingPlansService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: '新增課表' })
  create(@Body() dto: CreateTrainingPlanDto) {
    return this.trainingPlansService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: '編輯課表' })
  update(@Param('id') id: string, @Body() dto: UpdateTrainingPlanDto) {
    return this.trainingPlansService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '刪除課表' })
  remove(@Param('id') id: string) {
    return this.trainingPlansService.remove(id);
  }
}
