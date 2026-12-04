let albums=[];

fetch("albums.json")
.then(response=>response.json())
.then(data=>{
    albums=data;
});

const boton = document.getElementById("abrirSobre");
const cartas = document.getElementById("cartas");

boton.addEventListener("click", abrirSobre);

function abrirSobre() {

    cartas.innerHTML="";

    for(let i= 0; i<5; i++){
        const indice = Math.floor(Math.random()*albums.length);

        const album = albums[indice];

        cartas.innerHTML += `
        <div class="carta">
            <h2>${album.title}</h2>
            <h2>${album.artist}</h2>
            <h2>${album.rank}</h2>
        </div>
        `;

    }
    
}