
let albums = [];

const boton = document.getElementById("abrirSobre");
const cartas = document.getElementById("cartas");

boton.disabled = true;

fetch("./albums.json")
    .then(response => {
        console.log("Ruta solicitada:", response.url);
        console.log("Estado HTTP:", response.status);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return response.json();
    })
    .then(data => {
        albums = data;
        console.log("Álbumes cargados:", albums.length);

        boton.disabled = false;
        boton.textContent = "Abrir Sobre";
    })
    .catch(error => {
        console.error("Error real:", error);
        boton.textContent = "Error al cargar álbumes";
    });

boton.addEventListener("click", abrirSobre);

function abrirSobre() {
    if (albums.length === 0) return;

    cartas.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const indice = Math.floor(Math.random() * albums.length);
        const album = albums[indice];

        cartas.innerHTML += `
            <div class="carta">
                <h2>${album.title}</h2>
                <h2>${album.artist}</h2>
                <h2>#${album.rank}</h2>
            </div>
        `;
    }
}
