import { useState } from "react"

export default function CreatePost({ onAddPost }) {
  const [content, setContent] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!content.trim()) return

    const newPost = {
      id: Date.now(),
      user: "Daniel", // replace with actual logged-in user
      content,
      likes: 0,
      comments: [],
    }

    // ✅ call parent function
    if (onAddPost) {
      onAddPost(newPost)
    }

    setContent("")
  }

  return (
    <div className="bg-white shadow rounded-lg p-4 mb-6">
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full border rounded-lg p-2 resize-none focus:outline-none"
          rows="3"
        />
        <div className="flex justify-end mt-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-1 rounded-lg"
          >
            Post
          </button>
        </div>
      </form>
    </div>
  )
}
