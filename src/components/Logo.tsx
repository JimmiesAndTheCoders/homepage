import { Link } from "react-router-dom";
import logoImg from "../assets/logo.svg";

const Logo = () => {
  return (
    <div>
        <Link to="/"><img src={logoImg} alt="Logo" className="drop-shadow-md h-7 w-100 transition-transform duration-300 hover:-translate-y-1 hover:scale-105" /></Link>
    </div>
  )
}

export default Logo