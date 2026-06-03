export default function Header({ view, setView }) {
  const navItems = [
    { id: 'forum', label: 'el_foro' },
    { id: 'chat', label: 'chat_ia' },
    { id: 'psicologos', label: 'psicologo' },
  ]

  return (
    <header className="header">
      <div className="header-inner">
        <div
          className="logo"
          onClick={() => setView('forum')}
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && setView('forum')}
        >
          <span className="logo-text">NINISPLACE</span>
        </div>

        <nav className="nav">
          {navItems.map((item, i) => (
            <span key={item.id} style={{ display: 'flex', alignItems: 'center' }}>
              {i > 0 && <span className="nav-sep">/</span>}
              <button
                className={`nav-btn ${view === item.id ? 'nav-btn--active' : ''}`}
                onClick={() => setView(item.id)}
              >
                {view === item.id ? `> ${item.label}` : item.label}
              </button>
            </span>
          ))}
        </nav>
      </div>
    </header>
  )
}
