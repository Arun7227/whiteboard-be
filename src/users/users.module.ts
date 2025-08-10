import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { AuthModule } from 'src/auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/schemas/user.schema';
import { Student, StudentSchema } from 'src/schemas/student.schema';

@Module({
  imports:[ MongooseModule.forFeature([{name:User.name,schema:UserSchema},{name:Student.name,schema:StudentSchema}]),AuthModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
