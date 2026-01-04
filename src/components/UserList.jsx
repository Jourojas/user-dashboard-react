import UserCard from "./UserCard";

function UserList({ users }) {
  if (users.length === 0) {
    return <p>No hay resultados</p>;
  }

  return (
    <div className="list">
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserList;
