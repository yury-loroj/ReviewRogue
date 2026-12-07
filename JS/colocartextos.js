// pegar os texto da pasta
async function pegartextos(texto, elemento) {
    const resposta = await fetch(texto)
    const data = await resposta.text()
 document.getElementById(elemento).innerHTML = await data
}

// coloca texto na homepage
pegartextos("./database/textos do site/homepage/p1.txt", "p1")
pegartextos("./database/textos do site/homepage/p2.txt", "p2")
pegartextos("./database/textos do site/homepage/p3.txt", "p3")
pegartextos("./database/textos do site/homepage/p4.txt", "p4")
pegartextos("./database/textos do site/homepage/p5.txt", "p5")
pegartextos("./database/textos do site/homepage/p6.txt", "p6")
pegartextos("./database/textos do site/homepage/p7.txt", "p7") 
//obs dava para fazer um for mas achei mais pratico e preguiça.