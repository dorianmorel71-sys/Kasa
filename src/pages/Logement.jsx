import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Carousel from '../components/Carousel';
import Tag from '../components/Tag';
import Host from '../components/Host';
import Rating from '../components/Rating';
import Collapse from '../components/Collapse';
import NotFound from './NotFound';
import './Logement.scss';

function Logement() {
    const { id } = useParams();
    const [logement, setLogement] = useState(null);
    const [notFound, setNotFound] = useState(false);
    const [error, setError] = useState(false);

    // récupère le logement à chaque changement d'id dans l'URL
    useEffect(() => {
        fetch(`http://localhost:8080/api/properties/${id}`)
            .then((response) => {
                // l'API répond 404 quand l'id n'existe pas : on affiche la page 404
                if (response.status === 404) {
                    setNotFound(true);
                    return null;
                }
                if (!response.ok) {
                    throw new Error(`Erreur ${response.status}`);
                }
                return response.json();
            })
            .then((data) => setLogement(data))
            .catch(() => setError(true));
    }, [id]);

    if (notFound) {
        return <NotFound />;
    }

    if (error) {
        return <p className="error">Impossible de charger ce logement. Veuillez réessayer plus tard.</p>;
    }

    // rien à afficher tant que les données ne sont pas arrivées
    if (!logement) {
        return null;
    }

    return (
        <article className="logement">
            <Carousel pictures={logement.pictures} title={logement.title} />

            <div className="logement__infos">
                <div className="logement__main">
                    <h1 className="logement__title">{logement.title}</h1>
                    <p className="logement__location">{logement.location}</p>
                    <ul className="logement__tags">
                        {logement.tags.map((tag) => (
                            <Tag key={tag} label={tag} />
                        ))}
                    </ul>
                </div>
                <div className="logement__side">
                    <Host name={logement.host.name} picture={logement.host.picture} />
                    <Rating rating={Number(logement.rating)} />
                </div>
            </div>

            <div className="logement__details">
                <Collapse title="Description">
                    <p>{logement.description}</p>
                </Collapse>
                <Collapse title="Équipements">
                    <ul>
                        {logement.equipments.map((equipment) => (
                            <li key={equipment}>{equipment}</li>
                        ))}
                    </ul>
                </Collapse>
            </div>
        </article>
    )
}

export default Logement;
