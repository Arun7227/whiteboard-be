import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Submission } from 'src/schemas/submission.schema';

@Injectable()
export class SubmissionService {
 constructor(@InjectModel(Submission.name) private submissionModel: Model<Submission>) {}
  async submitWork(studentId: string, sessionId: string, canvasData: any) {
    const submission = new this.submissionModel({ studentId:studentId, sessionId:sessionId, canvasData:canvasData,isTemp:false});
    await submission.save();
    return { message: 'Submission saved', submissionId: submission._id.toString() };
  }
    async getTempWork(studentId: string, sessionId: string) {
    const temp = await this.submissionModel.findOne({ studentId:studentId, sessionId:sessionId, isTemp: true });
    return temp?.canvasData || null;
  }
async saveTempWork(studentId: string, sessionId: string, canvasData: any) {
    await this.submissionModel.updateOne(
      { studentId:studentId, sessionId:sessionId, isTemp: true },
      { $set: { canvasData, updatedAt: new Date() } },
      { upsert: true }
    );
  }

  async getSubmissions(sessionId: string) {
    return this.submissionModel.find({ sessionId });
  }
}
