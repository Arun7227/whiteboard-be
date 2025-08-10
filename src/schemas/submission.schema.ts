import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Session } from './session.schema';
import { Student } from './student.schema';


@Schema({ timestamps: true,versionKey:false })
export class Submission {
  @Prop({ type: Types.ObjectId, ref: Session.name, required: true })
  sessionId:Types.ObjectId;

  @Prop({ required: true,type: Types.ObjectId, ref: Student.name })
  studentId:Types.ObjectId;

  @Prop({ type: Object, required: true }) // stores Excalidraw JSON data
  canvasData: any;

  @Prop({ type: Boolean,default:true }) // stores Excalidraw JSON data
  isTemp: Boolean;

  @Prop({ default: Date.now })
  submittedAt: Date;
}

export const SubmissionSchema = SchemaFactory.createForClass(Submission);
