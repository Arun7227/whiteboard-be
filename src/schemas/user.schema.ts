import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { Role } from "src/auth/auth.enum";

@Schema({ timestamps: true,versionKey:false })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ type: String, enum: Role, required: true })
  role: Role;

  @Prop({ required: true })
  password: string;

  @Prop({ type: Types.ObjectId, ref: 'Teacher' })
  teacher?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Student' })
  student?: Types.ObjectId;
}

export const UserSchema = SchemaFactory.createForClass(User);