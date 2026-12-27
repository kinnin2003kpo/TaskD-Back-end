import { Module } from '@nestjs/common';
import { PostulerController } from './controller';
import { PostulerService } from './postuler.service';

@Module({
  controllers: [PostulerController],
  providers: [PostulerService],
  exports: [PostulerService],
})
export class PostulerModule {}