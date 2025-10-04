import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProjectsModule } from './projects/projects.module';
import { IssuesModule } from './issues/issues.module';
import { WorkflowsModule } from './workflows/workflows.module';
import { getTypeOrmConfig } from './orm.config';
import { LoggerService } from './common/logger.service';

@Module({
  imports: [
    TypeOrmModule.forRoot(getTypeOrmConfig()),
    AuthModule,
    UsersModule,
    ProjectsModule,
    IssuesModule,
    WorkflowsModule,
  ],
  providers: [LoggerService],
})
export class AppModule {}