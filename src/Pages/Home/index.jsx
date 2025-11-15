import { useEffect, useState } from "react";
import api from "../../services/api";
import { montImages } from "../../utils/montImages";
import { Link } from "react-router-dom";
import Average from "../../components/Average";

function Home() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log(filmes);

  useEffect(() => {
    async function loadFilmes() {
      const {
        data: { results },
      } = await api.get("movie/now_playing");

      setFilmes(results.slice(0, 10));
      setLoading(false);
    }
    loadFilmes();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center flex-col justify-center h-screen w-screen">
        <div className="rounded-full w-10 h-10 border-4 border-white/60 border-r-blue-700 animate-spin"></div>
        <h2 className="text-4xl text-white">Carregando Filmes...</h2>
      </div>
    );
  }

  return (
    <main className="flex justify-center items-center flex-col p-2 ">
      <h1 className="text-center font-extrabold text-white mt-14 mb-10 text-4xl ">
        Filmes Lançamento
      </h1>

      <section className="flex justify-center items-center flex-wrap max-w-6xl gap-4 ">
        {filmes &&
          filmes.map((item) => (
            <article
              key={item.id}
              className="relative flex items-center flex-col w-full h-full max-w-[400px] max-h-[350px] duration-300 hover:scale-105  "
            >
              <h2 className="text-center font-extrabold text-white p-3 ">
                {item.title}
              </h2>

              <div className="relative">
                <img
                  className="w-full object-cover block rounded-t-md"
                  src={montImages(item.backdrop_path)}
                  alt={item.title}
                />
                <Average voto={item.vote_average} />
              </div>

              <Link
                to={`/filme/${item.id}`}
                className="bg-blue-950/80 hover:bg-blue-950 duration-300 backdrop-blur-2xl  w-full p-3 text-center text-white font-extrabold rounded-b-md shadow-2xs"
              >
                Acessar
              </Link>
            </article>
          ))}
      </section>
    </main>
  );
}

export default Home;
