import {test, expect, beforeAll, afterAll, describe, beforeEach} from 'vitest'
import { execSync } from 'node:child_process'
import request from 'supertest'
import { app } from '../app.js'


describe('Transactions routes', () => {
    
    beforeAll( async () => {
    await app.ready()
    })

    afterAll( async () => {
        await app.close()
    } )

    beforeEach( () => {
        execSync('npm run knex migrate:rollback --all')
        execSync('npm run knex migrate:latest')
    } )

    test('O usuário consegue criar uma transação', async () => {
        await request(app.server)
            .post('/transactions')
            .send({
                title: "Teste mais 5",
                amount: 8000,
                type: "credit"
            })
            .expect(201)
    })

    test('O usuário consegue listar uma transação', async () => {
        const criandoTransacao = await request(app.server)
            .post('/transactions')
            .send({
                title: "Teste mais 5",
                amount: 8000,
                type: "credit"
            })
            
        const cookies = criandoTransacao.get('Set-Cookie') as string[]

        const listResponse = await request(app.server)
            .get('/transactions')
            .set('Cookie', cookies)
            .expect(200)

        expect(listResponse.body.transactions).toEqual([
            expect.objectContaining({
                title: "Teste mais 5",
                amount: 8000,
            })
        ])
    })

    test('O usuário consegue listar uma transação específica', async () => {
        const criandoTransacao = await request(app.server)
            .post('/transactions')
            .send({
                title: "Teste mais 5",
                amount: 8000,
                type: "credit"
            })
            
        const cookies = criandoTransacao.get('Set-Cookie') as string[]

        const listResponse = await request(app.server)
            .get('/transactions')
            .set('Cookie', cookies)
            .expect(200)

        const transacaoId = listResponse.body.transactions[0].id

        const listResponseId = await request(app.server)
            .get(`/transactions/${transacaoId}`)
            .set('Cookie', cookies)
            .expect(200)

        expect(listResponseId.body.transaction).toEqual(
            expect.objectContaining({
                title: "Teste mais 5",
                amount: 8000,
            })
        )
    })

    test('O usuário consegue listar um resumo', async () => {
        const criandoTransacao = await request(app.server)
            .post('/transactions')
            .send({
                title: "Teste mais 5",
                amount: 5000,
                type: "credit"
            })
            
        const cookies = criandoTransacao.get('Set-Cookie') as string[]

        await request(app.server)
            .post('/transactions')
            .set('Cookie', cookies)
            .send({
                title: "testando debit",
                amount: 2000,
                type: "debit"
            })

        const sumaryResponse = await request(app.server)
            .get('/transactions/sumary')
            .set('Cookie', cookies)
            .expect(200)

        expect(sumaryResponse.body.sumary).toEqual({
            amount: 3000,
        })
    })

})




