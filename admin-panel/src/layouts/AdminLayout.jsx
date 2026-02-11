import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AdminLayout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="admin-wrapper">
      <Sidebar open={open} setOpen={setOpen} />

      <div className="content-area">
        <Navbar setOpen={setOpen} />
        <div className="p-4">{children}</div>
      </div>
    </div>
  );      
}

export default AdminLayout;
