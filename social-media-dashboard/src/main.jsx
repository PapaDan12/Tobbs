import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import App from "./App"
import Feed from "./pages/Feed"
import Profile from "./pages/Profile"
import Messages from "./pages/Messages"
import Notifications from "./pages/Notifications"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Main Layout with Navbar + Sidebar inside App */}
          <Route path="/" element={<App />}>
          <Route index element={<Feed />} />
          <Route path="profile" element={<Profile />} />
          <Route path="messages" element={<Messages />} />
          <Route path="notifications" element={<Notifications />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
