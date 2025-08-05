let myApiKey = "a859d435"; // Replace this with your real OMDB API key

document.getElementById("searchBtn").addEventListener("click", function () {
  const query = document.getElementById("searchInput").value.trim();
  if (query) {
    searchMovies(query);
  }
});

function searchMovies(query) {
  const url = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${myApiKey}`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      const moviesContainer = document.getElementById("movies-container");
      moviesContainer.innerHTML = "";

      const filteredMovies = data.Search || [];

      if (filteredMovies.length === 0) {
        createEmptyView();
      } else {
        filteredMovies.forEach((movie) => {
          createMovieCard(movie);
        });
      }
    })
    .catch((error) => {
      console.error("Error fetching movie data:", error);
      createEmptyView();
    });
}

function createMovieCard(movie) {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  card.innerHTML = `
    <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300"}" alt="${movie.Title}">
    <h3>${movie.Title}</h3>
    <p>Year: ${movie.Year}</p>
    <p>Type: ${movie.Type}</p>
  `;

  document.getElementById("movies-container").appendChild(card);
}

function createEmptyView() {
  const container = document.getElementById("movies-container");
  const message = document.createElement("div");
  message.classList.add("empty-view");
  message.textContent = "No movies found. Try searching for something else!";
  container.appendChild(message);
}
