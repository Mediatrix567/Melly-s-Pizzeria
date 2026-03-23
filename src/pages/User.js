import axios from "axios";
import { useEffect, useState } from "react";

function Users() {

  const [users,setUsers] = useState([]);

  useEffect(()=>{
    axios.get("http://localhost/melly_backend/get_users.php")
    .then(res=>{
      setUsers(res.data);
    });
  },[]);

  return (
    <div>
      <h2>User List</h2>

      {users.map(user=>(
        <div key={user.id}>
          {user.username} - {user.email}
        </div>
      ))}

    </div>
  );
}

export default Users;