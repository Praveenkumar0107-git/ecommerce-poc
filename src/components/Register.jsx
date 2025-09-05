import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const user = { email, password };
    await axios.post("http://localhost:3001/users", user);
    alert("User registered successfully!");
  };

  return (
    <div className="container">
      <div className="row w-50 mx-auto">
        <h3> Register</h3>
        <div className="card p-2 shadow">
          <div className="col-md-7 mx-auto my-3">
            <input
              type="email"
              className="form-control"
              placeholder="User Name"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="col-md-7 mx-auto my-3">
            <input
              type="password"
              placeholder="Password"
              className="form-control"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="col-md-3 mx-auto">
            <button className="btn btn-success" onClick={handleRegister}>
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
