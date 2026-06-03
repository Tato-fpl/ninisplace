import { useState } from 'react'

export default function CrisisButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="crisis-bar" onClick={() => setOpen(true)} role="button" tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && setOpen(true)}
        aria-label="Línea de crisis 135">
        <span className="crisis-bar-num">135</span>
        <span className="crisis-bar-sep">·</span>
        <span>Centro de Asistencia al Suicida</span>
        <span className="crisis-bar-sep">·</span>
        <span>Gratuito · 24hs</span>
      </div>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setOpen(false)} aria-label="Cerrar">✕</button>

            <div className="crisis-modal-header">
              <div className="crisis-icon">🆘</div>
              <h2>¿Estás en crisis?</h2>
              <p>No estás solo. Hay ayuda disponible ahora mismo.</p>
            </div>

            <a className="crisis-call-btn" href="tel:135">
              <span className="crisis-call-number">135</span>
              <span className="crisis-call-desc">Centro de Asistencia al Suicida · Gratuito · 24hs</span>
            </a>

            <div className="crisis-resources">
              <h3>Más recursos</h3>
              <div className="crisis-resource-item">
                <span className="resource-icon">📞</span>
                <div>
                  <strong>SAME</strong>
                  <span>107 · Emergencias médicas</span>
                </div>
              </div>
              <div className="crisis-resource-item">
                <span className="resource-icon">🏥</span>
                <div>
                  <strong>Guardia de salud mental</strong>
                  <span>Cualquier hospital público tiene guardia de salud mental las 24hs</span>
                </div>
              </div>
              <div className="crisis-resource-item">
                <span className="resource-icon">💬</span>
                <div>
                  <strong>Centro de salud mental</strong>
                  <span>Buscá el más cercano en tu PAMI u obra social</span>
                </div>
              </div>
            </div>

            <p className="crisis-footer-note">
              Pedir ayuda no es debilidad. Es lo más difícil y lo más valiente.
            </p>
          </div>
        </div>
      )}
    </>
  )
}
