import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Issue } from './issue.entity';
import { User } from '../users/user.entity';

@Entity()
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  content: string;

  @ManyToOne(() => Issue, issue => issue.comments)
  issue: Issue;

  @ManyToOne(() => User)
  user: User;
}