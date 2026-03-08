export default function UsersList({ users, onEdit, onDelete }) {
  if (users.length === 0) return <p>No users yet.</p>;

  return (
    <div className="border rounded p-4">
      <h2 className="text-xl font-bold mb-4">Users</h2>

      {users.map((user) => (
        <div
          key={user.id}
          className="border rounded p-3 mb-3 flex justify-between"
        >
          <div>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Surname:</strong> {user.surname}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>Password:</strong> {user.password}</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(user)}
              className="border px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => onDelete(user.id)}
              className="border px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}