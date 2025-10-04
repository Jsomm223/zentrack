import { Controller, Post, Body, Get, Param, UseGuards, Request } from '@nestjs/common';
import { WorkflowsService } from './workflows.service';
import { CreateWorkflowDto } from './dto/create-workflow.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProjectsService } from '../projects/projects.service';

@Controller('workflows')
@UseGuards(JwtAuthGuard)
export class WorkflowsController {
  constructor(
    private workflowsService: WorkflowsService,
    private projectsService: ProjectsService,
  ) {}

  @Post()
  async create(@Body() createWorkflowDto: CreateWorkflowDto, @Request() req) {
    const project = await this.projectsService.findOne(createWorkflowDto.projectId, req.user);
    return this.workflowsService.create(createWorkflowDto, project, req.user);
  }

  @Get('project/:projectId')
  findForProject(@Param('projectId') projectId: string) {
    return this.workflowsService.findForProject(+projectId);
  }
}