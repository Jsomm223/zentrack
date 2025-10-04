import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Project } from '../projects/project.entity';
import { WorkflowState } from './workflow-state.entity';
import { WorkflowTransition } from './workflow-transition.entity';

@Entity()
export class Workflow {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => Project, project => project.workflows)
  project: Project;

  @OneToMany(() => WorkflowState, state => state.workflow)
  states: WorkflowState[];

  @OneToMany(() => WorkflowTransition, transition => transition.workflow)
  transitions: WorkflowTransition[];
}