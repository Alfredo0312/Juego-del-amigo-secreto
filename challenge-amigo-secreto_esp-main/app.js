// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//Crear la lista en cuanto el boton sea activado y limpiar el espacio para poder agregar otro nombre

let lista = [];
let amigoSorteado = 0;



function agregarAmigo (){
    let listaUl = document.getElementById('listaAmigos');
    let nombreAmigo = document.getElementById('amigo').value;
    let Li = document.createElement('li');
    let text = document.createTextNode(nombreAmigo);
    limpiarTexto();
if (nombreAmigo == "" ){
    alert('Agrega un nombre valido.');
}else {
    listaUl.appendChild(Li);
    Li.appendChild(text);
    lista.push(nombreAmigo);
    console.log(lista);
    return (lista);
}
}

function sortearAmigo (){    
//Elegir de manera aleatoria al amigo apartir de la lista
let numeroAmigos = lista.length;
amigoSorteado = Math.floor(Math.random()*numeroAmigos);
//Dar a conocer el nombre sorteado con un mensaje 
resultadoSorteo = document.getElementById('resultado');
Li = document.createElement('li');
text=document.createTextNode(`El ganador es: ${lista[amigoSorteado]}`);
resultadoSorteo.appendChild(Li);
Li.appendChild(text);

}

function limpiarTexto (){
    document.querySelector('#amigo').value = "";
}

