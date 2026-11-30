import Banner from '../components/Banner';
import homeBanner from '../images/home_banner.png';

function Home() {
    return (
        <Banner image={homeBanner} title={<>Chez vous,<br /> partout et ailleurs</>} />
    )
}

export default Home;
