import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from './user.schema';


@Schema({ timestamps: true,versionKey:false })
export class Classroom {
  @Prop({ type: Types.ObjectId, ref: User.name, required: true}) teacherId:Types.ObjectId;
  @Prop({ required: true }) name: string;
  @Prop() subject: string;
  @Prop() description?: string;
}

export const ClassroomSchema = SchemaFactory.createForClass(Classroom);
