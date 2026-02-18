import { config } from 'dotenv'
import { format } from 'node:path'

import { z } from 'zod'

if(process.env.NODE_ENV){
    config({path: '.env.test'})
}else{
    config()
}

const envSchema = z.object({
    NODE_ENV: z.enum(['desenvolvimento', 'testes', 'producao', 'test']).default('producao'),
    DATABASE_CLIENT: z.enum(['sqlite', 'pg']),
    DATABASE_URL: z.string(),
    PORT: z.coerce.number().default(3333),
})

const _env = envSchema.safeParse(process.env)

if(_env.success === false){
    console.error('Erro nas variáveis de ambiente', _env.error.format())

    throw new Error('Inválido argumentos')    
}

export const env = _env.data