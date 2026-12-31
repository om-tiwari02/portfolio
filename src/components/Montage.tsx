import dusk from '../../images/montage/scene-3.jpg'
import waves from '../../images/montage/scene-1.jpg'
import spectrum from '../../images/montage/scene-0.jpg'
import light from '../../images/montage/scene-2.jpg'
import orbit from '../../images/montage/scene-4.jpg'

export const scenes = [dusk, waves, spectrum, light, orbit]

export default function Montage() {
  return (
    <div className="montage" aria-hidden="true">
      {scenes.map((image, index) => (
        <img key={image} src={image} alt="" style={{ animationDelay: (index * 5 - 1) + 's' }} />
      ))}
    </div>
  )
}
