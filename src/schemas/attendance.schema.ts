import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Session } from './session.schema';
import { Student } from './student.schema';
import { User } from './user.schema';


@Schema({ timestamps: true,versionKey:false })
export class Attendance {
  @Prop({ type: Types.ObjectId, ref: Session.name, required: true })
  sessionId: Types.ObjectId;

  @Prop({ required: true,type: Types.ObjectId, ref: User.name})
  user: Types.ObjectId;  // student or teacher ID

  @Prop({ default: Date.now })
  joinedAt: Date;

  @Prop({ default: null })
  leftAt?: Date;  

  @Prop({ default: true })
  active: boolean; 
}

export const AttendanceSchema = SchemaFactory.createForClass(Attendance);
