import { toast } from "react-toastify";

export function montImages(url) {
  return `https://image.tmdb.org/t/p/original/${url}`;
}

export function searchYoutube(url) {
  return `https://www.youtube.com/results?search_query=${url} Trailer`;
}

export function salvarfilme(detail) {
  const minhaLista = localStorage.getItem("@primeflix");

  let filmesSalvos = JSON.parse(minhaLista) || [];

  const hasfilme = filmesSalvos.some((filme) => filme.id === detail.id);
  console.log(hasfilme);

  if (hasfilme) {
    toast.warn("Filme ja esta na lista");
    return;
  }
  filmesSalvos.push(detail);
  localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
  toast.success("filme salvo com sucesso");
}

export function dateFormat(data) {
  return data.split("-").reverse().join("-").replaceAll("-", "/");
}
