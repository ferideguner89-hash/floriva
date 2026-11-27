import "./App.css";
import Navbar from "./components/Floriva/Navbar";
import Footer from "./components/Floriva/Footer";

import { useMatch } from "react-router-dom";
import AllRoutes from "./Routes/AllRoutes";


function App() {
  const yonetim = useMatch("/admin");
  const urunDuzenleme = useMatch("/adminEditProduct/:id");
  const ziyaretci = !yonetim && !urunDuzenleme;

  return (
    <div className="App text-center text-lg-start">
      <Navbar gizli={!ziyaretci} />
      <AllRoutes />
      {ziyaretci && <Footer />}
    </div>
  );
}

export default App;
