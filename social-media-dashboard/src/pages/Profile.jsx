import { useState } from "react"
import PostCard from "../components/PostCard"

export default function Profile() {
  const [user] = useState({
    name: "Daniel Oluwadare",
    bio: "Frontend Developer. Building CircleUp.",
    location: "Lagos, Nigeria",
    joined: "August 2025",
  })

  const [posts, setPosts] = useState([
    {
      id: 1,
      user: "Daniel",
      content: "Excited to start working on CircleUp!",
      likes: 2,
      comments: [{ id: 101, user: "John", text: "Nice work!" }],
    },
    {
      id: 2,
      user: "Daniel",
      content: "Second post on my profile!",
      likes: 1,
      comments: [],
    },
  ])

  const updatePost = (updatedPost) => {
    setPosts(posts.map((p) => (p.id === updatedPost.id ? updatedPost : p)))
  }

  return (
    <div className="pt-16 px-4 bg-amber-100 min-h-screen">
      <div className="max-w-3xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-700 mt-1">{user.bio}</p>
          <p className="text-gray-500 text-sm mt-2">📍 {user.location}</p>
          <p className="text-gray-500 text-sm">Joined {user.joined}</p>
        </div>

        {/* User Posts */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Posts</h3>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onUpdate={updatePost} />
          ))}
        </div>
      </div>
    </div>
  )
}
