export default function Notifications({ notifications, markAllAsRead }) {
  return (
    <div className="max-w-2xl bg-amber-100 p-4 mx-auto mt-20">
      <h2 className="text-2xl font-bold mb-4">Notifications</h2>

      <button
        onClick={markAllAsRead}
        className="mb-4 px-3 py-1 bg-blue-600 text-white rounded"
      >
        Mark all as read
      </button>

      <ul className="space-y-3">
        {notifications.map((note) => (
          <li
            key={note.id}
            className={`p-3 bg-white shadow rounded-lg ${
              !note.read ? "border-l-4 border-blue-500" : ""
            }`}
          >
            {note.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
