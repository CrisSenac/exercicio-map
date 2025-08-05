let num1 = 20, num2 = 30, resp = 0.0
let operador = ""

function somaValor(num1, num2) {
    return num1 + num2
}

function subtrairValor(num1, num2) {
    return num1 - num2
}

function multiplicarValor(num1, num2) {
    return num1 * num2
}

function dividirValor(num1, num2) {
    return num1 / num2
}

let operacao = 4


switch (operacao) {
    case 1: resp = somaValor(num1, num2)
        operador = 'soma'
        break
    case 2: resp = subtrairValor(num1, num2)
        operador = 'subtração'
        break
    case 3: resp = multiplicarValor(num1, num2)
        operador = 'multiplicação'
        break
    case 4: resp = dividirValor(num1, num2)
        operador = 'divisão'
        break
}

console.log(`A ${operador} de ${num1} e ${num2} resultou em ${resp}`)