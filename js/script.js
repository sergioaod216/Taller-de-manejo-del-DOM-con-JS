// Ejercicio 1: Selección de elementos
const titulo = document.getElementById("titulo");
const descripcion = document.querySelector(".descripcion");

console.log("Título:", titulo);
console.log("Descripción:", descripcion);

// Ejercicio 2: Modificar contenido
const botonCambiarTexto = document.getElementById("cambiarTexto");

botonCambiarTexto.addEventListener("click", function () {
  titulo.textContent = "Nuevo texto desde JavaScript";
});

// Ejercicio 3: Cambiar estilos
const botonCambiarEstilo = document.getElementById("cambiarEstilo");

botonCambiarEstilo.addEventListener("click", function () {
  titulo.style.color = "blue";
  titulo.style.fontSize = "40px";
  titulo.style.backgroundColor = "yellow";
});

// Ejercicio 4: Mostrar texto en tiempo real
const entradaTexto = document.getElementById("entradaTexto");
const textoEnVivo = document.getElementById("textoEnVivo");

entradaTexto.addEventListener("input", function () {
  textoEnVivo.textContent = entradaTexto.value;
});

// Mini proyecto: Contador interactivo
let contador = 0;

const numero = document.getElementById("numero");
const botonAumentar = document.getElementById("aumentar");
const botonDisminuir = document.getElementById("disminuir");

function actualizarContador() {
  numero.textContent = contador;

  if (contador > 0) {
    numero.style.color = "green";
  } else if (contador < 0) {
    numero.style.color = "red";
  } else {
    numero.style.color = "black";
  }
}

botonAumentar.addEventListener("click", function () {
  contador++;
  actualizarContador();
});

botonDisminuir.addEventListener("click", function () {
  contador--;
  actualizarContador();
});