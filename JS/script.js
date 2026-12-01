const search = document.getElementById("pesquisar")

const database_obras = "../DataBase/obras.json";

let dadospegos = null;

//função que vai pegar os dados do database
async function pegardados(database) {

    const resposta = await fetch(database)
    dadospegos = await resposta.json()
    //teste para ver se foi
    console.log(dadospegos)

}

pegardados(database_obras);

function pesquisar(nome){
    return nome === dadospegos.name;
}

const pesquisa = dadospegos.filter(pesquisar(search.value))
console.log(pesquisa)

