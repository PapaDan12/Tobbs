import { useState } from "react"
import CreatePost from "../components/CreatePost"
import PostCard from "../components/PostCard"

export default function Home() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: "Daniel",
      content: "Welcome to CircleUp!",
      likes: 5,
      comments: [{ id: 1, user: "Jane", text: "Great start!" }],
    },
  ])

  const addPost = (post) => {
    setPosts([post, ...posts]) // new post on top
  }

  const updatePost = (updatedPost) => {
    setPosts(posts.map((p) => (p.id === updatedPost.id ? updatedPost : p)))
  }

  return (
    <div className="pt-16 px-4 bg-amber-100 min-h-screen">
      <div className="max-w-3xl mx-auto">
        {/* ✅ Pass addPost correctly */}
        <CreatePost onAddPost={addPost} />

        {posts.map((post) => (
          <PostCard key={post.id} post={post} onUpdate={updatePost} />
        ))}
      </div>
    </div>
  )
}
