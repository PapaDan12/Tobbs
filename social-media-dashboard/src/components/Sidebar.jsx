import { Link, useLocation } from "react-router-dom"

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const links = [
    { name: "Home", path: "/" },
    { name: "Profile", path: "/profile" },
    { name: "Messages", path: "/messages" },
    { name: "Notifications", path: "/notifications" }
  ]

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black bg-opacity-40 transition-opacity duration-300 z-40 
        ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      ></div>

      <div
        className={`fixed top-14 left-0 h-full bg-white shadow-lg transition-transform duration-300 z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full"} w-64`}
      >
        <nav className="flex flex-col p-4 space-y-4">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={onClose}
              className={`text-lg font-semibold hover:text-blue-600 ${
                location.pathname === link.path ? "text-blue-700" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}
