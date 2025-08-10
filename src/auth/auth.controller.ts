import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, TeacherSignupDto } from './auth.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('signup')
  async signup(
    @Body() data:TeacherSignupDto
  ){
    return await this.authService.signup(data)
  }


  @Post('login')
  async Login(
    @Body() data:LoginDto
  ){
    const user=await this.authService.login(data)
    const authToken=this.authService.generateAccessToken(user)
    const refreshToken=this.authService.genrateRefreshToken(user)
    return {
      tokens:{
        authToken,refreshToken
      },
      user
    }
  }
}
