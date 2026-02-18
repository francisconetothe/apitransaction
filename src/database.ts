// Em vez de { knex as setupKnex }, use o import default:

import setupKnex from 'knex'
import { Knex } from 'knex'
import { env } from './env/index.js'


export const config: Knex.Config = {
  client: env.DATABASE_CLIENT,
  connection: 
    env.DATABASE_CLIENT === 'sqlite'
        ?   {
                filename: env.DATABASE_URL,
            }
        :env.DATABASE_URL,
  useNullAsDefault: true,
  migrations:{
    extension: 'ts',
    directory: './db/migrations'
  }
}

export const knex = setupKnex(config)