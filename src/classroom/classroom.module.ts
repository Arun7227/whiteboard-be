import { Module } from '@nestjs/common';
import { ClassroomService } from './classroom.service';
import { ClassroomController } from './classroom.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Classroom, ClassroomSchema } from 'src/schemas/classeroom.schema';
import { Session, SessionSchema } from 'src/schemas/session.schema';
import { AttendanceModule } from 'src/attendance/attendance.module';
import { SubmissionModule } from 'src/submission/submission.module';

@Module({
    imports: [
    MongooseModule.forFeature([
      { name: Classroom.name, schema: ClassroomSchema},
      { name: Session.name, schema: SessionSchema },
    ]),
  ],
  controllers: [ClassroomController],
  providers: [ClassroomService],
  exports:[ClassroomService]
})
export class ClassroomModule {}
