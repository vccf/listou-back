// src/todo/todo.constants.ts

export const TODO_STATUS = {
  PENDING: 'PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  DONE: 'DONE',
} as const;

export const TODO_PRIORITY = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
} as const;

export const TODO_DEFAULTS = {
  STATUS: TODO_STATUS.PENDING,
  PRIORITY: TODO_PRIORITY.MEDIUM,
} as const;

export const TODO_VALIDATION = {
  LIST_NAME_MIN: 3,
  LIST_NAME_MAX: 100,
  TODO_TITLE_MIN: 3,
  TODO_TITLE_MAX: 200,
  TODO_DESCRIPTION_MAX: 1000,
} as const;
