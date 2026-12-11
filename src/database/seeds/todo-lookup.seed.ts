// src/database/seeds/todo-lookup.seed.ts
import { AppDataSource } from '../data-source';
import { TodoStatus } from '../../todo/entities/todo-status.entity';
import { TodoPriority } from '../../todo/entities/todo-priority.entity';
import { TODO_STATUS, TODO_PRIORITY } from '../../todo/todo.constants';

const STATUS_SEED = [
  { code: TODO_STATUS.PENDING, label: 'Pendente' },
  { code: TODO_STATUS.IN_PROGRESS, label: 'Em andamento' },
  { code: TODO_STATUS.DONE, label: 'Concluído' },
];

const PRIORITY_SEED = [
  { code: TODO_PRIORITY.LOW, label: 'Baixa' },
  { code: TODO_PRIORITY.MEDIUM, label: 'Média' },
  { code: TODO_PRIORITY.HIGH, label: 'Alta' },
];

async function seed() {
  await AppDataSource.initialize();
  const statusRepo = AppDataSource.getRepository(TodoStatus);
  const priorityRepo = AppDataSource.getRepository(TodoPriority);

  for (const item of STATUS_SEED) {
    await statusRepo.upsert(item, ['code']);
  }
  for (const item of PRIORITY_SEED) {
    await priorityRepo.upsert(item, ['code']);
  }

  console.log('Seed de lookups concluído (idempotente).');
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});