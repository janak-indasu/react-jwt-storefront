import { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "./Api";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [view, setView] = useState("list"); 
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const [authView, setAuthView] = useState("login"); 

  
  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      console.log("Token expired or invalid:", err);
      localStorage.removeItem("token");
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) fetchUsers();
  }, [isAuthenticated]);

  const handleCreate = async (user) => {
    if (selectedUser) {
      await updateUser(selectedUser._id, user);
      setSelectedUser(null);
    } else {
      await createUser(user);
    }
    await fetchUsers();
    setView("list");
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchUsers();
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setView("form");
  };

  const handleAddNew = () => {
    setSelectedUser(null);
    setView("form");
  };

  const clearSelection = () => {
    setSelectedUser(null);
    setView("list");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return authView === "login" ? (
      <Login
        onLogin={() => setIsAuthenticated(true)}
        switchToRegister={() => setAuthView("register")}
      />
    ) : (
      <Register
        onRegistered={() => setAuthView("login")}
        switchToLogin={() => setAuthView("login")}
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-600">User Management</h1>

        <div className="flex gap-3">
          {view !== "form" && (
            <button
              onClick={handleAddNew}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
            >
              + Add User
            </button>
          )}
          {view !== "list" && (
            <button
              onClick={() => setView("list")}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
            >
              User List
            </button>
          )}
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content Section */}
      {view === "form" ? (
        <UserForm
          onSubmit={handleCreate}
          selectedUser={selectedUser}
          clearSelection={clearSelection}
        />
      ) : (
        <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  );
}

export default App;
