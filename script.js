// =============================
// ANIMACIÓN AL HACER SCROLL
// =============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("mostrar");

        }

    });

},
{
    threshold:0.15
});


sections.forEach(section=>{

    observer.observe(section);

});


// =============================
// CONTADORES ANIMADOS
// =============================

const counters = document.querySelectorAll(".card h3");


counters.forEach(counter=>{

    const objetivo = counter.innerText;

    const numero = parseInt(objetivo);


    if(!isNaN(numero)){

        let inicio = 0;


        const actualizar = ()=>{

            inicio += Math.ceil(numero/100);


            if(inicio >= numero){

                counter.innerText = objetivo;

            }else{

                counter.innerText = inicio;

                requestAnimationFrame(actualizar);

            }

        };


        actualizar();

    }

});


// =============================
// GALERÍA INTERACTIVA
// =============================

const imagenes = document.querySelectorAll(".gallery-grid img");


imagenes.forEach(imagen=>{


    imagen.addEventListener("click",()=>{


        const ventana = document.createElement("div");


        ventana.classList.add("visor");


        ventana.innerHTML = `

        <img src="${imagen.src}">

        `;


        document.body.appendChild(ventana);



        ventana.addEventListener("click",()=>{

            ventana.remove();

        });


    });


});


// =============================
// FORMULARIO
// =============================


const formulario = document.querySelector("form");


formulario.addEventListener("submit",(e)=>{


    e.preventDefault();


    alert(
    "¡Gracias por apoyar Construyamos el Futuro: EcoAulas Cajamarca!"
    );


    formulario.reset();


});


// =============================
// BOTÓN SUBIR
// =============================


const botonArriba = document.createElement("button");


botonArriba.innerHTML="↑";


botonArriba.classList.add("arriba");


document.body.appendChild(botonArriba);



window.addEventListener("scroll",()=>{


    if(window.scrollY > 500){

        botonArriba.style.display="block";

    }else{

        botonArriba.style.display="none";

    }


});



botonArriba.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});