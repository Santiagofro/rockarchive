var elementoSeccionResul = document.getElementById("mostrarResultados");

function buscarInfo() {
  elementoSeccionResul.innerHTML = "";
  document.getElementById("parrafoVacio").innerHTML = "";

  var valueSelect = document.getElementById("seleccion").value;
  var valueInputDisco = document
    .getElementById("nombreDisco")
    .value.toLowerCase();
  var valueInputArtista = document
    .getElementById("nombreArtista")
    .value.toLowerCase();

  var urlConsulta =
    "https://api.sheety.co/d45ab0f212bd7091ac6ad5d822bc8765/sfBaseDeDatosProyectoApIs/listadoMusica";
  fetch(urlConsulta)
    .then((response) => response.json())
    .then((data) => {
      var discos = data.listadoMusica;

      if (valueInputDisco !== "") {
        var resultado = discos.filter((disco) =>
          disco.nombreDisco.toLowerCase().includes(valueInputDisco)
        );
        document.getElementById("parrafoVacio").innerHTML = "Búsqueda exitosa";
      } else if (valueInputArtista !== "") {
        var resultado = discos.filter((disco) =>
          disco.artista.toLowerCase().includes(valueInputArtista)
        );
        document.getElementById("parrafoVacio").innerHTML = "Búsqueda exitosa";
      } else if (valueSelect == "rockProgresivo" || valueSelect == "metal") {
        var resultado = discos.filter((disco) =>
          disco.estilo.includes(valueSelect)
        );
        document.getElementById("parrafoVacio").innerHTML = "Búsqueda exitosa";
      }

      for (disco of resultado) {
        var elementoArticle = document.createElement("article");
        var elementoDiv = document.createElement("div");
        var elementoImg = document.createElement("img");
        var elementoH2 = document.createElement("h2");
        var elementoH3 = document.createElement("h3");
        var elementoPAnio = document.createElement("p");
        var elementoPDesc = document.createElement("p");

        elementoImg.src = disco.url;
        elementoH2.innerHTML = disco.nombreDisco;
        elementoH3.innerHTML = disco.artista;
        elementoPAnio.innerHTML = disco.anio;
        elementoPDesc.innerHTML = disco.descripcion;

        elementoDiv.appendChild(elementoH2);
        elementoDiv.appendChild(elementoH3);
        elementoDiv.appendChild(elementoPAnio);
        elementoDiv.appendChild(elementoPDesc);

        elementoArticle.appendChild(elementoImg);
        elementoArticle.appendChild(elementoDiv);

        elementoSeccionResul.appendChild(elementoArticle);

        elementoSeccionResul.classList.add("cajaResultados");
        elementoArticle.classList.add("estiloArticle");
        elementoDiv.classList.add("estiloDiv");
        elementoH3.classList.add("elemH3");
        elementoImg.classList.add("elemImg");
      }
      if (resultado.length === 0) {
        document.getElementById("parrafoVacio").innerHTML =
          "No se encontraron resultados.";
      }
    })

    .catch(
      (error) =>
        (document.getElementById("parrafoVacio").innerHTML =
          "Búsqueda fallida. Ingrese un valor")
    );

  document.getElementById("seleccion").value = "";
  document.getElementById("nombreDisco").value = "";
  document.getElementById("nombreArtista").value = "";
}
