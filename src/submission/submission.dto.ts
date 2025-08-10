import { IsNotEmpty, IsString } from "class-validator"

export class submitAnswerDto{
    @IsString()
    @IsNotEmpty()
    userId:string
    @IsString()
    @IsNotEmpty()
    sessionId:string
    @IsString()
    @IsNotEmpty()
    canvaData:any
}

