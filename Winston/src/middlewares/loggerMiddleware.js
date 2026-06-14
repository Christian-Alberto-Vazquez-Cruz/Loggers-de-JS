import { logger } from "../configs/winston.config.js"

/* Agrega el contexto de method y path. Se hace un logger child
que hereda las propiedades del logger general y pasa como parte del
request al siguiente middleware*/
export const loggerMiddleware = (req, res, next) => {
    req.log = logger.child({
        method: req.method,
        path: req.path
    })
    next()
}