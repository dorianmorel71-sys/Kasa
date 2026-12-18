import { useState } from 'react'
import arrow from '../images/arrow.svg'
import './Collapse.scss'

function Collapse({ title, children, defaultOpen = false }) {
    const [isOpen, setIsOpen] = useState(defaultOpen)

    return (
        <div className={`collapse ${isOpen ? 'collapse--open' : ''}`}>
            <button className="collapse__header" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
                <span className="collapse__title">{title}</span>
                <img src={arrow} alt="" className="collapse__arrow" />
            </button>
            {/* le contenu reste dans la page pour pouvoir animer son ouverture en CSS */}
            <div className="collapse__content" aria-hidden={!isOpen}>
                <div className="collapse__inner">{children}</div>
            </div>
        </div>
    )
}

export default Collapse
