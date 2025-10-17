import fs from 'node:fs/promises'

async function lerCardapio() {
    console.log('PIZZARIA BELADONA')
    try {
        const lista = await fs.readFile('pizzas.txt', 'utf-8')

        console.log(`Lista de pizzas:
            ${lista}`)
    } catch (error) {
        console.error(error)
    }
}
lerCardapio()  