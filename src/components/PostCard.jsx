import { useState } from 'react'
import { CATEGORY_MAP } from '../data/initialPosts'
import { timeAgo } from '../utils/time'

export default function PostCard({ post, postNumber, onReact, onComment }) {
  const [expanded, setExpanded] = useState(false)
  const [commentText, setCommentText] = useState('')
  const category = CATEGORY_MAP[post.category]
  const num = String(postNumber).padStart(4, '0')

  function handleComment(e) {
    e.preventDefault()
    if (!commentText.trim()) return
    onComment(post.id, commentText.trim())
    setCommentText('')
  }

  const totalReacts = post.reactions.igual + post.reactions.fuerza + post.reactions.abrazo

  return (
    <article
      className={`post-card ${expanded ? 'post-card--expanded' : ''}`}
      onClick={!expanded ? () => setExpanded(true) : undefined}
    >
      <div className="post-card-head">
        <span className="post-num">{num}</span>
        <span className="post-cat-tag">{category?.label || post.category}</span>
        <span className="post-ts">{timeAgo(post.timestamp)}</span>
      </div>

      <p className="post-preview">{post.text}</p>

      <div className="post-counts">
        {post.comments.length > 0 && (
          <span className="post-count-item replies">
            &gt;&gt; {post.comments.length} {post.comments.length === 1 ? 'respuesta' : 'respuestas'}
          </span>
        )}
        {totalReacts > 0 && (
          <span className="post-count-item">
            ↑{totalReacts}
          </span>
        )}
        {!expanded && (
          <span className="post-hint">[click para expandir]</span>
        )}
      </div>

      {expanded && (
        <div className="post-expanded-body" onClick={e => e.stopPropagation()}>
          <div className="post-reactions">
            <button className="react-btn" onClick={() => onReact(post.id, 'igual')}>
              {post.reactions.igual > 0 ? `[👊 ME PASA IGUAL +${post.reactions.igual}]` : '[👊 ME PASA IGUAL]'}
            </button>
            <button className="react-btn" onClick={() => onReact(post.id, 'fuerza')}>
              {post.reactions.fuerza > 0 ? `[💪 FUERZA +${post.reactions.fuerza}]` : '[💪 FUERZA]'}
            </button>
            <button className="react-btn" onClick={() => onReact(post.id, 'abrazo')}>
              {post.reactions.abrazo > 0 ? `[🤝 ABRAZO +${post.reactions.abrazo}]` : '[🤝 ABRAZO]'}
            </button>
            <button className="react-close-btn" onClick={() => setExpanded(false)}>
              [cerrar]
            </button>
          </div>

          <div className="comments-area">
            {post.comments.length > 0 && (
              <>
                <p className="comments-label">
                  {post.comments.length} {post.comments.length === 1 ? 'respuesta' : 'respuestas'}
                </p>
                {post.comments.map(c => (
                  <div key={c.id} className="comment-item">
                    <p className="comment-text">{c.text}</p>
                    <span className="comment-ts">{timeAgo(c.timestamp)}</span>
                  </div>
                ))}
              </>
            )}

            <form className="comment-form" onSubmit={handleComment}>
              <textarea
                className="comment-input"
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="respondé..."
                rows={2}
                maxLength={500}
              />
              <button
                type="submit"
                className="comment-submit-btn"
                disabled={!commentText.trim()}
              >
                ENVIAR
              </button>
            </form>
          </div>
        </div>
      )}
    </article>
  )
}
