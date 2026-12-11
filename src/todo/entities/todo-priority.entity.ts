// src/todo/entities/todo-priority.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Todo } from './todo.entity';

@Entity('todo_priority')
export class TodoPriority {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 32 })
  code: string;

  @Column({ length: 64 })
  label: string;

  @OneToMany(() => Todo, (todo) => todo.priority)
  todos: Todo[];
}