const API_KEY = "58ad70e4a6ed5b7bc5c676324aa7e4b1";
const BASE_URL = "https://api.themoviedb.org/3";

// ---------------- Trending Movies ----------------
export const fetchTrendingMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=en-US`);
    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error("Error Fetching trending movies", error);
    return [];
  }
};

// ---------------- Popular Movies ----------------
export const fetchPopularMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error("Error fetching popular movies", error);
    return [];
  }
};

// ---------------- Top-Rated Movies ----------------
export const fetchTopRatedMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`);
    const data = await response.json();
    
    return data.results;
  } catch (error) {
    console.error("Error fetching top rated movies", error);
    return [];
  }
};

// ---------------- By Genre ----------------
export const fetchMoviesByGenre = async (genreId) => {
  try {
    const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=${genreId}&page=1`);
    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error("Error Fetching popular movies", error);
    return [];
  }
};

// ---------------- Genres ----------------
export const fetchGenres = async () => {
  try {
    const response = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`);
    const data = await response.json();

    return data.genres;
  } catch (error) {
    console.error("Error fetching movie genres", error);
    return [];
  }
};

// ---------------- Movie Details ----------------
export const fetchMovieDetails = async (movieId) => {
  try {
    const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`);
    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error Fetching popular movies", error);
    return [];
  }
};

// ---------------- Search Movies ----------------
export const searchMovies = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1`);
    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error("Error Fetching popular movies", error);
    return [];
  }
};

// ---------------- Image Url ----------------
export const getImageUrl = (path, size = "original") => {
  if (!path) return "https://via.placeholder.com/400x600?text=No+Image+Available";
  return `https://image.tmdb.org/t/p/${size}${path}`;
};