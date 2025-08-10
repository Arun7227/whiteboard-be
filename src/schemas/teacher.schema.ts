import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { User } from "./user.schema";


@Schema({
    timestamps:true,versionKey:false
})
export class Teacher {
  @Prop({ type: Types.ObjectId, ref: User.name, unique: true, required: true })
  user: Types.ObjectId;

  @Prop()
  subject?: string;
}

export const TeacherSchema = SchemaFactory.createForClass(Teacher);