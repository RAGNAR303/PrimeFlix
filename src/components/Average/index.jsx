function Average({ voto }) {
  return (
    <div
      className="absolute bottom-[5%] right-[5%]  rounded-full bg-blue-700  py-1 px-1
                 text-xl font-bold text-gray-200 border border-gray-200"
    >
      {voto.toFixed(1)}
    </div>
  );
}

export default Average;
