const UserCard = ({ user }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px', borderRadius: '8px' }}>
      <h3>{user.name}</h3> {/* Muestra datos del usuario [cite: 31, 33] */}
      <p>{user.email}</p>
    </div>
  );
};

export default UserCard;