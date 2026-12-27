import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/Users.module';
import { TasksModule } from './tasks/Tasks.module';
import { OffresModule } from './offres/offres.module';
import { PostulerModule } from './postuler/postuler.module';
import { DatabaseModule } from './database/database.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DatabaseModule, UsersModule, TasksModule, AuthModule, OffresModule, PostulerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}