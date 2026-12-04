
let albums = [];

const boton = document.getElementById("abrirSobre");
const cartas = document.getElementById("cartas");

boton.disabled = true;

// Cargar álbumes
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

// Sistema de rarezas

function obtenerRareza() {
    const numero = Math.random() * 100;

    if (numero < 1) {
        return "Legendary";
    } else if (numero < 5) {
        return "Epic";
    } else if (numero < 20) {
        return "Rare";
    } else {
        return "Common";
    }
}


// Abrir sobre
boton.addEventListener("click", abrirSobre);


function abrirSobre() {
    if (albums.length === 0) return;

    cartas.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const rareza = obtenerRareza();

        const rangos = {
            Legendary: [1, 10],
            Epic: [11, 25],
            Rare: [26, 50],
            Common: [51, 100]
        };

        const [min, max] = rangos[rareza];

        const disponibles = albums.filter(album =>
            album.rank >= min && album.rank <= max
        );

        if (disponibles.length === 0) continue;

        const album = disponibles[
            Math.floor(Math.random() * disponibles.length)
        ];

        cartas.innerHTML += `
            <div class="carta ${rareza.toLowerCase()}">
                <h2>${album.title}</h2>
                <h2>${album.artist}</h2>
                <h2>#${album.rank}</h2>
                <h3>${rareza}</h3>
            </div>
        `;
    }
}
