/**
 * Módulo de funciones utilitarias.
 * Este archivo contiene funciones auxiliares que serán utilizadas y llamadas
 * desde el archivo principal para realizar varias operaciones.
 */



import { stays } from "./stays.js";


mostrarLugares();

function mostrarLugares() {

    const contenedor = document.getElementById("tarjeta");
    contenedor.innerHTML = "";

    for (let i = 0; i < stays.length; i++) {

        const lugar = stays[i];

        contenedor.innerHTML += `
            <div >

            <img class="rounded-3xl w-full h-60 object-cover" src="${lugar.photo}" alt="${lugar.title}">
            <div class="flex justify-between text-xs text-gray-600">
            <p>${lugar.type} ${lugar.beds ? ". " + lugar.beds + " beds" : ""}</p>
            <span class="flex items-center gap-1">
             <img src="./public/icons/estrella.svg" alt="star" class="w-4 h-4"> ${lugar.rating} </span>
            </div>
            <h2 class="text-lg font-bold"> ${lugar.title} </h2> </div>
        `;
    }
}

mostrarLugares()

// let ubicacion = document.querySelector("#ubicacion")
// let invitado = document.querySelector("#invitado")
// let busqueda = document.querySelector("#busqueda")
let addContactBtn = document.querySelector("#addContactBtn");
let modal = document.querySelector("#modal");
let closeModal = document.querySelector("#closeModal");
 
function toggleModal(){
    modal.classList.toggle("hidden")

}
addContactBtn.addEventListener("click",toggleModal)
closeModal.addEventListener("click",toggleModal)