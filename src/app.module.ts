import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { jwtStretegy } from './auth/passport.jwt';
import { UsersModule } from './users/users.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ClassroomModule } from './classroom/classroom.module';
import { SubmissionModule } from './submission/submission.module';
import { RealtimeModule } from './realtime/realtime.module';
import { AttendanceModule } from './attendance/attendance.module';

@Module({
  imports: [  MongooseModule.forRoot(process.env.dbUrl ?? "mongodb://localhost/whiteboard"),ConfigModule.forRoot({
    isGlobal:true
  }),AuthModule, UsersModule, ClassroomModule, SubmissionModule, RealtimeModule, AttendanceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
