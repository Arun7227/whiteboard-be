import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { jwtStretegy } from './passport.jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/schemas/user.schema';
import { Teacher, TeacherSchema } from 'src/schemas/teacher.schema';
import { WsJwtGuard } from 'src/guards/ws-jwt.guard';

@Module({
  imports:[
    MongooseModule.forFeature([{name:User.name,schema:UserSchema},{name:Teacher.name,schema:TeacherSchema}]),
 JwtModule.registerAsync({
    inject:[ConfigService],
    useFactory:(config:ConfigService)=>({
      secret:config.get<string>('jwt_scret_key'),
      signOptions:{expiresIn:config.get<string>('jwt_expires_in')}
    })
   }),
  ],
  controllers: [AuthController],
  providers:
   [AuthService
    ,
         {
                  provide:"jwtRefersh",
                  inject:[ConfigService],
                  useFactory:(config:ConfigService)=>{
                    return new JwtService({
                    secret:config.get<string>('jwt_refresh_scret_key'),
                    signOptions:{expiresIn:config.get<string>('jwt_refresh_expires_in')},
                    })
                  }  
         },jwtStretegy,WsJwtGuard
            ],
  exports:[
    AuthService,WsJwtGuard,JwtModule
  ]
})
export class AuthModule {}
