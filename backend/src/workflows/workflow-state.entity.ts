import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Workflow } from './workflow.entity';

@Entity()
export class WorkflowState {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => Workflow, workflow => workflow.states)
  workflow: Workflow;
}