import { Module } from '@nestjs/common';
import { OffresController } from './controller';
import { OffresService } from './offres.service';

@Module({
  controllers: [OffresController],
  providers: [OffresService],
  exports: [OffresService],
})
export class OffresModule {}