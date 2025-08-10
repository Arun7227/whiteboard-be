import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateClassroomDto {
  @ApiProperty({
    default:"5th standard"
  })
  @IsNotEmpty()
  @IsString()
  name: string;
  @ApiProperty({
    default:"drawing"
  })
  @IsNotEmpty()
  @IsString()
  subject: string;
  @ApiProperty({
    default:"drwaing class for 5th students"
  })
  @IsNotEmpty()
  @IsString()
  @IsOptional()
  @IsString()
  description?: string;
}
