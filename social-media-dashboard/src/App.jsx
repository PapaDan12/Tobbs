import { useState } from "react"
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import Home from "./pages/Home"
import Profile from "./pages/Profile"
import Messages from "./pages/Messages"
import Notifications from "./pages/Notifications"
import Posts from "./pages/Posts"

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [notifications, setNotifications] = useState([
  { id: 1, text: "John liked your post", read: false },
  { id: 2, text: "Mary commented on your photo", read: false }
])



// function to mark all as read
const markAllAsRead = () => {
  setNotifications(
    notifications.map((note) => ({ ...note, read: true }))
  )
}

// count how many are unread
const unreadCount = notifications.filter(n => !n.read).length


  return (
    <div className="flex">
      <Navbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} unreadCount={unreadCount} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <main className="flex-1 mt-14 p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/messages" element={<Messages />} />
          <Route
    path="/notifications"
    element={
      <Notifications
        notifications={notifications}
        markAllAsRead={markAllAsRead}
      />
    }
  />
  {/* other routes */}
        <Route path="/posts" element={<Posts />} />
        </Routes>
      </main>
    </div>
  )
}
