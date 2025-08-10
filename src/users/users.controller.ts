import { Body, Controller, Get, Post, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { Auth } from 'src/decorators/auth.decorator';
import { Role } from 'src/auth/auth.enum';
import { createStudentDto } from './dto/createuser.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Auth(Role.Teacher)
  @Post('create-student')
  async createStudent(
    @Body() data:createStudentDto,
    @Request() req:any
  ){
    const {user}=req
    return await this.usersService.createStudent(data,user._id)
  }
  @Auth(Role.Teacher)
  @Get('get-students')
  async getStudents(
    @Request() req:any
  ){
    const {user}=req
    return await this.usersService.getStudents(user._id)
  }
}
