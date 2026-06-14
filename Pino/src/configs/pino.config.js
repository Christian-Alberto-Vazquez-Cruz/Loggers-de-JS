import pino from 'pino'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const logsDir = path.join(__dirname, '../logs')
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir)
}

/* Pino.multistream permite escribir a múltiples destinos a la vez,
   cada uno con su propio nivel de sensibilidad */
const streams = pino.multistream([
    {
        // Consola con formato legible
        stream: pino.transport({ target: 'pino-pretty' }),
        level: 'trace'
    },
    {
        // Archivo general en JSON puro
        stream: pino.destination(path.join(logsDir, 'generic.log')),
        level: 'trace'
    },
    {
        // Archivo solo de errores
        stream: pino.destination(path.join(logsDir, 'error.log')),
        level: 'error'
    }
])

/* En Pino los niveles de menor a mayor son:
   trace, debug, info, warn, error, fatal */
export const logger = pino({ level: 'trace' }, streams)