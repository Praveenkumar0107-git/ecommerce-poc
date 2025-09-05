import { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await axios.get(
      `http://localhost:3001/users?email=${email}&password=${password}`
    );
    if (res.data.length > 0) {
      alert("Login successfull");
    } else {
      alert("Invlaid Credentials");
    }
  };
  return (
    <div className="container">
      <div className="row w-50 mx-auto">
        <h2> Login </h2>
        <div className="card shadow">
          <div className="col-7 mx-auto my-3">
            <input
              type="email"
              placeholder="Username/Email"
              className="form-control"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="col-7 mx-auto my-3">
            <input
              type="password"
              placeholder="Password"
              className="form-control"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="col-md-3 mx-auto">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
