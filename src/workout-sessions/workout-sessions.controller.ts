import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { WorkoutSessionsService } from './workout-sessions.service';
import { CreateWorkoutSessionDto } from './dto/create-session.dto';

@ApiTags('workout-sessions')
@Controller('workout-sessions')
export class WorkoutSessionsController {
  constructor(
    private readonly workoutSessionsService: WorkoutSessionsService,
  ) {}

  @Get('last')
  @ApiOperation({ summary: '取得最近一次訓練紀錄' })
  findLast() {
    return this.workoutSessionsService.findLast();
  }

  @Get(':id')
  @ApiOperation({ summary: '取得單一訓練紀錄' })
  findOne(@Param('id') id: string) {
    return this.workoutSessionsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: '建立訓練紀錄（含組數）' })
  create(@Body() dto: CreateWorkoutSessionDto) {
    return this.workoutSessionsService.create(dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '刪除訓練紀錄' })
  remove(@Param('id') id: string) {
    return this.workoutSessionsService.remove(id);
  }
}
