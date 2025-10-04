import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateWorkflowDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  projectId: number;
}