// variaveis dos elementos da página
const search = document.getElementById("pesquisar")
const buttonclick = document.getElementById("buttonpesquisar")
const buttonrandom = document.getElementById("randombutton")

// variaveis de outros lugares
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



function nome(){
const pesquisa = dadospegos.filter(dados => (search.value))
console.log(pesquisa)
}

buttonclick.addEventListener ("click", nome )
