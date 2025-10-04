import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Issue } from './issue.entity';
import { Comment } from './comment.entity';
import { CreateIssueDto } from './dto/create-issue.dto';
import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';

@Injectable()
export class IssuesService {
  constructor(
    @InjectRepository(Issue)
    private issuesRepository: Repository<Issue>,
    @InjectRepository(Comment)
    private commentsRepository: Repository<Comment>,
  ) {}

  async create(createIssueDto: CreateIssueDto, project: Project, user: User): Promise<Issue> {
    const issue = this.issuesRepository.create({ ...createIssueDto, project, assignee: user, reporter: user });
    return this.issuesRepository.save(issue);
  }

  async findAllForProject(projectId: number, user: User): Promise<Issue[]> {
    // Check access via project service if needed
    return this.issuesRepository.find({ where: { project: { id: projectId } }, relations: ['comments'] });
  }

  async addComment(issueId: number, content: string, user: User): Promise<Comment> {
    const issue = await this.issuesRepository.findOne({ where: { id: issueId }, relations: ['project'] });
    // Check access
    const comment = this.commentsRepository.create({ issue, user, content });
    return this.commentsRepository.save(comment);
  }
}