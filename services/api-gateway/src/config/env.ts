//#region Imports

import dotenv from 'dotenv';

import {
  z
} from 'zod';

//#endregion



//#region Config & Schema

dotenv.config();

const envSchema = z.object({
    PORT: z.string().default('4000'),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    VALKEY_HOST: z.string().default('localhost'),
    VALKEY_PORT: z.string().default('6379'),
    RABBITMQ_USER: z.string().default('rabuser'),
    RABBITMQ_PASSWORD: z.string().default('rabpas'),
    RABBITMQ_HOST: z.string().default('127.0.0.1'),
    RABBITMQ_PORT: z.string().default('5672'),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error('Error en las variables de entorno:', JSON.stringify(_env.error.format(), null, 2));
    process.exit(1);
}

//#endregion



//#region Exports

export const env = _env.data;

//#endregion
