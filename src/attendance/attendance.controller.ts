import { Controller, Get, Param } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { mqServices } from 'src/rabbitmq/config';
import { markuserJoinedDto, markuserLeftDto } from './attendance.dto';
import { Auth } from 'src/decorators/auth.decorator';
import { Role } from 'src/auth/auth.enum';
import { Types } from 'mongoose';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @EventPattern(mqServices.ATTENDANCE.patterns.markUserJoined)
  async handleMarkUserJoined(
    @Payload() data:markuserJoinedDto
  ){
    const {sessionId,userId}=data
    await this.attendanceService.markUserJoined(sessionId,userId)
  }
    @EventPattern(mqServices.ATTENDANCE.patterns.markUserLeft)
  async handleMarkUserLeft(
    @Payload() data:markuserLeftDto
  ){
    const {sessionId,userId}=data
    await this.attendanceService.markUserLeft(sessionId,userId)
  }
  @Auth(Role.Teacher)
  @Get('/:sessionId')
  async getAttendanceForSession(
    @Param('sessionId') sessionId
  ){
     return this.attendanceService.getAllAttendanceForSession(sessionId)
  }
}
