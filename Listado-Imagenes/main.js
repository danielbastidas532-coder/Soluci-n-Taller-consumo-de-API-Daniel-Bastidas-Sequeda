const galeria = document.getElementById("galeria");

const API_KEY = "qAKu4abYgoj654m8ssYNxfW4DclDbSXMNjVEmoHTsWPq7UnZbnTMyQuE";

async function cargarImagenes() {
    try {
        const respuesta = await fetch(
            "https://api.pexels.com/v1/search?query=technology&per_page=10",
            {
                headers: {
                    Authorization: API_KEY
                }
            }
        );

        const datos = await respuesta.json();

        datos.photos.forEach(foto => {
            const div = document.createElement("div");
            div.classList.add("card");

            div.innerHTML = `
                <img src="${foto.src.medium}" alt="${foto.photographer}">
                <p>Foto por: ${foto.photographer}</p>
            `;

            galeria.appendChild(div);
        });

    } catch (error) {
        console.error("Error:", error);
    }
}

cargarImagenes();