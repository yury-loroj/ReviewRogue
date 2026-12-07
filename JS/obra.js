
 // Este código só vai agir depois que o outro JS terminar o fetch
  const urlParams = new URLSearchParams(window.location.search);
  const idObra = urlParams.get('id');


async function modifica() {
    const dadoachado = await window.obras.find(obras => obras.id == idObra);
    await console.log(dadoachado)
    document.getElementById("nome-obra").textContent = dadoachado.nome;
    document.getElementById("data").textContent = "Ano: " + dadoachado.ano;
    document.getElementById("tipo").textContent = "Tipo: " + dadoachado.tipo;
    document.getElementById("genero").textContent = "Gênero: " + dadoachado.genero;
    document.getElementById("autor").textContent = "Autor: " + dadoachado.autor;
    document.getElementById("img-obra").src = dadoachado["img-url"];

  
}
async function portextos(parte) {
    const textopego = await fetch(`../database/textos do site/textobra/${parte}/${idObra}_${parte}.txt`);
    const emtxt =  await textopego.text();
    document.getElementById(parte).innerHTML = emtxt;
}

document.addEventListener('dadosCarregados', () => {
 

  // Agora window.dadospegos já existe e está preenchido!
  modifica();

  portextos("enredo");
  portextos("curiosidade")
  portextos("importancia")
});