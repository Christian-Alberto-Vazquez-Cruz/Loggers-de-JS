import chalk from 'chalk'
import wrap from 'word-wrap'
import { createApp } from './app.js'
import { logger } from './configs/pino.config.js'

const introductionText = `Pino hace uso de niveles, transportes y streams.\n\nLos niveles definen la sensibilidad del log (trace, debug, info, warn, error, fatal).\n\nA diferencia de Winston, Pino escribe JSON puro y delega el formateo a herramientas externas como pino-pretty.\n\nSoporta múltiples destinos simultáneos mediante multistream, cada uno con su propio nivel mínimo.`

console.log(chalk.cyan(wrap(introductionText, { width: 60 })))

function startServer() {
    const app = createApp()
    app.listen(3002, () => {
        console.log("\nAPI en puerto 3002")
        console.log(`/publications GET, POST, PATCH, PUT, DELETE`)
        logger.info("Servidor corriendo")
    })
}

startServer()