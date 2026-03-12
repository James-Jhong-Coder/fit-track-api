import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateBodyPartDto {
  @ApiProperty({ example: '胸' })
  @IsString()
  @IsNotEmpty()
  name: string;
}
