const numero = document.getElementById('numero');
const btnIncrementar = document.getElementById('btnIncrementar');

let contadorActual = localStorage.getItem('contadorPersistente') || 0;
numero.textContent = contadorActual;

btnIncrementar.addEventListener('click', function () {
    contadorActual++;
    numero.textContent = contadorActual;
    localStorage.setItem('contadorPersistente', contadorActual);
});