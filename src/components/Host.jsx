import './Host.scss'

function Host({ name, picture }) {
    // la maquette affiche le prénom et le nom sur deux lignes
    const nameParts = name.split(' ')

    return (
        <div className="host">
            <p className="host__name">
                {nameParts.map((part) => (
                    <span key={part}>{part}</span>
                ))}
            </p>
            <img src={picture} alt={name} className="host__picture" />
        </div>
    )
}

export default Host
