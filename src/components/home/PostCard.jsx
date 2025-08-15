import { useState } from 'react'
import Tag from '../ui/Tag'

export default function PostCard({ post }){
  const [likes, setLikes] = useState(post.likes)
  const [liked, setLiked] = useState(false)

  const toggleLike = () => {
    setLiked(v => !v)
    setLikes(l => liked ? l-1 : l+1)
  }

  return (
    <div className="card h-100">
      <img src={post.image} alt={post.caption} className="card-img-top" />
      <div className="card-body">
        <div className="d-flex align-items-center mb-3">
          <img src={post.avatar} alt={post.name} className="avatar me-2" />
          <div>
            <div className="fw-semibold">{post.name}</div>
            <div className="small muted">Post • {post.tags.join(' · ')}</div>
          </div>
        </div>

        <p className="mb-3">{post.caption}</p>

        <div className="mb-3">
          {post.tags.map(t => <Tag key={t} label={t} />)}
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <button className={`btn btn-sm ${liked ? 'btn-accent' : 'btn-outline-secondary'}`} onClick={toggleLike}>
            {liked ? 'Liked' : 'Like'} ({likes})
          </button>
          <span className="small muted">{post.comments} comments</span>
        </div>
      </div>
    </div>
  )
}
