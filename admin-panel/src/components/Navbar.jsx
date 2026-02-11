import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaBars } from "react-icons/fa";

function Navbar({ setOpen }) {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="navbar-admin">

      {/* Hamburger */}
      <button
        className="hamburger-btn"
        onClick={() => setOpen(true)}
      >
        <FaBars />
      </button>

      <button
        className="btn btn-danger btn-sm ms-auto"
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>
  );
}

export default Navbar;
