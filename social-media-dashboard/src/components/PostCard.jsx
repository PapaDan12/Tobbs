import { useState, useRef, useEffect } from "react"

export default function PostCard({ post, onUpdate }) {
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [liked, setLiked] = useState(false)
  const commentsEndRef = useRef(null)

  const handleLike = () => {
    const updatedLikes = liked ? post.likes - 1 : post.likes + 1
    const updatedPost = { ...post, likes: updatedLikes }
    setLiked(!liked)
    onUpdate(updatedPost)
  }

  const handleComment = () => {
    if (!newComment.trim()) return
    const newEntry = { id: Date.now(), user: "You", text: newComment }
    const updatedPost = { ...post, comments: [...(post.comments || []), newEntry] }
    onUpdate(updatedPost)
    setNewComment("")
    setShowComments(true)
  }

  useEffect(() => {
    if (commentsEndRef.current) {
      commentsEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [post.comments])

  return (
    <div className="bg-amber-300 shadow rounded-lg p-4 mb-6">
      <h3 className="font-semibold mb-2">{post.user}</h3>
      <p className="mb-4">{post.content}</p>

      {/* Action buttons */}
      <div className="flex gap-6 mb-3">
        <button onClick={handleLike} className={`font-medium ${liked ? "text-blue-700" : "text-blue-600"}`}>
          👍 {liked ? "Liked" : "Like"} {post.likes > 0 && <span>({post.likes})</span>}
        </button>
        <button onClick={() => setShowComments(!showComments)} className="text-gray-600 font-medium">
          💬 Comment
        </button>
        <button className="text-green-600 font-medium">↗ Share</button>
      </div>

      {/* Comments */}
      {showComments && (
        <div className="mt-3 border-t pt-3 max-h-60 overflow-y-auto">
          {(post.comments || []).length === 0 ? (
            <p className="text-gray-500 text-sm">No comments yet</p>
          ) : (
            (post.comments || []).map((c) => (
              <p key={c.id} className="mb-2">
                <span className="font-semibold">{c.user}: </span>
                {c.text}
              </p>
            ))
          )}
          <div ref={commentsEndRef} />

          <div className="flex mt-3">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 border rounded-l px-2 py-1"
            />
            <button onClick={handleComment} className="bg-blue-600 text-white px-3 rounded-r">
              Post
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
