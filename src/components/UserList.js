export default function UserList({ users, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {users.map((user) => (
        <div
          key={user._id}
          onClick={() => onEdit(user)}
          className="cursor-pointer bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-200 border border-gray-200 p-4 relative"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(user._id);
            }}
            className="absolute top-2 right-2 text-sm bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
          >
            ✕
          </button>

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-sm text-gray-700">{user.age} years old</p>
          </div>
        </div>
      ))}
    </div>
  );
}
