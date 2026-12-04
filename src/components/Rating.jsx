import starActive from '../images/star_active.svg'
import starInactive from '../images/star_inactive.svg'
import './Rating.scss'

const stars = [1, 2, 3, 4, 5]

function Rating({ rating }) {
    return (
        <div className="rating" aria-label={`Note : ${rating} sur 5`}>
            {stars.map((star) => (
                <img
                    key={star}
                    src={star <= rating ? starActive : starInactive}
                    alt=""
                    className="rating__star"
                />
            ))}
        </div>
    )
}

export default Rating
