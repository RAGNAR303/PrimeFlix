import { Link } from "react-router-dom";

function Header() {
  return (
    <header
      className=" bg-blue-950 py-2 px-[10%] flex justify-between items-center w-full fixed
     z-50"
    >
      <Link to={"/"} className="text-white font-extrabold text-2xl">
        <i class="bi bi-play-btn-fill"></i> Prime Flix
      </Link>
      <Link
        to={"/favoritos"}
        className="bg-white/80 py-2 px-4 rounded-md font-bold hover:bg-white transition-all duration-300"
      >
        Meus Filmes
      </Link>
    </header>
  );
}

export default Header;
