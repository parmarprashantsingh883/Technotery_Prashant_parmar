import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaBars, FaSignOutAlt } from "react-icons/fa";

function Navbar({ setOpen }) {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="navbar-admin">

      {/* LEFT SIDE */}
      <div className="nav-left">
        <button
          className="hamburger-btn"
          onClick={() => setOpen(true)}
        >
          <FaBars />
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

    </div>
  );
}

export default Navbar;
