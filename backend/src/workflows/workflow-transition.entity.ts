import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Workflow } from './workflow.entity';
import { WorkflowState } from './workflow-state.entity';

@Entity()
export class WorkflowTransition {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => WorkflowState)
  from: WorkflowState;

  @ManyToOne(() => WorkflowState)
  to: WorkflowState;

  @ManyToOne(() => Workflow, workflow => workflow.transitions)
  workflow: Workflow;
}