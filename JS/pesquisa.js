// variaveis dos elementos da nav
const search = document.getElementById("pesquisar")
const buttonclick = document.getElementById("buttonpesquisar")
const buttonrandom = document.getElementById("randombutton")

// variaveis de outros lugares
const database_obras = "../database/obras.json";


window.obras = null;

//função que vai pegar os dados do database
async function pegardados(database) {

    const resposta = await fetch(database)
    window.obras = await resposta.json()
    //teste para ver se foi
    console.log(window.obras)
     document.dispatchEvent(new Event('dadosCarregados'));

}

pegardados(database_obras);

//ele vai pegar a id da variavel 

function nome(){

    const pesquisa = window.obras.filter(item => item.nome.toLowerCase() == search.value.toLowerCase())
const pesquisa4 = window.obras.filter(item => item.tipo == "filme")
const pesquisa2 = window.obras.filter(item => item.tipo == "série")
const pesquisa3 = window.obras.filter(item => item.tipo == "curta")
console.log(pesquisa)
console.log(pesquisa2)
console.log(pesquisa3)

window.location.href = `../HTML/obra.html?id=${pesquisa[0].id}`;
}

buttonclick.addEventListener ("click", nome )

