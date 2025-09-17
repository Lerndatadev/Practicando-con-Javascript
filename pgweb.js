document.getElementById("searchForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const query = document.getElementById("query").value.trim();
  if (!query) return;

  fetchImages(query);
});

function fetchImages(query) {
  // Aquí deberías reemplazar 'YOUR_ACCESS_TOKEN' con tu token real de Pinterest
  const endpoint = `https://api.pinterest.com/v3/search/pins/?query=${encodeURIComponent(query)}&access_token=YOUR_ACCESS_TOKEN`;

  fetch(endpoint)
    .then(response => response.json())
    .then(data => displayResults(data.pins))
    .catch(error => handleError(error));
}

function displayResults(pins) {
  const resultsContainer = document.getElementById("results");
  resultsContainer.innerHTML = "";

  if (!pins || pins.length === 0) {
    resultsContainer.innerHTML = "<p>No se encontraron resultados 😕</p>";
    return;
  }

  pins.forEach(pin => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${pin.image.url}" alt="${pin.title || 'Imagen'}" />
      <p><strong>Autor:</strong> ${pin.creator?.name || 'Desconocido'}</p>
    `;
    resultsContainer.appendChild(card);
  });
}

function handleError(error) {
  const resultsContainer = document.getElementById("results");
  resultsContainer.innerHTML = `<p>Error al cargar imágenes. Intenta de nuevo más tarde.</p>`;
  console.error("Error API:", error);
}
