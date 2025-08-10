import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from './swagger.setup';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './interceptors/responce.interceptors';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { mqServices, MQURL } from './rabbitmq/config';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const reflector=app.get(Reflector)
  setupSwagger(app)
  app.useGlobalInterceptors(new ResponseInterceptor(reflector))
  app.setGlobalPrefix('api/v1')
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist:true,
      transform:true,
      forbidUnknownValues:true
    })
  )
//  microservices
 app.connectMicroservice<MicroserviceOptions>({
  transport:Transport.RMQ,
  options:{
    urls:[MQURL],
    queue:mqServices.ATTENDANCE.queue_name,
    queueOptions:{
      durable:true
    },
    socketOptions: {
       heartbeat: 30,
    },
    retryAttempts: 5,  
    retryDelay: 3000,
  }
})
 app.connectMicroservice<MicroserviceOptions>({
  transport:Transport.RMQ,
  options:{
    urls:[MQURL],
    queue:mqServices.SUBMISSION.queue_name,
    queueOptions:{
      durable:true
    },
    socketOptions: {
       heartbeat: 30,
    },
    retryAttempts: 5,  
    retryDelay: 3000,
  }
})
 app.connectMicroservice<MicroserviceOptions>({
  transport:Transport.RMQ,
  options:{
    urls:[MQURL],
    queue:mqServices.CANVA.queue_name,
    queueOptions:{
      durable:true
    },
    socketOptions: {
       heartbeat: 30,
    },
    retryAttempts: 5,  
    retryDelay: 3000,
  }
})
  app.use(helmet());
  app
    .getHttpAdapter()
    .getInstance()
    .set('trust proxy', 'loopback')
    .disable('x-powered-by');
 await app.startAllMicroservices();

  app.enableCors({
    origin: 'http://localhost:5173', 
    credentials: true, 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Authorization'], 
  });
  await app.listen(process.env.PORT ?? 3010);
}
bootstrap();
 