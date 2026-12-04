import { useEffect, useState } from 'react';
import Banner from '../components/Banner';
import Card from '../components/Card';
import homeBanner from '../images/home_banner.png';
import './Home.scss';

function Home() {
    const [logements, setLogements] = useState([]);
    const [error, setError] = useState(false);

    // récupère la liste des logements une seule fois, à l'affichage de la page
    useEffect(() => {
        fetch('http://localhost:8080/api/properties')
            .then((response) => {
                // fetch ne rejette pas sur une erreur HTTP (404, 500...), on le fait nous-mêmes
                if (!response.ok) {
                    throw new Error(`Erreur ${response.status}`);
                }
                return response.json();
            })
            .then((data) => setLogements(data))
            .catch(() => setError(true));
    }, []);

    return (
        <>
            <Banner image={homeBanner} title={<>Chez vous,<br /> partout et ailleurs</>} />
            {error ? (
                <p className="error">Impossible de charger les logements. Veuillez réessayer plus tard.</p>
            ) : (
                <section className="gallery">
                    {logements.map((logement) => (
                        <Card
                            key={logement.id}
                            id={logement.id}
                            title={logement.title}
                            cover={logement.cover}
                        />
                    ))}
                </section>
            )}
        </>
    )
}

export default Home;
