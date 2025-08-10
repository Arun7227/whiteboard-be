import { IsNotEmpty, IsString } from "class-validator";

export class markuserJoinedDto{
    @IsString()
    @IsNotEmpty()
    sessionId:string

    @IsString()
    @IsNotEmpty()
    userId:string
}

export class markuserLeftDto extends markuserJoinedDto{}