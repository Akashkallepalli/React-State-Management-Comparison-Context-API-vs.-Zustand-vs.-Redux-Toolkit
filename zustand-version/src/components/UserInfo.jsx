function UserInfo({ user }) {
  return (
    <div>
      <strong>{user.name}</strong>
      <div>{user.isLoggedIn ? "Logged In" : "Guest"}</div>
    </div>
  );
}

export default UserInfo;