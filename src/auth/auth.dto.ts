import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsEmail, IsIn, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";
import { Role } from "./auth.enum";

export class TeacherSignupDto{
    @ApiProperty({
        default:"Arun Subramaniyan"
    })
    @IsString()
    @IsNotEmpty()
    name:string;

    @ApiProperty({
        default:"arunat1998@gmail.com"
    })
    @IsEmail()
    @IsString()
    @IsNotEmpty()
    email:string;

    @ApiProperty({
        default:Role.Teacher
    })
    @IsNotEmpty()
    @IsIn([Role.Teacher], { message: 'Only teachers are allowed to signup' })
    @Transform(({ value }) => value as Role)
    role:string


    @ApiProperty({
        default:"Programming"
    })
    @IsString()
    @IsNotEmpty()
    subject:string

    @ApiProperty({
        default:"ArunArun123"
    })
    @IsString()
    @MinLength(8)
    @MaxLength(15)
    password:string  
}

export class LoginDto{
    @ApiProperty({
        default:"arunat1998@gmail.com"
    })
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email:string

    @ApiProperty({
        default:"ArunArun123"
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(15)
    password:string  
}
