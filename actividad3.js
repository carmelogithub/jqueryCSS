console.log("Actividad 3 cargada");
console.error("Error de ejemplo en Actividad 3");
console.warn("Advertencia de ejemplo en Actividad 3");

function cambiarTexto(){
   /* const titulo=document.getElementsByTagName("h2")[0];
    titulo.innerText="Texto cambiado desde actividad3.js";*/
    $("h2").text("Texto cambiado desde actividad3.js usando jQuery");
    $("a").attr("href","https://www.example.com");


}