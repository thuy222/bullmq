import { InjectQueue } from '@nestjs/bullmq';
import { Controller, Post } from '@nestjs/common';
import { Queue } from 'bullmq';

@Controller('video')
export class VideoController {
  constructor(@InjectQueue('video') private readonly videoQueue: Queue) {}

  @Post('process')
  async processVideo() {
    await this.videoQueue.add('process', {
      fileName: 'example.mp4',
      fileType: 'mp4',
    });
    return { message: 'Video processing started' };
  }

  @Post('compress')
  async compressVideo() {
    await this.videoQueue.add('compress', {
      fileName: 'example.mp4',
      fileType: 'mp4',
    });
    return { message: 'Video compression job added to queue' };
  }
}
