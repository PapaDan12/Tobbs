import { useState } from "react"

export default function Feed() {
  const [posts, setPosts] = useState([
    { id: 1, user: "Daniel", text: "Hello world, this is my first post!", likes: 2, comments: [] },
    { id: 2, user: "Jane", text: "Frontend training is going great!", likes: 5, comments: [] },
  ])

  const [newPost, setNewPost] = useState("")

  const handleLike = (id) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ))
  }

  const handlePost = () => {
    if (newPost.trim() === "") return
    const post = {
      id: posts.length + 1,
      user: "Daniel",
      text: newPost,
      likes: 0,
      comments: []
    }
    setPosts([post, ...posts])
    setNewPost("")
  }

  const handleComment = (id, commentText) => {
    setPosts(posts.map(post =>
      post.id === id 
        ? { ...post, comments: [...post.comments, { user: "User", text: commentText }] } 
        : post
    ))
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Feed</h1>

      {/* Post Input */}
      <div className="bg-white p-4 shadow rounded-lg mb-6">
        <textarea
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows="3"
          placeholder="What's on your mind?"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <div className="flex justify-end mt-3">
          <button
            onClick={handlePost}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Post
          </button>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {posts.map(post => (
          <Post key={post.id} post={post} onLike={handleLike} onComment={handleComment} />
        ))}
      </div>
    </div>
  )
}

function Post({ post, onLike, onComment }) {
  const [showComments, setShowComments] = useState(false)

  return (
    <div className="p-4 bg-white shadow rounded-lg">
      {/* User Info */}
      <div className="flex items-center gap-3 mb-2">
        <img src={`https://i.pravatar.cc/40?u=${post.user}`} alt={post.user} className="w-10 h-10 rounded-full"/>
        <h2 className="font-semibold">{post.user}</h2>
      </div>

      {/* Post Text */}
      <p className="mb-3">{post.text}</p>

      {/* Actions */}
      <div className="flex gap-6 text-gray-600 mb-3">
        <button onClick={() => onLike(post.id)} className="hover:text-blue-600">👍 Like ({post.likes})</button>
        <button onClick={() => setShowComments(!showComments)} className="hover:text-blue-600">
          💬 Comments ({post.comments.length})
        </button>
        <span className="hover:text-blue-600">↗ Share</span>
      </div>

      {/* Toggleable Comment Section */}
      {showComments && (
        <div className="mt-3">
          <CommentBox postId={post.id} onComment={onComment} />
          <div className="mt-3 space-y-2">
            {post.comments.map((c, i) => (
              <div key={i} className="flex items-center gap-2 bg-gray-100 p-2 rounded-md text-sm">
                <img src={`https://i.pravatar.cc/30?u=${c.user}`} alt="profile" className="w-6 h-6 rounded-full"/>
                <span className="font-medium">{c.user}:</span> {c.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function CommentBox({ postId, onComment }) {
  const [comment, setComment] = useState("")

  const handleSubmit = () => {
    if (comment.trim() === "") return
    onComment(postId, comment)
    setComment("")
  }

  return (
    <div className="flex gap-2 mt-2">
      <input 
        type="text"
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button 
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 text-sm"
      >
        Post
      </button>
    </div>
  )
}
