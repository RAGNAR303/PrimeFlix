import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import {
  dateFormat,
  montImages,
  salvarfilme,
  searchYoutube,
} from "../../utils/montImages";
import Button from "../../components/Button";
import Average from "../../components/Average";
import Genres from "../../components/Genres";
import { BsYoutube } from "react-icons/bs";

function Filme() {
  const [detail, setDetail] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadDetail() {
      await api
        .get(`/movie/${id}`)
        .then((response) => {
          console.log(response.data);
          setDetail(response.data);
          setLoading(false);
        })
        .catch(() => {
          console.log("Filme não encontrado");
          navigate("/", { replace: true });
        });
    }

    loadDetail();
  }, [id, navigate]);

  // function salvarfilme() {
  //   const minhaLista = localStorage.getItem("@primeflix");

  //   let filmesSalvos = JSON.parse(minhaLista) || [];

  //   const hasfilme = filmesSalvos.some((filme) => filme.id === detail.id);
  //   console.log(hasfilme);

  //   if (hasfilme) {
  //     alert("Filme ja esta na lista");
  //     return;
  //   }
  //   filmesSalvos.push(detail);
  //   localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
  //   alert("filme salvo com sucesso");
  // }

  if (loading) {
    return (
      <div className="flex items-center flex-col justify-center h-screen w-screen bg-gray-700">
        <div className="rounded-full w-10 h-10 border-4 border-white/60 border-r-blue-700 animate-spin"></div>
        <h2 className=" text-4xl text-white">Carregando Detalhes...</h2>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full md:h-screen  bg-center bg-cover flex items-center justify-center p-2.5 "
      style={{ backgroundImage: `url(${montImages(detail.backdrop_path)})` }}
    >
      {detail && (
        <main
          className="bg-black/60 flex justify-center items-center flex-col mt-[30%] md:m-auto  md:flex-row p-6 max-w-5xl text-white
         gap-5 rounded-md backdrop-blur-xs "
        >
          <div className="relative w-full  max-w-[200px] ">
            <img
              className=" w-full rounded-md"
              src={montImages(detail.poster_path)}
              alt={detail.title}
            />
            <Average voto={detail.vote_average} />
          </div>

          <section
            className="flex flex-col bg-black/20 backdrop-blur-md p-2
             gap-4 text-center md:text-start rounded-md border border-gray-500"
          >
            <h2 className="text-4xl font-extrabold">{detail.title}</h2>
            <div className="flex gap-2 justify-center items-center md:justify-start  flex-col md:flex-row">
              <div className="flex">
                <p className="font-black">Lançamento:</p>
                <p>{dateFormat(detail.release_date)}</p>
              </div>
              <Genres genres={detail.genres} />
            </div>
            <p className="font-black">Sinopse:</p>
            <p>{detail.overview}</p>
            <div className="flex gap-3 md:w-[50%]">
              <Button click={() => salvarfilme(detail)}>Adicinar</Button>
              <Button>
                <a
                  target="blank"
                  rel="external"
                  href={searchYoutube(detail.title)}
                  icon={<BsYoutube />}
                >
                  Trailer
                </a>
              </Button>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

export default Filme;
