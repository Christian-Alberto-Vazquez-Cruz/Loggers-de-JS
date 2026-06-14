import express from 'express'
import { buildProjectsLogger, publicationsLogger } from './config/morgan.config.js'
import projectsRouter from "./routers/projects.route.js"
import publicationsRouter from './routers/publications.route.js'

export function createApp(format) {
    const app = express()

    app.use(express.json())

    app.use('/projects', buildProjectsLogger(format), projectsRouter)
    app.use('/publications', publicationsLogger, publicationsRouter)

    return app
}