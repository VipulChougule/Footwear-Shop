import React from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear login data
    localStorage.removeItem("isAdmin"); // or localStorage.clear()
    sessionStorage.clear();

    // Redirect to login page
    navigate("/admin ");
  };

  return (
    <div>
    
    <div className="d-flex justify-content-center align-items-center bg-white">
      <div className="card shadow p-4 text-center" style={{ width: "350px", margin:"10%" }}>
        <h3 className="mb-3">Logout</h3>
        <p className="text-muted">Are you sure you want to logout?</p>

        <div className="d-flex justify-content-between mt-2">
          <button
            className="btn btn-secondary w-45"
            onClick={() => navigate("/admin/dashbord")}
          >
            Cancel
          </button>
          <button className="btn btn-danger w-45" 
          onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Logout;
