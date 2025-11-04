import { useState, useEffect } from "react";

export default function UserForm({ onSubmit, selectedUser, clearSelection }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    if (selectedUser) {
      setName(selectedUser.name);
      setEmail(selectedUser.email);
      setAge(selectedUser.age);
    }
  }, [selectedUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, age });
    setName("");
    setEmail("");
    setAge("");
  };

  const handleCancel = () => {
    clearSelection();
    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 bg-white shadow-lg rounded-lg mb-6 border border-gray-200"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600">
        {selectedUser ? "Edit User" : "Add User"}
      </h2>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Name"
          className="border border-gray-300 p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="border border-gray-300 p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Age"
          className="border border-gray-300 p-2 w-full rounded focus:ring-2 focus:ring-blue-400 outline-none"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
      </div>

      <div className="flex gap-3 mt-4">
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
        >
          {selectedUser ? "Update" : "Add"}
        </button>
        {selectedUser && (
          <button
            type="button"
            onClick={handleCancel}
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
