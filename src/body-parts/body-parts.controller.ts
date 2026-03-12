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
import { BodyPartsService } from './body-parts.service';
import { CreateBodyPartDto } from './dto/create-body-part.dto';

@ApiTags('body-parts')
@Controller('body-parts')
export class BodyPartsController {
  constructor(private readonly bodyPartsService: BodyPartsService) {}

  @Get()
  @ApiOperation({ summary: '取得所有身體部位' })
  findAll() {
    return this.bodyPartsService.findAll();
  }

  @Post()
  @ApiOperation({ summary: '新增身體部位' })
  create(@Body() dto: CreateBodyPartDto) {
    return this.bodyPartsService.create(dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '刪除身體部位' })
  remove(@Param('id') id: string) {
    return this.bodyPartsService.remove(id);
  }
}
