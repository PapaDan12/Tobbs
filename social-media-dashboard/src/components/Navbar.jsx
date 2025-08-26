import { Bell, MessageSquare, Search, Menu } from "lucide-react"
import { Link } from "react-router-dom"

export default function Navbar({ onMenuClick, unreadCount }) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-amber-300 shadow z-30 h-16 flex items-center px-4">
      {/* Sidebar toggle (mobile) */}
      <button
        className="md:hidden mr-3 p-2 rounded hover:bg-gray-100"
        onClick={onMenuClick}
      >
        <Menu size={24} />
      </button>

      {/* Logo */}
      <Link to="/" className="text-xl font-bold text-blue-600">
        MySocial
      </Link>

      {/* Search bar */}
      <div className="hidden md:flex flex-1 mx-6">
        <div className="flex items-center bg-gray-100 rounded px-3 w-full max-w-md">
          <Search size={18} className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none flex-1 py-2 text-sm"
          />
        </div>
      </div>

      {/* Right side icons */}
      <div className="flex items-center  gap-6 ml-auto">
        <Link to="/messages">
          <MessageSquare className="bg-blue-700 rounded-lg" color="white" size={24} />
        </Link>

        <Link to="/notifications" className="relative">
          <Bell className="bg-blue-700 rounded-lg" color="white" size={24} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs rounded-full px-1.5">
              {unreadCount}
            </span>
          )}
        </Link>

        <Link to="/profile" className="w-8 h-8 rounded-full bg-gray-300" >
        <img src="/src/assets/Image.jpg" alt="Profile" className="w-full h-full rounded-full object-cover" />
        </Link>
      </div>
    </nav>
  )
}
