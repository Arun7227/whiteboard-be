import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Classroom } from 'src/schemas/classeroom.schema';
import { Session } from 'src/schemas/session.schema';
import { CreateClassroomDto } from './dto/createClass.dto';

@Injectable()
export class ClassroomService {
constructor(
    @InjectModel(Classroom.name) private classroomModel: Model<Classroom>,
    @InjectModel(Session.name) private sessionModel: Model<Session>,
  ) {}
async createClassroom(teacherId: string, data:CreateClassroomDto) {
    const created = await this.classroomModel.create({
        teacherId:teacherId,
        name:data.name,
        subject:data.subject,
        description:data?.description
    })
    return { classroomId: created._id.toString() };
  }
 async startSession(classroomId: string,teacherId:string) {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    const session = await this.sessionModel.create({
      classroomId,
      code,
      startTime: new Date(),
      canvasState: {},
      createdBy:teacherId
    })
    return { sessionId: session._id.toString(), code, message: 'Session started' };
  }
 async getSessionByCode(code: string) {
    return this.sessionModel.findOne({ code:code, endTime: null }).lean().exec();
  }
  
  async updateCanvasState(sessionId: string, canvasState: any) {
    const session = await this.sessionModel.findById(sessionId);
    if (!session) throw new BadRequestException('Session not found');
    session.canvasState = canvasState;
    await session.save();
  }
 async endSession(sessionId: string) {
    const session = await this.sessionModel.findById(sessionId);
    if (!session) throw new BadRequestException('Session not found');
    session.endTime = new Date();
    await session.save();
    return { message: 'Session ended' };
  }
  async getAllClassesForteacher(teacherId:string,page:number=1,limit:number=10){
      const skip=(page-1)*limit
      return await this.classroomModel.find({teacherId:teacherId})
  }
  async getAllSessionsForClass(userId:string,classRoomId?:string,page:number=1,limit:number=10){
      const skip=(page-1)*limit
      let where=classRoomId ? {classroomId:classRoomId,createdBy:userId} :{createdBy:userId}
      return await this.sessionModel.find(where).populate('classroomId','_id name')
  }
  async isSessionExist(sessionId:string){
      return await this.sessionModel.findById(sessionId)
  }
}
