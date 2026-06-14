import express from 'express'
import { loggerMiddleware } from './middlewares/loggerMiddleware.js'
import publicationsRouter from './routes/publications.route.js'

const app = express()
app.use(express.json())

export function createApp(format) {
    const app = express()

    app.use(express.json())
    // Añade path y method
    app.use(loggerMiddleware)

    app.use('/publications', publicationsRouter)
    return app
}

