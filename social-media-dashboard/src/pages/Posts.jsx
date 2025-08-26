import { useState } from "react"
import CreatePost from "../components/CreatePost"
import PostCard from "../components/PostCard"

export default function Posts() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: "Daniel",
      content: "This is my first post!",
      likes: 2,
      comments: [
        { id: 101, user: "Alice", text: "Nice post!" },
        { id: 102, user: "Bob", text: "Welcome 🎉" }
      ]
    }
  ])

  // Add new post
  const handleAddPost = (text) => {
    if (!text.trim()) return
    const newPost = {
      id: Date.now(),
      user: "You",
      content: text,
      likes: 0,
      comments: []
    }
    setPosts([newPost, ...posts])
  }

  // Update a post (likes or comments)
  const handleUpdatePost = (updatedPost) => {
    setPosts(posts.map((p) => (p.id === updatedPost.id ? updatedPost : p)))
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <CreatePost onCreate={handleAddPost} />

      {posts.map((post) => (
        <PostCard key={post.id} post={post} onUpdate={handleUpdatePost} />
      ))}
    </div>
  )
}
