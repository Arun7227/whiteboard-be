import {
  IsString,
  IsOptional,
  IsBoolean,
  IsDate,
  IsObject,
  IsNotEmpty,
  Validate,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Types } from 'mongoose';

// export class CreateSessionDto {
//   @IsString()
//   @IsNotEmpty()
//   classroomId: string;

//   // @IsString()
//   // @IsNotEmpty()
//   // @Validate(d=>Types.ObjectId.isValid(d),{message:"not a valid id"})
//   // createdBy: string;

// //   @IsOptional()
// //   @IsDate()
// //   @Type(() => Date)
// //   startTime?: Date;

// //   @IsOptional()
// //   @IsDate()
// //   @Type(() => Date)
// //   endTime?: Date;

// //   @IsOptional()
// //   @IsBoolean()
// //   isArchived?: boolean;

// //   @IsOptional()
// //   @IsObject()
// //   canvasState?: any;
// }
