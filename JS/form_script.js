// formulario foi feito para ser um campo de teste para por as funcionalidades

//variaveis
const buttonclick = document.getElementById("buttonlogin")
const userform = document.getElementById("userform")
const senhaform = document.getElementById("senhaform")

const database_users = "../DataBase/perfis.json";

let dadospegos = null;

//função que vai pegar os dados do database
async function pegardados(database) {

    const resposta = await fetch(database)
    dadospegos = await resposta.json()
    //teste para ver se foi
    console.log(dadospegos)

}

pegardados(database_users);


function login(){

    if (!dadospegos) {
        alert("O sistema ainda está carregando os dados, tente novamente.");
        return;
    }

    //teste para ver se ta funcionando
    console.log("Digitado:", userform.value, senhaform.value);
    console.log("No JSON:", dadospegos[0].name, dadospegos[0].senha);


   
    if (userform.value === dadospegos[0].name && senhaform.value === dadospegos[0].senha) {
        window.location.replace("index.html");
    }
    
    if (userform.value === dadospegos[3].name && senhaform.value === dadospegos[3].senha) {
        window.location.replace("index.html");
    }
    else{
        alert("Usuário ou senha incorretos, tente novamente.");
    }
    
}
buttonclick.addEventListener("click", login)

function mostrarsenha(){

    if(senhaform.type == "password"){
        senhaform.type = "text";
    }else{
        senhaform.type = "password";
    }
}