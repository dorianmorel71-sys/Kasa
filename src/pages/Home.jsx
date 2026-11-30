import { useEffect, useState } from 'react';
import Banner from '../components/Banner';
import Card from '../components/Card';
import homeBanner from '../images/home_banner.png';
import './Home.scss';

function Home() {
    const [logements, setLogements] = useState([]);

    // récupère la liste des logements une seule fois, à l'affichage de la page
    useEffect(() => {
        fetch('http://localhost:8080/api/properties')
            .then((response) => response.json())
            .then((data) => setLogements(data));
    }, []);

    return (
        <>
            <Banner image={homeBanner} title={<>Chez vous,<br /> partout et ailleurs</>} />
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
        </>
    )
}

export default Home;
