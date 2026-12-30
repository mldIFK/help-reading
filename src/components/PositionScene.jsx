import Pictogram from './Pictogram.jsx'

/**
 * Dessin d'un objet place dans, sur, sous ou a cote d'un repere.
 */
export default function PositionScene({ scene }) {
  return (
    <div
      className="position-scene"
      role="img"
      aria-label="Image : regarde où est l’objet"
      data-position={scene.position}
    >
      <div className={`landmark ${scene.landmark}`} />
      <span className={`scene-object ${scene.position}`}><Pictogram emoji={scene.object} isBall /></span>
    </div>
  )
}
