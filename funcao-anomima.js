setTimeout(function () {
    console.log('Função anômima executada após 2 segundos.')
}, 2000)

const minhaFuncao = function(parametro){
    return parametro * 2
}
console.log(minhaFuncao(5))