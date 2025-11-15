import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Filme from "./Pages/Filmes";
import Header from "./components/Header";
import Erro from "./Pages/Erro";
import Favoritos from "./Pages/Favoritos";

function RouteApp() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filme/:id" element={<Filme />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="*" element={<Erro />} />
      </Routes>
    </BrowserRouter>
  );
}

export default RouteApp;
