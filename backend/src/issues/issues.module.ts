import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IssuesService } from './issues.service';
import { IssuesController } from './issues.controller';
import { Issue } from './issue.entity';
import { Comment } from './comment.entity';
import { ProjectsModule } from '../projects/projects.module';

@Module({
  imports: [TypeOrmModule.forFeature([Issue, Comment]), ProjectsModule],
  providers: [IssuesService],
  controllers: [IssuesController],
})
export class IssuesModule {}