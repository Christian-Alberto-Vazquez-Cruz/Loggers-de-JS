import readline from 'readline/promises'
import { createApp } from './app.js'
import chalk from 'chalk'
import wrap from 'word-wrap'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const formats = ['tiny', 'short', 'dev', 'common', 'combined']
const validOptions = [1, 2, 3, 4, 5]

function showIntroduction() {
    const text = `Este programa plantea dos escenarios. El primero con la ruta /projects utiliza los formatos definidos por defecto dentro de Morgan; por otro lado, la ruta /publications utiliza un formato de tokens personalizado definido en el método publicationsLogger del archivo morgan.config.js. Para ambas rutas se definieron dos loggers: uno con salida en consola y otro con salida en el archivo morgan.log.\n\nEs importante destacar que es posible utilizar la opción skip para controlar cuándo se ejecuta un logger, permitiendo definir criterios de exclusión, como códigos de respuesta o endpoints específicos, lo que proporciona una mayor flexibilidad para poseer múltiples formatos de login que se ejecuten en casos particulares.`;
    console.log(chalk.cyan(wrap(text, { width: 60 })))
}

function showMenu() {
    console.log("\nElija el nivel de detalle para /projects:")
    console.log("1.- tiny")
    console.log("2.- short")
    console.log("3.- dev")
    console.log("4.- common")
    console.log("5.- combined")
}

async function askOption() {
    const answer = await rl.question("Opcion: ")
    return Number(answer)
}

function isValidOption(option) {
    return validOptions.includes(option)
}

function getFormat(option) {
    return formats[option - 1]
}

function startServer(format) {
    const app = createApp(format)

    app.listen(3000, () => {
        console.log("\nAPI en puerto 3000")
        console.log(`/projects | logger: ${format}`)
        console.log(`/publications | logger: custom`)
    })
}

async function main() {
    showIntroduction()

    let option

    do {
        showMenu()
        option = await askOption()

        if (!isValidOption(option)) {
            console.log("Opción inválida, elige entre 1 y 5")
        }

    } while (!isValidOption(option))

    const format = getFormat(option)
    startServer(format)

    rl.close()
}

main()