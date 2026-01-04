import { useEffect, useState } from "react";
import { getUsers } from "./api";
import UserList from "./components/UserList";
import SearchBar from "./components/SearchBar";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">User Dashboard</h1>

      <SearchBar value={search} onChange={setSearch} />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;
