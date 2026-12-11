// src/todo/entities/todo.entity.ts
import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
  CreateDateColumn, UpdateDateColumn, Index,
} from 'typeorm';
import { TodoList } from './todo-list.entity';
import { TodoStatus } from './todo-status.entity';
import { TodoPriority } from './todo-priority.entity';
import { TODO_DEFAULTS, TODO_VALIDATION } from '../todo.constants';

@Entity('todo')
export class Todo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ type: 'uuid' })
  listId: string;

  @ManyToOne(() => TodoList, (list) => list.todos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'listId' })
  list: TodoList;

  @Column({ length: TODO_VALIDATION.TODO_TITLE_MAX })
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'date', nullable: true })
  dueDate?: string;

  @Column({ type: 'timestamptz', nullable: true })
  completedAt?: Date;

  @Index()
  @Column({ type: 'int', default: 1 })
  statusId: number;

  @ManyToOne(() => TodoStatus, { eager: true })
  @JoinColumn({ name: 'statusId' })
  status: TodoStatus;

  @Index()
  @Column({ type: 'int', default: 2 })
  priorityId: number;

  @ManyToOne(() => TodoPriority, { eager: true })
  @JoinColumn({ name: 'priorityId' })
  priority: TodoPriority;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}