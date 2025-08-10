import { Module } from '@nestjs/common';
import { RealtimeGateway } from './realtime.gateway';
import { ClassroomModule } from 'src/classroom/classroom.module';
import { AttendanceModule } from 'src/attendance/attendance.module';
import { AuthModule } from 'src/auth/auth.module';
import { SubmissionModule } from 'src/submission/submission.module';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { mqServices, MQURL } from 'src/rabbitmq/config';

@Module({
    imports:[
        AuthModule,
        ClassroomModule,
        AttendanceModule,
        SubmissionModule,
        ClientsModule.register([
            {
                name:mqServices.ATTENDANCE.name,
                transport:Transport.RMQ,
               options:{
                urls:[MQURL],
                queue:mqServices.ATTENDANCE.queue_name,
                queueOptions:{
                    durable: true
                },
                socketOptions: {
                    heartbeat: 30,
                },
                retryAttempts: 5,  
                retryDelay: 3000,
               }
            },
            {
                name:mqServices.SUBMISSION.name,
                transport:Transport.RMQ,
               options:{
                urls:[MQURL],
                queue:mqServices.SUBMISSION.queue_name,
                queueOptions:{
                    durable: true
                },
                socketOptions: {
                    heartbeat: 30,
                },
                retryAttempts: 5,  
                retryDelay: 3000,
               }
            },
            {
                name:mqServices.CANVA.name,
                transport:Transport.RMQ,
               options:{
                urls:[MQURL],
                queue:mqServices.CANVA.queue_name,
                queueOptions:{
                    durable: true
                },
                socketOptions: {
                    heartbeat: 30,
                },
                retryAttempts: 5,  
                retryDelay: 3000,
                
               }
            }
        ])
    ],
    providers:[RealtimeGateway]
})
export class RealtimeModule {}
