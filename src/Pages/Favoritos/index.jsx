import { useEffect, useState } from "react";
import { montImages } from "../../utils/montImages";
import Button from "../../components/Button";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Favoritos() {
  const [favoritos, setFavoritos] = useState();

  useEffect(() => {
    function loadFavoritos() {
      const filmesList = localStorage.getItem("@primeflix");

      if (filmesList) {
        setFavoritos(JSON.parse(filmesList));
      }
    }

    loadFavoritos();
  }, []);

  function deleteFilme(id) {
    const filterfilme = favoritos.filter((item) => {
      return item.id !== id;
    });

    setFavoritos(filterfilme);
    localStorage.setItem("@primeflix", JSON.stringify(filterfilme));
    toast.warn("Filme removido da lista");
  }

  console.log(favoritos);

  return (
    <div className="flex items-center justify-center w-full flex-col p-5 ">
      <main className="mt-[15%] md:mt-[5%] m-auto bg-black/50 backdrop-blur-md w-full rounded-md md:w-[80%] ">
        <h1 className="text-3xl text-center font-extrabold text-white p-4 ">
          Meu Favoritos
        </h1>
        {/* {favoritos.length === 0 && <span>Lista está vazia</span>} */}
        {favoritos && (
          <ul className="flex justify-center items-center flex-col gap-2.5 p-3   ">
            {favoritos.map((filme) => (
              <li
                key={filme.id}
                className="flex  items-center md:justify-between flex-col md:flex-row gap-2.5 text-white p-2.5 border 
                 border-gray-700 bg-black/20 backdrop-blur-md w-full rounded-md"
              >
                <div className="flex flex-3 items-center gap-2">
                  <img
                    className="w-[10%] md:w-15 rounded-md"
                    src={montImages(filme.poster_path)}
                    alt=""
                  />
                  <h4 className="font-bold">{filme.title}</h4>
                </div>
                <div className="flex flex-1 items-center justify-between gap-2">
                  <Link
                    className="bg-blue-950/80 hover:bg-blue-950 duration-300   w-full p-3 text-center text-white font-extrabold rounded-b-md shadow-2xs"
                    to={`/filme/${filme.id}`}
                  >
                    Detalhes
                  </Link>
                  <Button click={() => deleteFilme(filme.id)}>Excluir</Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default Favoritos;
