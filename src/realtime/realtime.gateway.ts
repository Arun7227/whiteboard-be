import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ClassroomService } from '../classroom/classroom.service';
import { AttendanceService } from 'src/attendance/attendance.service';
import { Inject, UseGuards } from '@nestjs/common';
import { WsJwtGuard } from 'src/guards/ws-jwt.guard';
import { Role } from 'src/auth/auth.enum';
import { SubmissionService } from 'src/submission/submission.service';
import { mqServices } from 'src/rabbitmq/config';
import { ClientProxy } from '@nestjs/microservices';
import { markuserJoinedDto, markuserLeftDto } from 'src/attendance/attendance.dto';
import { updateCanvaDto } from 'src/classroom/dto/canva.dto';
import { submitAnswerDto } from 'src/submission/submission.dto';

@WebSocketGateway({ cors: { origin: '*' } })
@UseGuards(WsJwtGuard)
export class RealtimeGateway  {
  private sessionCache: Map<string, any> = new Map();
  private drawPermissions: Map<string, boolean> = new Map();
  private activeUsers: Map<string, boolean> = new Map();
  
  @WebSocketServer()
  server: Server;

  constructor(
    private classroomService: ClassroomService,
    private readonly attendanceService: AttendanceService,
    private readonly submissionService:SubmissionService,
    @Inject(mqServices.ATTENDANCE.name) private readonly attendanceMq:ClientProxy,
    @Inject(mqServices.SUBMISSION.name) private readonly submissionMq:ClientProxy,
    @Inject(mqServices.CANVA.name) private readonly canvaMq:ClientProxy,
  ) {}

  @SubscribeMessage('joinSession')
  async handleJoinSession(
    @MessageBody() data: { code: string },
    @ConnectedSocket() client: Socket,
  ) {
    const user = (client as any).user;
    if (!user) {
      client.emit('error', { message: 'Unauthorized' });
      return;
    }
  if (!data.code) {
    client.emit('error', { message: 'Session code is required' });
    return;
  }
    if (!data.code) {
            client.emit('error', { message: 'session code is required' });
            return
    }
    let session = await this.classroomService.getSessionByCode(data.code);
    if (!session) {
      client.emit('error', { message: 'Session not found or ended' });
      return;
    }
    if(!this.sessionCache.has(data.code)){
            this.sessionCache.set(data.code, session);
    }
    client.join(data.code);
    if(!this.activeUsers.get(`${data.code}:${user._id}`)){
      this.activeUsers.set(`${data.code}:${user._id}`,user)
     this.attendanceMq.emit(mqServices.ATTENDANCE.patterns.markUserJoined,{sessionId:session._id.toString(),userId:user.id} as markuserJoinedDto)
    }
    client.to(data.code).emit('userJoined', {
      userName: user.name,
      message: 'user joined',
    });
    client.emit('canvasState', session.canvasState);
  }

  @SubscribeMessage('drawingUpdate')
async handleDrawingUpdate(
  @MessageBody() data: { code: string; canvasData: any },
  @ConnectedSocket() client: Socket,
) {
  console.log('drawing',data.canvasData)
  const user = (client as any).user;
   if (!user) {
      client.emit('error', { message: 'Unauthorized' });
      return;
   }
  if (!data.code) {
    client.emit('error', { message: 'Session code is required' });
    return;
  }
 const session=this.sessionCache.get(data.code)
if (!session) {
      client.emit('error', { message: 'Session not found' });
      return;
   }
  const canDraw = this.drawPermissions.get(`${session._id}:${user.id}`);
  if (!canDraw && user.role!==Role.Teacher) {
    client.emit('error', { message: 'You do not have draw permission' });
    return;
  }

  if (user.role === Role.Teacher) {
    // Teacher's drawing is broadcast
    this.canvaMq.emit(mqServices.CANVA.patterns.canvaDrawUpdate,{sessionId:session._id,canvastate:data.canvasData} as updateCanvaDto)
    client.to(data.code).emit('drawingUpdate', data.canvasData);
  } else {
    // Student's drawing stays private (just save/update their own canvas)
    this.submissionMq.emit(mqServices.SUBMISSION.patterns.saveTempWork,{userId:user.id,sessionId:session._id,canvaData:data.canvasData} as submitAnswerDto)    
  }
}

  // Teacher grants drawing permission to all students
  @SubscribeMessage('grantDrawPermission')
  async handleGrantDrawPermission(
    @MessageBody() data: { code: string },
    @ConnectedSocket() client: Socket,
  ) {
    const user = (client as any).user;
    if (!user) {
      client.emit('error', { message: 'Unauthorized' });
      return;
    }
  if (!data.code) {
    client.emit('error', { message: 'Session code is required' });
    return;
  }
     const session=this.sessionCache.get(data.code)
    if (!session) {
      client.emit('error', { message: 'Session not found' });
      return;
   }

    // Role validation: Only teacher can grant permission
    
    if (user.role!==Role.Teacher) {
      client.emit('error', { message: 'Only teacher can grant permissions' });
      return;
    }
    const students = await this.attendanceService.getAttendanceForSession(session._id);
  students.forEach(s => this.drawPermissions.set(`${session._id}:${s.id}`, true));
  this.server.to(data.code).emit('drawPermissionGranted', { message: 'Teacher granted draw permission' });
    this.server.to(data.code).emit('drawPermissionGranted', {
      message: 'Teacher granted draw permission',
    });
  }

