import { useState } from 'react'
import arrow from '../images/arrow.svg'
import './Collapse.scss'

function Collapse({ title, children }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className={`collapse ${isOpen ? 'collapse--open' : ''}`}>
            <button className="collapse__header" onClick={() => setIsOpen(!isOpen)}>
                <span className="collapse__title">{title}</span>
                <img src={arrow} alt="" className="collapse__arrow" />
            </button>
            {isOpen && <div className="collapse__content">{children}</div>}
        </div>
    )
}

export default Collapse
