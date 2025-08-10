import { Body, Controller, Get, Param, Post, Query, Request } from '@nestjs/common';
import { ClassroomService } from './classroom.service';
import { CreateClassroomDto } from './dto/createClass.dto';
import { Auth } from 'src/decorators/auth.decorator';
import { Role } from 'src/auth/auth.enum';
import { EventPattern, Payload } from '@nestjs/microservices';
import { mqServices } from 'src/rabbitmq/config';
import { updateCanvaDto } from './dto/canva.dto';

@Controller('classroom')
export class ClassroomController {
  constructor(private readonly classroomService: ClassroomService) {}

  @Auth(Role.Teacher)
  @Post('create')
  async createClassroom(
    @Body() data: CreateClassroomDto,
    @Request() req:any
  ) {
     const {user}=req
    return this.classroomService.createClassroom(user._id,data);
  }
  @Auth(Role.Teacher)
  @Get('get-all')
  async getAllClasses(
    @Request() req:any,
    @Query() queries:{page?:number,limit?:number}
  ){
   const{page,limit} =queries
   const {user}=req
   return await this.classroomService.getAllClassesForteacher(user._id,page,limit)
  }

  @Auth(Role.Teacher)
  @Post(':classroomId/session/start')
  async startSession(@Param('classroomId') classroomId: string, @Request() req:any) {
      const {user}=req
    return await this.classroomService.startSession(classroomId,user._id);
  }
 @Auth(Role.Teacher)
  @Get('get-sessions')
  async getAllSessions(@Query('classroomId') classroomId: string,@Request() req:any) {
    const {user}=req
    return await this.classroomService.getAllSessionsForClass(user._id,classroomId);
  }

  @EventPattern(mqServices.SUBMISSION.patterns.endSession)
  async endSession( @Payload() data:{ sessionId: string}) {
    const {sessionId}=data
    return this.classroomService.endSession(sessionId);
  }
  @EventPattern(mqServices.CANVA.patterns.canvaDrawUpdate)
  async handleCanvaUpdate(
    @Payload() data:updateCanvaDto
  ){
    const{sessionId,canvastate} = data
    await this.classroomService.updateCanvasState(sessionId,canvastate)
  }


}
