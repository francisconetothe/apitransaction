import fastify from 'fastify'
import cookie from '@fastify/cookie'
import crypto from 'node:crypto'

import { transationsRoutes } from './routes/transactions.js'

 export const app = fastify()


app.register(cookie)

app.register(transationsRoutes, {
    prefix: 'transactions',
})
