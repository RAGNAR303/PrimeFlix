function Genres({ ...g }) {
  console.log(g);
  return (
    <ul className="flex gap-1">
      <span className="font-bold">Generos: </span>
      {g.genres.map((item) => (
        <li className="p-0.5 px-1.5 bg-blue-700 rounded-md" key={item.id}>
          {item.name}
        </li>
      ))}
    </ul>
  );
}

export default Genres;
