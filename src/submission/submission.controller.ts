import { Body, Controller, Get, Param, Post, Request } from '@nestjs/common';
import { SubmissionService } from './submission.service';
import { Auth } from 'src/decorators/auth.decorator';
import { EventPattern, Payload } from '@nestjs/microservices';
import { mqServices } from 'src/rabbitmq/config';
import { submitAnswerDto } from './submission.dto';

@Controller('submission')
export class SubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}
  
  @Auth()
  @Post(':sessionId')
  async submitWork(
    @Param('sessionId') sessionId: string,
    @Body() data: { canvasData: any },
    @Request() req:any
  ) {
    const {user}=req
    return this.submissionService.submitWork(user.id, sessionId, data.canvasData);
  }

  @Get(':sessionId')
  async getSubmissions(@Param('sessionId') sessionId: string) {
    return this.submissionService.getSubmissions(sessionId);
  }

  @EventPattern(mqServices.SUBMISSION.patterns.submitAnswer)
  async handleSubmission(
    @Payload() data:submitAnswerDto
  ){
    const {userId,sessionId,canvaData}=data
   await this.submissionService.submitWork(userId,sessionId,canvaData)
  }

    @EventPattern(mqServices.SUBMISSION.patterns.saveTempWork)
  async handleSaveTempWork(
    @Payload() data:submitAnswerDto
  ){
    const {userId,sessionId,canvaData}=data
   await this.submissionService.saveTempWork(userId,sessionId,canvaData)
  }
}
