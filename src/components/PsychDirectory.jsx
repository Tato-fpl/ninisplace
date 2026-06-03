import { useState } from 'react'
import { psychologists } from '../data/psychologists'

const ALL_MODALITIES = ['Todos', 'Presencial y Online', 'Solo Online']

export default function PsychDirectory() {
  const [search, setSearch] = useState('')
  const [modality, setModality] = useState('Todos')

  const filtered = psychologists.filter(p => {
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.specialty.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(t => t.includes(search.toLowerCase()))

    const matchModality = modality === 'Todos' || p.modality === modality

    return matchSearch && matchModality
  })

  return (
    <div className="directory-container">
      <div className="directory-header">
        <h1 className="directory-title">Psicólogos</h1>
        <p className="directory-subtitle">
          Profesionales que trabajan con hombres. Presencial y online en todo el país.
        </p>
        <p className="directory-disclaimer">
          ⚠️ Este directorio es ilustrativo. Los datos son ficticios. Próximamente conectaremos con profesionales reales.
        </p>
      </div>

      <div className="directory-filters">
        <input
          className="directory-search"
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar por nombre, especialidad o ciudad..."
        />
        <div className="modality-pills">
          {ALL_MODALITIES.map(m => (
            <button
              key={m}
              className={`modality-pill ${modality === m ? 'modality-pill--active' : ''}`}
              onClick={() => setModality(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No encontramos psicólogos con ese filtro.</p>
          <button className="link-btn" onClick={() => { setSearch(''); setModality('Todos') }}>
            Ver todos
          </button>
        </div>
      ) : (
        <div className="psych-grid">
          {filtered.map(p => (
            <div key={p.id} className="psych-card">
              <div className="psych-avatar" style={{ '--psych-color': p.color }}>
                {p.initials}
              </div>
              <div className="psych-info">
                <h3 className="psych-name">{p.name}</h3>
                <p className="psych-specialty">{p.specialty}</p>
                <p className="psych-approach">{p.approach}</p>
                <p className="psych-bio">{p.bio}</p>

                <div className="psych-meta">
                  <span className="psych-tag psych-tag--location">
                    📍 {p.location}
                  </span>
                  <span className="psych-tag psych-tag--modality">
                    {p.modality.includes('Online') ? '💻' : '🏠'} {p.modality}
                  </span>
                  <span className="psych-tag psych-tag--price">
                    💰 {p.priceRange}
                  </span>
                </div>

                <div className="psych-tags">
                  {p.tags.map(tag => (
                    <span key={tag} className="topic-chip">{tag}</span>
                  ))}
                </div>

                <a
                  className="psych-contact-btn"
                  href={`tel:${p.phone.replace(/-/g, '')}`}
                >
                  📞 {p.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
