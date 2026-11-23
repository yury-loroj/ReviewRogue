const verity1 = "loroj"
const verity2 = "1234"

const userform = document.getElementById("userform")
const senhaform = document.getElementById("senhaform")

function mostrarsenha(){

    if(senhaform.type == "password"){
        senhaform.type = "text";
    }else{
        senhaform.type = "password";
    }
}

function acessarconta(){
    
    if (userform.value === linha[0] && senha.value === linha[1]) {
        window.location.replace("../index.html")
    } else {
        
    }
}