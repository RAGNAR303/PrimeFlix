// 34654e9cf57e602d1f094457e5c705ec
// https://api.themoviedb.org/3/movie/now_playing?api_key=34654e9cf57e602d1f094457e5c705ec&language=pt-BR

import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  params: {
    api_key: "34654e9cf57e602d1f094457e5c705ec",
    language: "pt-BR",
    pages: 1,
  },
});

export default api;
