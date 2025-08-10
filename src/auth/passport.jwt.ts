import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { AuthService } from "./auth.service";

@Injectable()
export class jwtStretegy extends PassportStrategy(Strategy){
  constructor(
    private configservice:ConfigService,
    private readonly authservice:AuthService
  ){
    super({
        jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),
        ignoreExpiration:false,
        secretOrKey:configservice.get<string>('jwt_scret_key') || ''
    })
  }
 async validate(payload){
     const {email,id}=payload;
     const user=await this.authservice.validateUser(email)
     if(!user){
        throw new UnauthorizedException('user not found')
     }
     return user
  }
}