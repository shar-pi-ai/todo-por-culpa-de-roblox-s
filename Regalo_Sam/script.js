function ocultarTodo(){

    document.getElementById("inicio").style.display = "none";
    document.getElementById("capitulo1").style.display = "none";
    document.getElementById("capitulo2").style.display = "none";
    document.getElementById("capitulo3").style.display = "none";
    document.getElementById("capitulo4").style.display = "none";
    document.getElementById("final").style.display = "none";

}



function capitulo1(){

    ocultarTodo();

    document.getElementById("capitulo1").style.display = "block";

    window.scrollTo(0, 0);

}



function capitulo2(){

    ocultarTodo();

    document.getElementById("capitulo2").style.display = "block";

    window.scrollTo(0, 0);

}



function capitulo3(){

    ocultarTodo();

    document.getElementById("capitulo3").style.display = "block";

    window.scrollTo(0, 0);

}



function capitulo4(){

    ocultarTodo();

    document.getElementById("capitulo4").style.display = "block";

    window.scrollTo(0, 0);

}



function finalJuego(){

    ocultarTodo();

    document.getElementById("final").style.display = "block";

}