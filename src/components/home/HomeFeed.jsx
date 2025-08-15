import posts from '../../data/posts.json'
import PostCard from './PostCard'

export default function HomeFeed(){
  return (
    <section className="section">
      <div className="container">
        <header className="mb-4">
          <h2 className="section-title">Home Feed</h2>
          <p className="muted mb-0">Latest from the creative community</p>
        </header>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {posts.map(p => (
            <div className="col" key={p.id}>
              <PostCard post={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
