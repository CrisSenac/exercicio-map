const pessoas = [{nome:"João", idade:25}, {nome:"Maria",idade:30}, {nome:"Pedro",idade:22}]

const adicionar = pessoas.map((pessoa) => {
    const categoria = pessoa.idade < 30 ? 'Jovem':'Adulto';
    return {
        pessoa, categoria 
    };
});

console.log(adicionar);