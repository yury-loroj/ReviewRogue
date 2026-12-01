
// pegar os texto da pasta
async function pegartextos(texto, elemento) {
    const resposta = await fetch(texto)
    const data = await resposta.text()
    console.log(data)
 document.getElementById(elemento).innerHTML = await data
}


pegartextos("../DataBase/textos do site/homepage/p1.txt", "p1")
pegartextos("../DataBase/textos do site/homepage/p2.txt", "p2")
pegartextos("../DataBase/textos do site/homepage/p3.txt", "p3")
pegartextos("../DataBase/textos do site/homepage/p4.txt", "p4")
pegartextos("../DataBase/textos do site/homepage/p5.txt", "p5")
pegartextos("../DataBase/textos do site/homepage/p6.txt", "p6")
pegartextos("../DataBase/textos do site/homepage/p7.txt", "p7") 
