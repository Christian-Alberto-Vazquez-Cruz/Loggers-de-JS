import { logger } from '../configs/pino.config.js'

/* Se crea un child por request para aislar 
   el contexto de method y path */
export const loggerMiddleware = (req, res, next) => {
    req.log = logger.child({
        method: req.method,
        path: req.path
    })
    next()
}