import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UsersList from "./components/UserList";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./services/api";

export default function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    async function loadUsers() {
      const data = await getUsers();
      setUsers(data);
    }

    loadUsers();
  }, []);

  async function handleSubmitUser(formData) {
    if (editingUser) {
      const updatedUser = await updateUser(editingUser.id, formData);

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === editingUser.id ? updatedUser : user
        )
      );

      setEditingUser(null);
    } else {
      const createdUser = await createUser(formData);
      setUsers((prevUsers) => [...prevUsers, createdUser]);
    }
  }

  function handleEdit(user) {
    setEditingUser(user);
  }

  async function handleDelete(id) {
    await deleteUser(id);
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  }

  function handleCancelEdit() {
    setEditingUser(null);
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">CRUD Form with React Hook Form</h1>

      <UserForm
        onSubmitUser={handleSubmitUser}
        editingUser={editingUser}
        onCancelEdit={handleCancelEdit}
      />

      <UsersList
        users={users}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}