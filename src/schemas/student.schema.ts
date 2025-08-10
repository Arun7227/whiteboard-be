import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from './user.schema';
import { Classroom } from './classeroom.schema';


@Schema({
        timestamps:true,versionKey:false
})
export class Student {
  @Prop({ type: Types.ObjectId, ref: User.name, unique: true, required: true })
  user: Types.ObjectId;

  @Prop()
  section?: string;

  @Prop({ type: Types.ObjectId, ref: Classroom.name, unique: true, required: true  })
  class: Types.ObjectId;

 @Prop({ type: Types.ObjectId})
  createdBy: Types.ObjectId;
}

export const StudentSchema = SchemaFactory.createForClass(Student);