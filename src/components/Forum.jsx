import { useState, useEffect } from 'react'
import { initialPosts, CATEGORIES } from '../data/initialPosts'
import PostCard from './PostCard'

const STORAGE_KEY = 'ninisplace-posts'
const ALL_CAT_IDS = CATEGORIES.filter(c => c.id !== 'todos').map(c => c.id)

function loadPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialPosts
  } catch { return initialPosts }
}

function savePosts(posts) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)) } catch { /* */ }
}

export default function Forum() {
  const [posts, setPosts] = useState(loadPosts)
  const [selected, setSelected] = useState(new Set(ALL_CAT_IDS))
  const [showForm, setShowForm] = useState(false)
  const [newText, setNewText] = useState('')
  const [newCategory, setNewCategory] = useState('')
  const [toast, setToast] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => { savePosts(posts) }, [posts])

  const allChecked = selected.size === ALL_CAT_IDS.length

  function toggleAll() {
    setSelected(allChecked ? new Set() : new Set(ALL_CAT_IDS))
  }

  function toggleCat(id) {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const filtered = posts.filter(p => selected.has(p.category))

  function handleReact(postId, reaction) {
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, reactions: { ...p.reactions, [reaction]: p.reactions[reaction] + 1 } }
        : p
    ))
  }

  function handleComment(postId, text) {
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, comments: [...p.comments, { id: Date.now(), text, timestamp: new Date().toISOString() }] }
        : p
    ))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!newText.trim() || !newCategory) return
    setPosts(prev => [{
      id: Date.now(),
      category: newCategory,
      text: newText.trim(),
      timestamp: new Date().toISOString(),
      reactions: { igual: 0, fuerza: 0, abrazo: 0 },
      comments: [],
    }, ...prev])
    setNewText('')
    setNewCategory('')
    setShowForm(false)
    setToast(true)
    setTimeout(() => setToast(false), 3000)
  }

  return (
    <div className="forum-layout">

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar-head">// boards</div>

        <button
          className="sidebar-new-btn"
          onClick={() => { setShowForm(true); setSidebarOpen(false) }}
        >
          + nuevo_post
        </button>

        <div className="sidebar-cats-label">// filter</div>

        <button
          className={`cat-item cat-item--all ${allChecked ? 'cat-item--active' : ''}`}
          onClick={toggleAll}
        >
          todos
        </button>

        {CATEGORIES.filter(c => c.id !== 'todos').map(cat => (
          <button
            key={cat.id}
            className={`cat-item ${selected.has(cat.id) ? 'cat-item--active' : ''}`}
            onClick={() => toggleCat(cat.id)}
            title={cat.label}
          >
            {cat.label}
          </button>
        ))}
      </aside>

      {sidebarOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 170, background: 'rgba(0,0,0,0.6)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="forum-content">
        <div className="forum-topbar">
          <div className="forum-topbar-left">
            <button className="sidebar-toggle" onClick={() => setSidebarOpen(s => !s)}>
              [filtros]
            </button>
            <span className="forum-count">
              <strong>{filtered.length}</strong> post{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>
          <button className="topbar-new-btn" onClick={() => setShowForm(true)}>
            nuevo post
          </button>
        </div>

        <div className="posts-grid">
          {filtered.length === 0 ? (
            <div className="empty-board">
              <p className="empty-board-title">no hay nada acá todavía</p>
              <p className="empty-board-sub">
                {posts.length === 0
                  ? '// ninisplace arranca vacío. podés ser el primero.'
                  : '// no hay posts con esos filtros.'}
              </p>
              <button className="empty-board-btn" onClick={() => setShowForm(true)}>
                publicar algo
              </button>
            </div>
          ) : (
            filtered.map((post, i) => (
              <PostCard
                key={post.id}
                post={post}
                postNumber={i + 1}
                onReact={handleReact}
                onComment={handleComment}
              />
            ))
          )}
        </div>
      </div>

      {/* Modal nuevo post */}
      {showForm && (
        <div className="new-post-overlay" onClick={() => setShowForm(false)}>
          <div className="new-post-modal" onClick={e => e.stopPropagation()}>
            <div className="new-post-modal-head">
              <span className="new-post-modal-title">nuevo post</span>
              <button className="modal-close-btn" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <p className="new-post-hint">nadie sabe quién sos.</p>
            <form onSubmit={handleSubmit}>
              <textarea
                className="new-post-textarea"
                value={newText}
                onChange={e => setNewText(e.target.value)}
                placeholder="¿qué te está pasando?"
                rows={5}
                maxLength={1000}
                autoFocus
              />
              <p className="char-count">{newText.length}/1000</p>
              <div className="new-post-row">
                <select
                  className="cat-select"
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value)}
                  required
                >
                  <option value="">[elegí categoría]</option>
                  {CATEGORIES.filter(c => c.id !== 'todos').map(c => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={!newText.trim() || !newCategory}
                >
                  PUBLICAR
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">post publicado.</div>}
    </div>
  )
}
