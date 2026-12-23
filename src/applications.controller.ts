import { Body, Controller, Param, ParseUUIDPipe, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiConflictResponse, ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
//import { CurrentUser, AuthenticatedUser } from './applications/current-user.decorator';
import * as currentUserDecorator from './applications/current-user.decorator';

import { ApplicationsService } from './applications/application.service';
import { Application } from './applications/application.types';
import { ApplicationResponseDto, CreateApplicationDto } from './dto/create-application.dto';
function toApplicationResponse(app: Application): ApplicationResponseDto {
  return {
    id: app.id,
    taskId: app.taskId,
    status: app.status,
    createdAt: app.createdAt,
  };
}   
@ApiTags("applications")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("tasks/:taskId/applications")
export class ApplicationsController {
 constructor(private readonly applicationsService: ApplicationsService) {}
 @Post()
 @ApiCreatedResponse({ type: ApplicationResponseDto })
 @ApiConflictResponse({ description: "Already applied to this task" })
 async apply(
 @Param("taskId", ParseUUIDPipe) taskId: string,
 @Body() dto: CreateApplicationDto,
@currentUserDecorator.CurrentUser() user: currentUserDecorator.AuthenticatedUser,
 ): Promise<ApplicationResponseDto> {
 const application = await this.applicationsService.apply(taskId, user.id, dto.message);
 return toApplicationResponse(application);
 }
}