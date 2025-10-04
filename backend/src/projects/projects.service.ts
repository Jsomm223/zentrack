import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './project.entity';
import { ProjectMember } from './project-member.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service'; // Import UsersService

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectsRepository: Repository<Project>,
    @InjectRepository(ProjectMember)
    private membersRepository: Repository<ProjectMember>,
    private usersService: UsersService, // Inject UsersService
  ) {}

  async create(createProjectDto: CreateProjectDto, user: User): Promise<Project> {
    const project = this.projectsRepository.create(createProjectDto);
    await this.projectsRepository.save(project);
    const member = this.membersRepository.create({ project, user, role: 'project_admin' });
    await this.membersRepository.save(member);
    return project;
  }

  async findAllForUser(user: User): Promise<Project[]> {
    return this.projectsRepository.createQueryBuilder('project')
      .innerJoin('project.members', 'member')
      .where('member.userId = :userId', { userId: user.id })
      .getMany();
  }

  async findOne(id: number, user: User): Promise<Project> {
    const project = await this.projectsRepository.findOne({
      where: { id },
      relations: ['members', 'members.user'],
    });
    if (!project.members.some(m => m.user.id === user.id)) {
      throw new ForbiddenException('Access denied');
    }
    return project;
  }

  async addMember(projectId: number, userId: number, role: 'user' | 'project_admin', currentUser: User) {
    const project = await this.findOne(projectId, currentUser);
    if (!project.members.some(m => m.user.id === currentUser.id && m.role === 'project_admin')) {
      throw new ForbiddenException('Only project admins can add members');
    }
    const user = await this.usersService.findById(userId); // Now this should work
    if (!user) {
      throw new ForbiddenException('User not found');
    }
    const member = this.membersRepository.create({ project, user, role });
    return this.membersRepository.save(member);
  }
}