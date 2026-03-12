import { Controller, Get, Post, Patch, Delete, Param, Body, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ExercisesService } from './exercises.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';
import { UpdateExerciseDto } from './dto/update-exercise.dto';

@ApiTags('exercises')
@Controller('exercises')
export class ExercisesController {
  constructor(private readonly exercisesService: ExercisesService) {}

  @Get()
  @ApiOperation({ summary: '取得所有動作（可依身體部位篩選）' })
  @ApiQuery({ name: 'bodyPartId', required: false })
  findAll(@Query('bodyPartId') bodyPartId?: string) {
    return this.exercisesService.findAll(bodyPartId);
  }

  @Post()
  @ApiOperation({ summary: '新增動作' })
  create(@Body() dto: CreateExerciseDto) {
    return this.exercisesService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: '編輯動作' })
  update(@Param('id') id: string, @Body() dto: UpdateExerciseDto) {
    return this.exercisesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '刪除動作' })
  remove(@Param('id') id: string) {
    return this.exercisesService.remove(id);
  }
}
