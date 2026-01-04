function UserCard({ user }) {
  return (
    <div className="user-card">
      <img
        className="user-avatar"
        src={`https://i.pravatar.cc/150?img=${user.id}`}
        alt={user.name}
      />

      <div className="user-info">
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <p>{user.website}</p>
      </div>
    </div>
  );
}

export default UserCard;
