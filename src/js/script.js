const vinhos = [
    {
        nome: "Cabernet",
        tipo: "Tinto",
        safra: 2018,
        estoque: 12
    },

    {
        nome: "Premium",
        tipo: "Branco",
        safra: 2021,
        estoque: 4
    },

    {
        nome: "Pinot",
        tipo: "Rosé",
        safra: 2022,
        estoque: 7
    },

    {
        nome: "Merlot",
        tipo: "Tinto",
        safra: 2019,
        estoque: 3
    },

    {
        nome: "Pérgola",
        tipo: "Tinto",
        safra: 2025,
        estoque: 9
    }
];

let opcao;
let mensagem;

function voltarMenu(mensagem) {
    alert(`${mensagem}\nVocê será redirecionado ao menu principal!`);
}

// LISTAR TODOS OS VINHOS
function mostrarVinhos(vinhos) {

    let vinhosGeral = "";
    vinhos.forEach((vinho) => {
        vinhosGeral +=
        `Nome: ${vinho.nome}, Tipo: ${vinho.tipo}, Safra: ${vinho.safra}, Estoque: ${vinho.estoque}\n`;
    });

    return vinhosGeral;
}


// VINHOS COM ESTOQUE BAIXO
function mostrarVinhosEstoqueBaixo(vinhos) {

    const estoqueBaixo = vinhos.filter(vinho => vinho.estoque < 5);
    let texto = "";

    if (estoqueBaixo.length > 0) {
        estoqueBaixo.forEach(vinho => {
            texto += `Nome: ${vinho.nome} - Tipo: ${vinho.tipo} - Safra: ${vinho.safra} - Estoque: ${vinho.estoque}\n`;
        });

    } else {
        texto = "Não há vinhos com estoque baixo!";
    }

    return texto;
}


// ESTOQUE TOTAL
function calcularEstoqueTotal(vinhos) {

    const estoqueTotal = vinhos.reduce((total, vinho) => {
        return total + vinho.estoque;
    }, 0);

    return estoqueTotal;
}


// NOMES EM MAIÚSCULO
function mostrarNomesMaiusculos(vinhos) {

    const nomesMaiusculos = vinhos.map(vinho =>
        vinho.nome.toUpperCase()
    );

    let nomes = "";
    if (nomesMaiusculos.length > 0) {

        nomesMaiusculos.forEach(nome => {
            nomes += `${nome}\n`;
        });

    } else {
        nomes = "Não há vinhos cadastrados!";
    }

    return nomes;
}


alert("Seja bem-vindo à Vinheria Agnello!");

do {

    opcao = parseInt(prompt("O que deseja fazer? \n1- Adicionar novos vinhos \n2- Listar todos os vinhos \n3- Mostrar vinhos com estoque baixo \n4 -Calcular estoque total \n5- Exibir nomes dos vinhos em caixa alta \n6- Sair"))

    switch (opcao) {

        case 1:

            const nome = prompt("Digite o nome do vinho:");
            const tipo = prompt("Digite o tipo do vinho (Tinto, Branco, Rosé):");
            const safra = prompt("Digite a safra do vinho:");
            const estoque = parseInt(prompt("Digite a quantidade em estoque:"));

            vinhos.push({nome, tipo, safra, estoque}); //para inserir um novo vinho no array

            mensagem = "Vinho adicionado com sucesso!";
            voltarMenu(mensagem);

            break;

        case 2:

            alert(mostrarVinhos(vinhos));

            mensagem = "Esses são todos os vinhos cadastrados!";
            voltarMenu(mensagem);

            break;


        case 3:

            alert(mostrarVinhosEstoqueBaixo(vinhos));

            mensagem = "Esses são os vinhos com estoque baixo!";
            voltarMenu(mensagem);

            break;


        case 4:

            alert(`Estoque total: ${calcularEstoqueTotal(vinhos)}`);

            mensagem = "Esse é o estoque total de vinhos!";
            voltarMenu(mensagem);

            break;


        case 5:

            alert(mostrarNomesMaiusculos(vinhos));

            mensagem ="Esses são os nomes dos vinhos em caixa alta!";
            voltarMenu(mensagem);

            break;


        case 6:
            alert("Obrigado por utilizar o sistema da Vinheria Agnello!");
            break;


        default:

            alert("Opção inválida!");

            break;
    }

} while (opcao !== 6);


// ==============================
// CONSOLE
// ==============================


// VINHOS CADASTRADOS
console.log("VINHOS CADASTRADOS:");
console.log(mostrarVinhos(vinhos));


// VINHOS COM ESTOQUE BAIXO
console.log("VINHOS COM ESTOQUE BAIXO:");
console.log(mostrarVinhosEstoqueBaixo(vinhos));


// ESTOQUE TOTAL
console.log("ESTOQUE TOTAL DE VINHOS:");
console.log(`Estoque total: ${calcularEstoqueTotal(vinhos)}`);


// NOMES DOS VINHOS EM CAIXA ALTA
console.log("NOMES DOS VINHOS EM CAIXA ALTA:");
console.log(mostrarNomesMaiusculos(vinhos));