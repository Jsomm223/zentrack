import { Controller, Post, Body, Get, Param, UseGuards, Request } from '@nestjs/common';
import { IssuesService } from './issues.service';
import { CreateIssueDto } from './dto/create-issue.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProjectsService } from '../projects/projects.service';

@Controller('issues')
@UseGuards(JwtAuthGuard)
export class IssuesController {
  constructor(
    private issuesService: IssuesService,
    private projectsService: ProjectsService,
  ) {}

  @Post()
  async create(@Body() createIssueDto: CreateIssueDto, @Request() req) {
    const project = await this.projectsService.findOne(createIssueDto.projectId, req.user);
    return this.issuesService.create(createIssueDto, project, req.user);
  }

  @Get('project/:projectId')
  findAllForProject(@Param('projectId') projectId: string, @Request() req) {
    return this.issuesService.findAllForProject(+projectId, req.user);
  }

  // More for comments, update status via workflow, etc.
}