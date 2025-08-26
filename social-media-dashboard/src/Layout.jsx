import { Link, Outlet } from "react-router-dom"

export default function Layout() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-5 flex flex-col">
        <h2 className="text-2xl font-bold mb-6 text-blue-600">MySocial</h2>
        <nav className="flex flex-col gap-4">
          <Link to="/" className="text-gray-700 hover:text-blue-600">Feed</Link>
          <Link to="/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
          <Link to="/messages" className="text-gray-700 hover:text-blue-600">Messages</Link>
          <Link to="/notifications" className="text-gray-700 hover:text-blue-600">Notifications</Link>
        </nav>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <div className="bg-white shadow-md p-4 flex justify-between items-center">
          <input 
            type="text" 
            placeholder="Search..." 
            className="px-3 py-2 w-1/2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="flex items-center gap-4">
            <span className="font-semibold">Daniel</span>
            <img 
              src="https://i.pravatar.cc/40" 
              alt="Profile" 
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </div>

        {/* Outlet Pages */}
        <div className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
