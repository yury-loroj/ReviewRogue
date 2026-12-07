// variaveis
const search = document.getElementById("pesquisar")
const buttonclick = document.getElementById("buttonpesquisar")
const database_obras = "../database/obras.json"; 
window.obras = null;

// funcao async para pegar dados
async function pegardados(database) {

    const resposta = await fetch(database)
    window.obras = await resposta.json()
    //teste para ver se foi
    console.log(window.obras)
     document.dispatchEvent(new Event('dadosCarregados'));

}

pegardados(database_obras);

//funcao que filtra nome e coloca um id na pagina
function procuranome(){

    const pesquisa = window.obras.filter(item => item.nome.toLowerCase().includes(search.value.toLowerCase()))
    console.log(pesquisa)
    window.location.href = `../HTML/obra.html?id=${pesquisa[0].id}`;
    
}

buttonclick.addEventListener ("click", procuranome)

