// src/todo/todo.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoList } from './entities/todo-list.entity';
import { Todo } from './entities/todo.entity';
import { TodoStatus } from './entities/todo-status.entity';
import { TodoPriority } from './entities/todo-priority.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([TodoList, Todo, TodoStatus, TodoPriority]),
  ],
  // providers/controllers serão adicionados quando a camada de serviço existir
})
export class TodoModule {}