// src/todo/entities/todo-status.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Todo } from './todo.entity';

@Entity('todo_status')
export class TodoStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 32 })
  code: string;

  @Column({ length: 64 })
  label: string;

  @OneToMany(() => Todo, (todo) => todo.status)
  todos: Todo[];
}