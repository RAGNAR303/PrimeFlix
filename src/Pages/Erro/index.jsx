import { Link } from "react-router-dom";

function Erro() {
  return (
    <div className="bg-gray-700 w-screen h-screen flex justify-center items-center flex-col gap-5 ">
      <h2 className="font-extrabold text-5xl">404</h2>
      <p className="font-bold text-4xl">Página não encontrada!</p>
      <Link
        className="bg-blue-950/80 hover:bg-blue-950 duration-300 px-6 py-3 text-center text-white font-extrabold rounded-md shadow-2xs"
        to={"/"}
      >
        Veja todos filmes
      </Link>
    </div>
  );
}

export default Erro;
