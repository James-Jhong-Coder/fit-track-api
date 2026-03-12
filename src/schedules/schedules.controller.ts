import { Controller, Get, Post, Delete, Param, Body, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { SchedulesService } from './schedules.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';

@ApiTags('schedules')
@Controller('schedules')
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  @Get()
  @ApiOperation({ summary: '取得排程（可依日期篩選）' })
  @ApiQuery({ name: 'date', required: false, example: '2026-03-15' })
  findByDate(@Query('date') date?: string) {
    return this.schedulesService.findByDate(date);
  }

  @Post()
  @ApiOperation({ summary: '新增排程' })
  create(@Body() dto: CreateScheduleDto) {
    return this.schedulesService.create(dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '刪除排程' })
  remove(@Param('id') id: string) {
    return this.schedulesService.remove(id);
  }
}
