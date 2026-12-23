import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';
export class CreateApplicationDto {
 @ApiPropertyOptional({ maxLength: 500, example: "Disponible dès lundi." })
 @IsOptional()
 @IsString()
 @MaxLength(500)
 message?: string;
}
export class ApplicationResponseDto {
 @ApiProperty() id!: string;
 @ApiProperty() taskId!: string;
 @ApiProperty({ enum: ["pending", "accepted", "rejected"] }) status!: string;
 @ApiProperty() createdAt!: Date;
}