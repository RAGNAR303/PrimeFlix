function Button({ children, click, icon }) {
  return (
    <button
      onClick={click}
      className="bg-blue-950/80 hover:bg-blue-950 duration-300   w-full p-3 text-center text-white font-extrabold rounded-b-md shadow-2xs"
    >
      {icon} {children}
    </button>
  );
}

export default Button;
