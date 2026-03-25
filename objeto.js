// let pessoa = {
//     nome:'wendell',
//     idade: 17,
//     falar: function (){
//         console.log('ola, meu nome é ' + this.nome)
//     },
// }
// console.log(pessoa.idade) chamar separado
// pessoa.falar() chamar console.log



//ATIVIDADES 1

// let carro = {
//     marca: 'lamborghini',
//     modelo: 'urus',
//     ano: 2025,
// }
// console.log(carro.modelo)



// let aluno = {
//     nome:'wendell',
//     idade: 17,
// }
// aluno.idade = 18
// console.log(aluno.idade)



// let produto = {
//     nome: 'iphone',
//     preco: 3000,
//     falar: function(){
//         console.log('o ' + this.nome + ' custa ' + this.preco)
//     },
// }
// produto.falar()



// let pessoa = {
//     nome:'wendell',
// }
// pessoa.idade = 17

// console.log(pessoa.idade)
// console.log(pessoa.nome)

// console.log(pessoa['idade'])
// console.log(pessoa['nome'])



// let pessoa = {
//     nome:'wendell',
//     idade:17
// }

// console.log(pessoa.idade)
// console.log(pessoa.nome)



// let carro = {
//     marca: 'ford',
//     modelo: 'Ka',
//     ano: 2015,
//     falar: function(){
//         console.log('carro: ' + this.marca + this.modelo + ' - ' + this.ano)
//     },
// }
// carro.falar()



// let produto = {
//     preco: 50
// }
// produto.preco = 80

// console.log(produto.preco)



// let aluno = {
//     nome: 'wendell'
// }
// aluno.nota = 10

// console.log(aluno)



// let pessoa = {
//     nome:'wendell',
//     idade: 17
// }

// console.log(pessoa.idade)
// console.log(pessoa.nome)

// console.log(pessoa['idade'])
// console.log(pessoa['nome'])



// let pessoa = {
//     falar: function(){
//         console.log('olá')
//     },
// }
// pessoa.falar()



// let pessoa = {
//     nome: 'joao',
//     falar: function(){
//         console.log('meu nome é ' + this.nome)
//     },
// }
// pessoa.falar()



// let produto = {
//   nome: "iphone",
//   preco: 3000,

//   desconto(porcentagem) {
//     let valorDesconto = this.preco * (porcentagem / 100)
//     this.preco -= valorDesconto
//   }
// }


// produto.desconto(10)
// console.log(produto.preco)



// let aluno = {
//     nome: 'wendell',
//     notas:[7,7,5]
// }
// console.log('notas do ' + aluno.nome + ': ' + aluno.notas)



// let pessoa = {
//   nome: "wendell",
//   idade: 17,
//   cidade: "caxias do sul"
// };

// for (let propriedade in pessoa) {
//   console.log(propriedade + ": " + pessoa[propriedade]);
// }



// let aluno = {
//     nome: 'wendell',
//     notas: [7,8,2],
//     media: function(){
//         let soma = this.notas.reduce((total, nota) => total + nota, 0);
//         return soma / this.notas.length
//     }
// }
// console.log(aluno.media())



// let alunos = [
//   { nome: "Ana", nota: 8 },
//   { nome: "Bruno", nota: 6 },
//   { nome: "Carla", nota: 7 },
//   { nome: "Diego", nota: 5 },
//   { nome: "Eduardo", nota: 9 }
// ];

// let nomesAprovados = alunos
//   .filter(aluno => aluno.nota >= 7)
//   .map(aluno => aluno.nome);

// console.log(nomesAprovados);



// let  contaBancaria = {
//   saldo: 1000, 

//   depositar(valor) {
//     if (valor > 0) {
//       this.saldo += valor;
//       console.log(`Depósito de R$${valor} realizado. Saldo atual: R$${this.saldo}`);
//     } else {
//       console.log("Valor de depósito inválido.");
//     }
//   },

//   sacar(valor) {
//     if (valor > 0 && valor <= this.saldo) {
//       this.saldo -= valor;
//       console.log(`Saque de R$${valor} realizado. Saldo atual: R$${this.saldo}`);
//     } else {
//       console.log("Saldo insuficiente");
//     }
//   }
// };

