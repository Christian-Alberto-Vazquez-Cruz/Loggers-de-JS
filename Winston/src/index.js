import express from 'express'
import chalk from 'chalk'
import wrap from 'word-wrap'
import { createApp } from './app.js'
import { logger } from './configs/winston.config.js'


const introductionText = `Winston hace uso de niveles, formatos y transports.\n\nLos niveles definen la sensibilidad del log para la escritura de registros, es decir, que no registrará eventos con un nivel mayor al elegido (ej. 0 - error, 2 - info, 5-debug).\n\nLos formatos transforman cada log antes de enviarlo, agregando campos (timestamp, label), serializando (json, simple) o modificando la información.\n\nLos transportes son la salida del log, como la consola o un archivo. Un log puede tener múltiples transportes definidos, cada uno con su nivel y formato independiente` 

console.log(chalk.cyan(wrap(introductionText, { width: 60 })))

function startServer(){
    const app = createApp()
    app.listen(3001, () => {
        console.log("\nAPI en puerto 3001")
        console.log(`/publications GET, POST, PATCH, DELETE | logger info, logger errors, logger consola`)
        logger.info("Servidor corriendo")
    })
}

startServer()