
 // Este código só vai agir DEPOIS que o outro JS terminar o fetch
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
    document.getElementById("id-do-id").textContent = "id: " + dadoachado.id;
}

document.addEventListener('dadosCarregados', () => {
 

  // Agora window.dadospegos já existe e está preenchido!
  modifica();
});