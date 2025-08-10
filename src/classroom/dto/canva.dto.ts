import { IsNotEmpty, IsString } from "class-validator";

export class updateCanvaDto{
    @IsString()
    @IsNotEmpty()
    sessionId:string

    @IsString()
    @IsNotEmpty()
    canvastate:any
}