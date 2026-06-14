import morgan from 'morgan'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const logsDir = path.join(__dirname, '../logs')
if (!fs.existsSync(logsDir)){
    fs.mkdirSync(logsDir)
} 

const accessLogStream = fs.createWriteStream(
    path.join(logsDir, 'morgan.log'),
    { flags: 'a' }
)

// formatos por defecto 
export const buildProjectsLogger = (format) => [
    morgan(format), // consola
    morgan(format, { stream: accessLogStream }) // archivo
]

// Tokens personalizados para /publicacitions
morgan.token('resource-id', (req) => req.params.id ?? '-')
morgan.token('user-id', (req) => req.body?.userId ?? '-')
//Algunos tokens como :method no necesitan definición porque ya 
// están implementados en morgan (method, url, status, response time, 
// date, remote addr, res header, req header)
const customFormat = ':remote-addr resource=:resource-id user=:user-id :method :url :status :response-time ms'

// formato con tokens personalizados
export const publicationsLogger = [
    morgan(customFormat), // consola
    morgan(customFormat, { stream: accessLogStream }) //archivo
]