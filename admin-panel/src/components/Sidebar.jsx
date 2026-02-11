import { Link, useLocation } from "react-router-dom";
import { FaBox, FaTachometerAlt, FaTimes } from "react-icons/fa";

function Sidebar({ open, setOpen }) {
  const location = useLocation();

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="sidebar-overlay"
          onClick={() => setOpen(false)}
        />
      )}

      <div className={`sidebar ${open ? "open" : ""}`}>
        {/* Header */}
        <div className="sidebar-header">
          <h4>Admin</h4>

          {/* Close button mobile */}
          <button
            className="close-btn"
            onClick={() => setOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        {/* Dashboard */}
        <Link
          to="/dashboard"
          className={
            location.pathname === "/dashboard"
              ? "sidebar-link active"
              : "sidebar-link"
          }
          onClick={() => setOpen(false)}
        >
          <FaTachometerAlt /> Dashboard
        </Link>

        {/* Products */}
        <Link
          to="/products"
          className={
            location.pathname.includes("/products")
              ? "sidebar-link active"
              : "sidebar-link"
          }
          onClick={() => setOpen(false)}
        >
          <FaBox /> Products
        </Link>
      </div>
    </>
  );
}

export default Sidebar;
