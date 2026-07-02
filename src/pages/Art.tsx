import { useState } from 'react'
import { artPieces, type ArtPiece } from '../data/art'

export default function Art() {
  const [selected, setSelected] = useState<ArtPiece | null>(null)

  return (
    <>
      <div className="page-head">
        <h1>Art</h1>
        <p className="lede">Drawings of whatever comes to mind.</p>
      </div>

      {artPieces.length === 0 ? (
        <div className="empty-state">
          <p>Gallery coming soon.</p>
          <p style={{ fontSize: '0.85rem' }}>
            (To add pieces: drop images into <code>public/art/</code> and list
            them in <code>src/data/art.ts</code>.)
          </p>
        </div>
      ) : (
        <div className="art-grid">
          {artPieces.map((piece) => (
            <figure key={piece.src}>
              <img
                src={piece.src}
                alt={piece.title}
                loading="lazy"
                onClick={() => setSelected(piece)}
              />
              <figcaption>
                {piece.title}
                {piece.medium ? ` · ${piece.medium}` : ''}
                {piece.year ? ` · ${piece.year}` : ''}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {selected && (
        <figure className="lightbox" onClick={() => setSelected(null)}>
          <img src={selected.src} alt={selected.title} />
          <figcaption>
            {selected.title}
            {selected.medium ? ` · ${selected.medium}` : ''}
            {selected.year ? ` · ${selected.year}` : ''}
          </figcaption>
        </figure>
      )}
    </>
  )
}