// contaBancaria.depositar(500); 
// contaBancaria.sacar(300);    



// let usuario = {
//   nome: "João",
//   logado: false,

//   login() {
//     this.logado = true;
//     console.log(`${this.nome} está agora logado.`);
//   },

//   logout() {
//     this.logado = false;
//     console.log(`${this.nome} saiu da conta.`);
//   }
// };

// usuario.login();  
// usuario.logout();  



// let pessoa = {
//   nome: "wendell",
//   idade: 17,
//   endereco: {
//     cidade: "caxias do sul",
//     estado: "RS"
//   }
// };

// console.log(pessoa.endereco.cidade);



// let produtos = [
//   { nome: "Teclado", preco: 80 },
//   { nome: "Monitor", preco: 250 },
//   { nome: "Mouse", preco: 50 },
//   { nome: "Cadeira", preco: 300 },
//   { nome: "Pen Drive", preco: 120 }
// ];

// const produtosCaros = produtos.filter(produto => produto.preco > 100);

// console.log(produtosCaros);



// let sistema = {
//   usuarios: [],

//   adicionarUsuario(nome) {
//     let existe = this.usuarios.some(u => u.nome === nome);
//     if (existe) {
//       console.log(`Usuário ${nome} já existe!`);
//     } else {
//       this.usuarios.push({ nome });
//       console.log(`Usuário ${nome} adicionado.`);
//     }
//   },

//   listarUsuarios() {
//     console.log("Usuários cadastrados:");
//     this.usuarios.forEach(u => console.log(u.nome));
//   }
// };

// sistema.adicionarUsuario("wendell");
// sistema.adicionarUsuario("Bryan");
// sistema.adicionarUsuario("lucas");
// sistema.listarUsuarios();



// let carrinho = {
//   produtos: [],

//   adicionar(produto) {
//     this.produtos.push(produto);
//     console.log(`${produto.nome} adicionado ao carrinho.`);
//   },

//   remover(nome) {
//     const index = this.produtos.findIndex(p => p.nome === nome);
//     if (index !== -1) {
//       this.produtos.splice(index, 1);
//       console.log(`${nome} removido do carrinho.`);
//     } else {
//       console.log(`${nome} não encontrado no carrinho.`);
//     }
//   },

//   total() {
//     const valorTotal = this.produtos.reduce((acc, p) => acc + p.preco, 0);
//     console.log(`Total do carrinho: R$${valorTotal}`);
//     return valorTotal;
//   }
// };

// carrinho.adicionar({ nome: "Teclado", preco: 80 });
// carrinho.adicionar({ nome: "Monitor", preco: 250 });
// carrinho.total();     
// carrinho.remover("Teclado");
// carrinho.total();  



// let sistemaNotas = {
//   alunos: [],

//   adicionarAluno(nome, nota) {
//     this.alunos.push({ nome, nota });
//     console.log(`Aluno ${nome} cadastrado com nota ${nota}.`);
//   },

//   mediaTurma() {
//     if (this.alunos.length === 0) return 0;
//     let soma = this.alunos.reduce((acc, aluno) => acc + aluno.nota, 0);
//     return soma / this.alunos.length;
//   },

//   alunosAprovados() {
//     return this.alunos.filter(aluno => aluno.nota >= 7);
//   }
// };

// sistemaNotas.adicionarAluno("wendell", 8);
// sistemaNotas.adicionarAluno("Bryan", 6);
// sistemaNotas.adicionarAluno("lucas", 7);

// console.log(`Média da turma: ${sistemaNotas.mediaTurma()}`); 
// console.log("Alunos aprovados:");
// sistemaNotas.alunosAprovados().forEach(a => console.log(`${a.nome} - Nota: ${a.nota}`));



let banco = {
    contas: [],

    criarConta(nome, saldo) {
        this.contas.push({ nome, saldo });
    },

    transferir(de, para, valor) {
        let origem = this.contas.find(c => c.nome === de);
        let destino = this.contas.find(c => c.nome === para);

        if (origem && destino && origem.saldo >= valor) {
            origem.saldo -= valor;
            destino.saldo += valor;
        }
    }
};