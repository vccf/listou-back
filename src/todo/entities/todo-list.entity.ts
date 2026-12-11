// src/todo/entities/todo-list.entity.ts
import {
  Entity, PrimaryGeneratedColumn, Column, OneToMany,
  CreateDateColumn, UpdateDateColumn, Unique, Index,
} from 'typeorm';
import { Todo } from './todo.entity';
import { TODO_VALIDATION } from '../todo.constants';

@Entity('todo_list')
@Unique('UQ_todo_list_owner_name', ['ownerId', 'name'])
export class TodoList {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ type: 'uuid' })
  ownerId: string;

  @Column({ length: TODO_VALIDATION.LIST_NAME_MAX })
  name: string;

  @OneToMany(() => Todo, (todo) => todo.list, { cascade: true })
  todos: Todo[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}