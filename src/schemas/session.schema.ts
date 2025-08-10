import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Classroom } from './classeroom.schema';
import { User } from './user.schema';


@Schema({ timestamps: true,versionKey:false })
export class Session {
  @Prop({ type: Types.ObjectId, ref: Classroom.name, required: true })
  classroomId: Types.ObjectId;

  @Prop({ required: true, unique: true })
  code: string; 

  @Prop({ default: null })
  startTime: Date;

  @Prop({ default: null })
  endTime: Date;

  @Prop({ default: false })
  isArchived: boolean;

  @Prop({ type: Object, default: {} }) // canvas JSON state here
  canvasState: any;

  
 @Prop({ type: Types.ObjectId,ref:User.name})
  createdBy: Types.ObjectId;
}

export const SessionSchema = SchemaFactory.createForClass(Session);
