
function tipo() {
   const parametrotipo = new URLSearchParams(window.location.search);
   const tipobra = parametrotipo.get('tipo');

   document.getElementById("tiponame").textContent = tipobra.toUpperCase();
   return tipobra
   
}

const tipobra = tipo();

const listaobras = document.querySelectorAll('.obras')

document.addEventListener('dadosCarregados', () => {
 
const dotipo = window.obras.filter(item => item.tipo === tipobra)
console.log(dotipo)

for (let i = 0; i < listaobras.length; i++) {

   const titulo = listaobras[i].querySelector('.nome');
   const autor = listaobras[i].querySelector('.autor');

    titulo.textContent = dotipo[i].titulo;
    autor.textContent = dotipo[i].autor;

}

});

let qntdobra = null






