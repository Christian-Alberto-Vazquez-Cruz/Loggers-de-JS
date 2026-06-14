import winston, {format} from 'winston'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const logsDir = path.join(__dirname, '../logs')
if (!fs.existsSync(logsDir)){
    fs.mkdirSync(logsDir)
} 

/* Los formatos existentes son: timestamp, label (mensaje genérico),
json (formatea a json), simple, prettyPrint, colorize, printf
y combine (permite mezclarlos)*/ 
const loggerFormat = 
format.combine(
    format.timestamp(),
    format.json(),
)

/* Los transports son la salida del Log. Un transport puede definir
sus propios formatos y niveles (registros que se escribirán)*/
const genericFileTransport = new winston.transports.File(
    {filename: path.join(logsDir, 'generic.log')}
)

const errorFileTransport = new winston.transports.File(
    {filename: path.join(logsDir, 'error.log'), level: 'error'}
)

const consoleTranport = new winston.transports.Console({
    format: format.combine(
        format.colorize(),
        format.simple()
    )
})

/* El nivel son los registros que el log guardará. No limita el uso
de logger.info(), logger.warning(), solo que no se registrarán 
niveles inferiores al configurado. */ 

/* Se pueden crear niveles propios, por defecto (de menor a mayor) 
se usan error, warn, info, http, verbose, debug y silly */ 
export const logger = winston.createLogger({
    level: 'silly',
    format: loggerFormat,
    transports: [
        genericFileTransport,
        errorFileTransport,
        consoleTranport
    ]    
})


