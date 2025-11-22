import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('video', { concurrency: 2 })
export class VideoProcessor extends WorkerHost {
  async process(job: Job, token?: string) {
    const totalSteps = 5;
    for (let step = 0; step < totalSteps; step++) {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const progress = Math.round(((step + 1) / totalSteps) * 100);
      await job.updateProgress(progress);
    }
  }

  @OnWorkerEvent('active')
  onAdded(job: Job) {
    console.log(`Processing video job with id: ${job.id}`);
  }

  @OnWorkerEvent('completed')
  onCompleted(job: Job) {
    console.log(`Completed video job with id: ${job.id}`);
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job) {
    console.log(`Failed video job with id: ${job.id}`);
    console.log(`Attempt number: ${job.attemptsMade}`);
  }
  @OnWorkerEvent('progress')
  onProgress(job: Job) {
    console.log(`Job with id: ${job.id} is ${job.progress}%`);
  }
}
