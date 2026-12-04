import { useState } from 'react'
import arrowLeft from '../images/arrow_left.svg'
import arrowRight from '../images/arrow_right.svg'
import './Carousel.scss'

function Carousel({ pictures, title }) {
    const [index, setIndex] = useState(0)
    const total = pictures.length

    // revient à la dernière image quand on est sur la première, et inversement
    const showPrevious = () => setIndex(index === 0 ? total - 1 : index - 1)
    const showNext = () => setIndex(index === total - 1 ? 0 : index + 1)

    return (
        <section className="carousel">
            <img src={pictures[index]} alt={`${title} - photo ${index + 1}`} className="carousel__image" />

            {/* flèches et compteur inutiles s'il n'y a qu'une seule photo */}
            {total > 1 && (
                <>
                    <button className="carousel__arrow carousel__arrow--left" onClick={showPrevious}>
                        <img src={arrowLeft} alt="Photo précédente" />
                    </button>
                    <button className="carousel__arrow carousel__arrow--right" onClick={showNext}>
                        <img src={arrowRight} alt="Photo suivante" />
                    </button>
                    <p className="carousel__counter">{index + 1}/{total}</p>
                </>
            )}
        </section>
    )
}

export default Carousel
