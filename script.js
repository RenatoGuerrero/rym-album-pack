
let albums = [];

fetch("./albums.json")
    .then(response => {
        console.log("Ruta solicitada:", response.url);
        console.log("Estado HTTP:", response.status);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: no se encontró albums.json`);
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
