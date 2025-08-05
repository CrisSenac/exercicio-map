const usuarios = [
    { nome: "Ana", idade: 20 },
    { nome: "João", idade: 25 },
    { nome: "Carlos", idade: 30 }
  ];
  
const nomes = usuarios.map((usuario) => {
    
})






  // Use .map para criar um array apenas com os nomes.


  const pessoas = [{nome:"João", idade:25}, {nome:"Maria",idade:30}, {nome:"Pedro",idade:22}]

const adicionar = pessoas.map((pessoa) => {
    const categoria = pessoa.idade < 30 ? 'Jovem':'Adulto';
    return {
        pessoa, categoria 
    };
});

console.log(adicionar);