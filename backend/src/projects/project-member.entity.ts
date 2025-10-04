import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { Project } from './project.entity';
import { User } from '../users/user.entity';

@Entity()
export class ProjectMember {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Project, project => project.members)
  project: Project;

  @ManyToOne(() => User)
  user: User;

  @Column()
  role: 'user' | 'project_admin';
}