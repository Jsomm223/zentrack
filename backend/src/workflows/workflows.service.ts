import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workflow } from './workflow.entity';
import { WorkflowState } from './workflow-state.entity';
import { WorkflowTransition } from './workflow-transition.entity';
import { CreateWorkflowDto } from './dto/create-workflow.dto';
import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';

@Injectable()
export class WorkflowsService {
  constructor(
    @InjectRepository(Workflow)
    private workflowsRepository: Repository<Workflow>,
    @InjectRepository(WorkflowState)
    private statesRepository: Repository<WorkflowState>,
    @InjectRepository(WorkflowTransition)
    private transitionsRepository: Repository<WorkflowTransition>,
  ) {}

  async create(createWorkflowDto: CreateWorkflowDto, project: Project, user: User): Promise<Workflow> {
    // Assume only project admins can create
    const workflow = this.workflowsRepository.create({ ...createWorkflowDto, project });
    await this.workflowsRepository.save(workflow);
    // Create default states/transitions
    const toDo = this.statesRepository.create({ name: 'To Do', workflow });
    const inProgress = this.statesRepository.create({ name: 'In Progress', workflow });
    const done = this.statesRepository.create({ name: 'Done', workflow });
    await this.statesRepository.save([toDo, inProgress, done]);
    const trans1 = this.transitionsRepository.create({ from: toDo, to: inProgress, workflow });
    const trans2 = this.transitionsRepository.create({ from: inProgress, to: done, workflow });
    await this.transitionsRepository.save([trans1, trans2]);
    return workflow;
  }

  async findForProject(projectId: number): Promise<Workflow[]> {
    return this.workflowsRepository.find({ where: { project: { id: projectId } }, relations: ['states', 'transitions'] });
  }

  // Methods to add/edit states/transitions
}