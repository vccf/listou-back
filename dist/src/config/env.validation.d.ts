import { z } from 'zod';
export declare const envSchema: z.ZodPipe<z.ZodObject<{
    DB_HOST: z.ZodString;
    DB_PORT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    DB_USER: z.ZodString;
    DB_PASSWORD: z.ZodString;
    DB_NAME: z.ZodString;
    DATABASE_URL: z.ZodOptional<z.ZodString>;
    API_PREFIX: z.ZodDefault<z.ZodString>;
    PORT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>, z.ZodTransform<{
    DB_HOST: string;
    DB_PORT: number;
    DB_USER: string;
    DB_PASSWORD: string;
    DB_NAME: string;
    API_PREFIX: string;
    PORT: number;
    DATABASE_URL?: string;
}, {
    DB_HOST: string;
    DB_PORT: number;
    DB_USER: string;
    DB_PASSWORD: string;
    DB_NAME: string;
    API_PREFIX: string;
    PORT: number;
    DATABASE_URL?: string;
}>>;
