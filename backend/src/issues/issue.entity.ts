import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';
import { Comment } from './comment.entity';
import { WorkflowState } from '../workflows/workflow-state.entity';

@Entity()
export class Issue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @ManyToOne(() => Project, project => project.issues)
  project: Project;

  @ManyToOne(() => User)
  assignee: User;

  @ManyToOne(() => User)
  reporter: User;

  @ManyToOne(() => WorkflowState)
  state: WorkflowState;

  @OneToMany(() => Comment, comment => comment.issue)
  comments: Comment[];
}