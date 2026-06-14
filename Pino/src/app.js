import express from 'express'
import { loggerMiddleware } from './middleware/loggerMiddleware.js'
import publicationsRouter from './routes/publications.route.js'

export function createApp() {
    const app = express()

    app.use(express.json())
    // Añade method y path al contexto de cada request
    app.use(loggerMiddleware)

    app.use('/publications', publicationsRouter)
    return app
}