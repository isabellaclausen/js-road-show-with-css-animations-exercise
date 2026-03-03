"use strict";

/* Hente alle DOM-elememter */

const getRedCar = document.querySelector("#redcar");
const getBlueCar = document.querySelector("#blueCar");
const getPoliceCar = document.querySelector("#policeCar");

const sun = document.querySelector(".sun")
const scene = document.querySelector(".scene")

/* Opretter lydobjekter */

const soundRedCar = new Audio();
soundRedCar.src = "../sound/redCarHorn.wav";

const soundPoliceCar = new Audio();
soundPoliceCar.src = "../sound/policeCarSound.wav";

const soundBlueCar = new Audio();
soundBlueCar.src = "../sound/blueCarSound.wav";

/* Tjek om den røde bil (getRedCar) med ID attributten "redcar" findes i DOM */

if (getRedCar) {
    getRedCar.addEventListener("click", () => {
        soundRedCar.play();
});

}

/* Tjek om den politibil (getPoliceCar) med ID attributten "redcar" findes i DOM */

if (getPoliceCar) {
    getPoliceCar.addEventListener("click", () => {
        soundPoliceCar.play();
});

}

/* Tjek om den blå bil (getBlueCar) med ID attributten "redcar" findes i DOM */

if (getBlueCar) {
    getBlueCar.addEventListener("click", () => {
        soundBlueCar.play();
});

}

if (sun && scene) {
    sun.addEventListener("click", () =>{
scene.classList.toggle("night");
    });
}

