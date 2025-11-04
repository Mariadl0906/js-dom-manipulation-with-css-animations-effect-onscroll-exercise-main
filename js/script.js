"use strict";

const sections = document.querySelectorAll("section");

//Tager fat om browservinduet 
window.onscroll = () => {
    sections.forEach(sec => {
        //Får nuværende scroll position
        let scrollDistance = window.scrollY; 
        //Får sektionens position ift. toppen af dokumentet
        let secDistance = sec.offsetTop;
        //Hvis sektionen er kommet ind i synsfeltet, tilføjes 'show-animate' ellers fjernes den
        if(scrollDistance >= secDistance){
            sec.classList.add("show-animate");
        } else {
            sec.classList.remove("show-animate");
        }
});

};

const secOne = document.querySelector(".sec1");
secOne.addEventListener("mouseover", function() {
    this.classList.add("scale");
});

secOne.addEventListener("mouseout", function () {
  this.classList.remove("scale");
});

const dogElem = document.getElementById("dogElem");

if (dogElem) {

dogElem.addEventListener("click", function() {
    this.classList.toggle("anim-scale");
})

}