  // Teacher revokes drawing permission from all students
  @SubscribeMessage('revokeDrawPermission')
async handleRevokeDrawPermission(@MessageBody() data: { code: string }, @ConnectedSocket() client: Socket) {
  const user = (client as any).user;
    if (!user) {
      client.emit('error', { message: 'Unauthorized' });
      return;
    }
  if (!data.code) {
    client.emit('error', { message: 'Session code is required' });
    return;
  }
  const session=this.sessionCache.get(data.code)
  if (!session) {
      client.emit('error', { message: 'Session not found' });
      return;
   }
  if (user.role !== Role.Teacher) {
    client.emit('error', { message: 'Only teacher can revoke permissions' });
    return;
  }

  // Remove draw permission and auto-submit
  const students = await this.attendanceService.getAttendanceForSession(session._id);
  for (const s of students) {
    this.drawPermissions.delete(`${session._id}:${s.id}`);
    const canvas = await this.submissionService.getTempWork(s.id, session._id);
    if (canvas) {
      await this.submissionService.submitWork(s.id, session._id, canvas);
    }
  }

  this.server.to(data.code).emit('drawPermissionRevoked', { message: 'Teacher revoked draw permission' });
}

  // Student submits their individual answer (canvas data)
  @SubscribeMessage('submitAnswer')
  async handleSubmitAnswer(
    @MessageBody() data: { code: string; canvasData: any },
    @ConnectedSocket() client: Socket,
  ) {
     const user = (client as any).user;
    if (!user) {
      client.emit('error', { message: 'Unauthorized' });
      return;
    }
   if (!data.code) {
    client.emit('error', { message: 'Session code is required' });
    return;
  }
    const session=this.sessionCache.get(data.code)
    if (!session) {
      client.emit('error', { message: 'Session not found' });
      return;
   }
 
    this.submissionMq.emit(mqServices.SUBMISSION.patterns.submitAnswer,{userId:user.id,sessionId:session._id,canvaData:data.canvasData} as submitAnswerDto)
    
     client.emit('answerSubmitted', { message: 'Answer submitted successfully' });
      client.to(data.code).emit('canvasState', session.canvasState);
  }

  // Teacher broadcasts their final answer to all students
  @SubscribeMessage('answer')
  async handleTeacherAnswer(
    @MessageBody() data: { code: string; canvasData: any },
    @ConnectedSocket() client: Socket,
  ) {
   if (!data.code) {
    client.emit('error', { message: 'Session code is required' });
    return;
  }
    const user = (client as any).user;
    if (!user) {
      client.emit('error', { message: 'Unauthorized' });
      return;
    }
    const session=this.sessionCache.get(data.code)
     if (!session) {
      client.emit('error', { message: 'Session not found' });
      return;
   }
 
    if (user.role!==Role.Teacher) {
      client.emit('error', { message: 'Only teacher alowed' });
      return;
    }
    this.canvaMq.emit(mqServices.CANVA.patterns.canvaDrawUpdate,{sessionId:session._id,canvastate:data.canvasData} as updateCanvaDto)

    this.server.to(data.code).emit('answer', data.canvasData);

  }

@SubscribeMessage('userDropOf')
async handleClientDropOf(
  @MessageBody() data: { code: string },
  @ConnectedSocket() client: Socket,
) {
  const user = (client as any).user;
  if (!user) {
    client.emit('error', { message: 'Unauthorized' });
    return;
  }

  if (!data.code) {
    client.emit('error', { message: 'Session code is required' });
    return;
  }
  let session = this.sessionCache.get(data.code);
    if (!session) {
      client.emit('error', { message: 'Session not found' });
      return;
   }
  // Mark user left attendance
  this.attendanceMq.emit(mqServices.ATTENDANCE.patterns.markUserLeft,{sessionId:session._id.toString(),userId:user.id} as markuserLeftDto)
  // Notify others in the same session room
  client.to(data.code).emit('userLeft', {
    userName: user.name,
    message: 'User left the session',
  });

  // Remove user from the room
  client.leave(data.code);
  client.disconnect()
}
@SubscribeMessage('endSession')
async handleEndSession(
    @MessageBody() data: { code: string },
   @ConnectedSocket() client: Socket,
){
  const user = (client as any).user;
  if (!user) {
    client.emit('error', { message: 'Unauthorized' });
    return;
  }
   if (user.role!==Role.Teacher) {
      client.emit('error', { message: 'Only teacher alowed to end Session' });
      return;
    }
  if (!data.code) {
    client.emit('error', { message: 'Session code is required' });
    return;
  }
  let session = this.sessionCache.get(data.code);
    if (!session) {
      client.emit('error', { message: 'Session not found' });
      return;
   }
   this.submissionMq.emit(mqServices.SUBMISSION.patterns.endSession,{sessionId:session._id})
 const students = await this.attendanceService.getAttendanceForSession(session._id);
  students.forEach(s =>{
    this.attendanceMq.emit(mqServices.ATTENDANCE.patterns.markUserLeft,{sessionId:session._id.toString(),userId:s.id} as markuserLeftDto)
    this.activeUsers.delete(`${data.code}:${user._id}`)
  });
    client.to(data.code).emit('sessionEnded');
    const sockets = await this.server.in(data.code).fetchSockets();
    sockets.forEach((s) => s.disconnect())
   this.sessionCache.delete(data.code)
    console.log(`Session ${data.code} ended successfully`);
 
}
}

