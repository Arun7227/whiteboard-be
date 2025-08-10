import { Module } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Attendance, AttendanceSchema } from 'src/schemas/attendance.schema';
import { ClassroomModule } from 'src/classroom/classroom.module';

@Module({
  imports:[ MongooseModule.forFeature([{name:Attendance.name,schema:AttendanceSchema}]),ClassroomModule],
  controllers: [AttendanceController],
  providers: [AttendanceService],
  exports:[AttendanceService]
})
export class AttendanceModule {}
