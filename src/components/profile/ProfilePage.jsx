import { useParams } from 'react-router-dom'
import creators from '../../data/creators.json'
import posts from '../../data/posts.json'
import profileData from '../../data/profile.json'
import ProfileHeader from './ProfileHeader'
import Tabs from './Tabs'
import Gallery from './Gallery'
import PostCard from '../home/PostCard'
import EmptyState from '../ui/EmptyState'

export default function ProfilePage(){
  const { id } = useParams()
  const creator = creators.find(c => String(c.id) === String(id)) || creators[0]
  const prof = profileData

  const postsForProfile = posts.filter(p => prof.posts.includes(p.id))

  return (
    <section className="section">
      <div className="container">
        <ProfileHeader creator={creator} bio={prof.bio} links={prof.links} />

        <div className="mt-4">
          <Tabs tabs={['Posts','Projects','Saved']}>
            {/* Posts */}
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {postsForProfile.length ? postsForProfile.map(p => (
                <div className="col" key={p.id}><PostCard post={p} /></div>
              )) : <EmptyState title="No posts yet" subtitle="Share your first project!" />}
            </div>

            {/* Projects */}
            <div>
              {prof.projects.length ? (
                <Gallery items={prof.projects} />
              ) : (
                <EmptyState title="No projects yet" subtitle="Upload a project to showcase your work." />
              )}
            </div>

            <div>
              {prof.saved.length ? (
                <div className="card p-3">
                  <div className="fw-semibold mb-2">Saved Items</div>
                  <div className="muted small">Saved Job IDs: {prof.saved.join(', ')}</div>
                </div>
              ) : (
                <EmptyState title="Nothing saved" subtitle="Save posts or jobs to revisit later." />
              )}
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
