import { IsString, IsNotEmpty, IsEnum } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsEnum(['user', 'project_admin', 'super_admin'])
  role?: 'user' | 'project_admin' | 'super_admin' = 'user';
}