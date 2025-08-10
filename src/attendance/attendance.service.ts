import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Mongoose, Types } from 'mongoose';
import { Attendance } from '../schemas/attendance.schema';
import { ClassroomService } from 'src/classroom/classroom.service';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectModel(Attendance.name) private attendanceModel: Model<Attendance>,
    private readonly classRoomService:ClassroomService
  ) {}

  async markUserJoined(sessionId: string, userId: string) {
    const existing = await this.attendanceModel.findOne({ sessionId:sessionId, user:userId, active: true });
    if (!existing) {
      const attendance = new this.attendanceModel({ sessionId:sessionId, user:userId, active: true, joinedAt: new Date() });
      await attendance.save();
    }
  }

  async markUserLeft(sessionId: string, userId: string) {
    await this.attendanceModel.updateOne(
      { sessionId:sessionId, user:userId, active: true },
      { active: false, leftAt: new Date() },
    );
  }
  
  async getAttendanceForSession(sessionId: string) {
    return this.attendanceModel.find({ sessionId });
  }

  async getAllAttendanceForSession(sessionId: string) {
    const isSessionExist=this.classRoomService.isSessionExist(sessionId)
    if(!isSessionExist){
      throw new NotFoundException('session not found')
    }
    return this.attendanceModel.find({ sessionId:sessionId }).populate('user', 'name').populate('sessionId','code');
  }
}
