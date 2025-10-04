import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ProjectMember } from './project-member.entity';
import { Issue } from '../issues/issue.entity';
import { Workflow } from '../workflows/workflow.entity';

@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @OneToMany(() => ProjectMember, member => member.project)
  members: ProjectMember[];

  @OneToMany(() => Issue, issue => issue.project)
  issues: Issue[];

  @OneToMany(() => Workflow, workflow => workflow.project)
  workflows: Workflow[];
}