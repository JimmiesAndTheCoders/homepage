import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import MainRoutes from "./components/MainRoutes";

const App = () => {
  return (
    <Router>
      <Navbar />
      <MainRoutes />
    </Router>
  );
}

export default App