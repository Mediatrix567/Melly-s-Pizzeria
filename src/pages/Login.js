import { useState } from "react";
import axios from "axios";
import"../App.css"

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    axios.post("http://localhost/melly_backend/login.php", {
      username, password
    }).then(res => {
      if(res.data.user_id){
        localStorage.setItem("user_id", res.data.user_id);
        alert("Login successful! Welcome " + res.data.username);
      } else {
        alert(res.data.message);
      }
    }).catch(err => alert("Error: " + err));
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;