// knex.d.ts
import { Knex } from 'knex' // Essencial para o "Module Augmentation"

declare module 'knex/types/tables' {
  export interface Tables {
    transactions: {
      id: string
      title: string
      amount: number
      created_at: string
      session_id?: string
    }
  }
}