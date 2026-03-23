import { useState } from "react";
import axios from "axios";
import "../App.css"

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = () => {
    axios.post("http://localhost/melly_backend/signup.php", {
      username, email, password
    }).then(res => alert(res.data))
      .catch(err => alert("Error: " + err));
  };

  return (
    <div className="container">
      <h2>Sign Up</h2>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={signup}>Sign Up</button>
    </div>
  );
}

export default Signup;