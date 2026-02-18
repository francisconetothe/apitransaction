import { FastifyInstance } from "fastify"
import { z } from 'zod'
import crypto, { randomUUID } from 'node:crypto'
import { knex } from "../database.js"
import { checkSessionExist } from "../middleware/check-session-id-exist.js"


export async function transationsRoutes(app: FastifyInstance){

    
    app.get('/',{
        preHandler: [checkSessionExist],
    }, async (request, reply) => {

        const {sessionId} = request.cookies      

        const transactions = await knex('transations')
            .where('session_id', sessionId)
            .select()

        return {
            transactions,
        }
    })

    app.get('/sumary',{
        preHandler: [checkSessionExist],
    }, async (request) => {

        const {sessionId} = request.cookies

        const sumary = await knex('transations')
            .where('session_id', sessionId)
            .sum('amount', {as: 'amount'})
            .first()

        return {sumary}
    })

    app.get('/:id',{
        preHandler: [checkSessionExist],
    }, async (request) => {

        const {sessionId} = request.cookies

        const getTransactionParamSchema = z.object({
            id: z.string().uuid(),
        })

        const {id} = getTransactionParamSchema.parse(request.params)

        const transaction = await knex('transations')
            .where({
                session_id: sessionId,
                id: id
            })
            .first()

        return {
            transaction
        }
    })

    app.post('/', async (request, reply) => {        
        
        const createTransactionBodySchema = z.object({
            title: z.string(),
            amount: z.number(),
            type: z.enum(['credit', 'debit']),
        })

        const {title, amount, type} = createTransactionBodySchema.parse(
            request.body
        )

        let sessionId = request.cookies.sessionId

        if(!sessionId){
            sessionId = randomUUID()
        }

        reply.cookie('sessionId', sessionId, {
            path: '/',
            maxAge: 60 * 60 * 24 * 7 // 7 dias
        })

        await knex('transations')
            .insert({
                id: crypto.randomUUID(),
                title,
                amount: type === 'credit' ? amount : amount * -1,
                session_id: sessionId
            })

            return reply.status(201).send()

        })       
        
    }

