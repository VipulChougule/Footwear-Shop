import React, { useState } from "react";

function Login() {
  const validUser = "admin";
  const validPass = "12345";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === validUser && password === validPass) {
      alert("Login Successful ✅");
      window.location.href = "/admin/dashbord"; // redirect
    } else {
      setError("Invalid Username or Password!");
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              id="username"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
        {error && <p className="text-danger mt-3 text-center">{error}</p>}
      </div>
    </div>
  );
}

export default Login;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const validUser = "admin";
//   const validPass = "12345";

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (username === validUser && password === validPass) {
//       localStorage.setItem("isAdmin", "true"); // 👈 store login status
//       navigate("/dashboard");
//     } else {
//       setError("Invalid Username or Password!");
//     }
//   };

//   return (
//     <div className="container mt-5 d-flex justify-content-center">
//       <div className="card p-4 shadow" style={{ width: "350px" }}>
//         <h3 className="text-center mb-4">Login</h3>
//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Username</label>
//             <input
//               type="text"
//               className="form-control"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" className="btn btn-primary w-100">Login</button>
//         </form>
//         {error && <p className="text-danger text-center mt-3">{error}</p>}
//       </div>
//     </div>
//   );
// }

// export default Login;
