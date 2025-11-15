import { Bounce, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import RouteApp from "./Routes";

function App() {
  return (
    <div>
      <ToastContainer autoClose={3000} theme="dark" transition={Bounce} />
      <RouteApp />
    </div>
  );
}

export default App;
