const slider =  document.querySelectorAll('.s');
const btnAnt = document.getElementById('ant');
const btnProx = document.getElementById('dep');

let atual = 0;

function EscS() {
    slider.forEach(item  => item.classList.remove('on'))
}

function MostS(){
    slider[atual].classList.add('on')
}

function Proxs() {
    EscS()
    if(atual === slider.length -1) {
        atual = 0
    } else {
        atual++
    }
    MostS()
}

function Ants() {
    EscS()
    if(atual === 0) {
        atual = slider.length -1
    } else {
        atual--
    }
    MostS()
}

btnProx.addEventListener('click', Proxs)
btnAnt.addEventListener('click', Ants)

console.log(slider)