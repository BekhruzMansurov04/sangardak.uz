import "./Navbar.css";
import { NavLink } from "react-router-dom";
import logo3 from "../assets/sangardak-logo3.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <NavLink to="/">
          <img src={logo3} alt="Sangardak Logo" />
        </NavLink>
      </div>

      <ul className="menu">
        <li>
          <NavLink to="/" end>
            Bosh sahifa
          </NavLink>
        </li>

        <li>
          <NavLink to="/mehmonxonalar">
            Mehmonxonalar va Atraksionlar
          </NavLink>
        </li>

        <li>
          <NavLink to="/ovqatlanish">
            Ovqatlanish
          </NavLink>
        </li>

        <li>
          <NavLink to="/boglanish">
            Bog'lanish
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;