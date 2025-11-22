import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BullModule } from '@nestjs/bullmq';
import { VideoController } from './video.controller';
import { VideoProcessor } from './video.worker';
import { VideoQueueEventsListener } from './video-queue.events';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
      defaultJobOptions: {
        attempts: 3,
        removeOnComplete: 1000,
        removeOnFail: 1000,
        backoff: 2000,
      },
    }),

    BullModule.registerQueue({
      name: 'video',
    }),
  ],
  controllers: [AppController, VideoController],
  providers: [AppService, VideoProcessor, VideoQueueEventsListener],
})
export class AppModule {}
