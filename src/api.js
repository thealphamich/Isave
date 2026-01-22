// frontend/src/api.js
export const fetchUsers = async () => {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/users`);
  const data = await res.json();
  return data;
};

// frontend/src/App.jsx
import { useEffect, useState } from "react";
import { fetchUsers } from "./api";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers().then(setUsers);
  }, []);

  return (
    <div>
      <h1>Users</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.raw_user_meta_data?.full_name || user.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
