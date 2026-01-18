import { NavLink } from "react-router-dom";
import { logo } from "../assets/images";

const Navbar = () => {
  return (
    <header className="header">
      <NavLink to="/">
        <img
          src={logo}
          alt="logo"
          className="w-10 mt-2 h-10 rounded-full object-contain"
        />
      </NavLink>
      <nav className="flex text-lg gap-7 font-medium">
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-black"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-black"
          }
        >
          Projects
        </NavLink>
        <NavLink
          to="https://drive.google.com/file/d/1B5D4rXCp8ertvMwYEuG22J9qUOQXMQnB/view?usp=sharing"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-black"
          }
        >
           CV
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
