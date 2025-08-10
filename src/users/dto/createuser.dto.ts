import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength, Validate } from "class-validator";
import { Types } from "mongoose";
import { Role } from "src/auth/auth.enum";
export class createStudentDto{
     @ApiProperty({
            default:"Arun Subramaniyan"
        })
        @IsString()
        @IsNotEmpty()
        name:string;
    
        @ApiProperty({
            default:"arun@gmail.com"
        })
        @IsEmail()
        @IsString()
        @IsNotEmpty()
        email:string;
    
        @ApiProperty({
            default:Role.Student
        })
        @Transform(({ value }) => value === undefined || value === null ? Role.Student : value)
        @IsOptional()
        @IsIn([ Role.Student], { message: 'Invalid role provided only students' })
        role: Role;
        
        @ApiProperty({
            default:"68988668be5e1acc1f9a7d5a"
        })
        @IsString()
        @IsNotEmpty()
        @Validate(d=>Types.ObjectId.isValid(d),{message:"not a valid id"})
        classRoomId:string
        
        @ApiProperty({
            default:"c"
        })
        @IsOptional()
        @IsNotEmpty()
        section:string
    
}