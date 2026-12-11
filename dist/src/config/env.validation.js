"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envSchema = void 0;
const zod_1 = require("zod");
exports.envSchema = zod_1.z.object({
    DB_HOST: zod_1.z.string().min(1),
    DB_PORT: zod_1.z.coerce.number().default(5432),
    DB_USER: zod_1.z.string().min(1),
    DB_PASSWORD: zod_1.z.string().min(1),
    DB_NAME: zod_1.z.string().min(1),
    DATABASE_URL: zod_1.z.string().url().optional(),
    API_PREFIX: zod_1.z.string().default('listou/api'),
    PORT: zod_1.z.coerce.number().default(3000),
}).transform((env) => {
    if (!env.DATABASE_URL) {
        env.DATABASE_URL = `postgresql://${env.DB_USER}:${env.DB_PASSWORD}@${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}`;
    }
    return env;
});
//# sourceMappingURL=env.validation.js.map