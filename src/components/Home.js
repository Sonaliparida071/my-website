import "./Home.css";
import heroImage from "../images/img.jpg";

function Home() {
  return (
    <div className='home'>
      <section className='hero'>
        <img src={heroImage} alt='Sipra artwork' className='hero-img' />
        <div className='hero-text'>
          <h1>Hi, I'm Sipra</h1>
          <p>Explore my art and creative journey.</p>
          <button className='cta'>View Portfolio</button>
        </div>
      </section>

      <section className='portfolio-preview'>
        <h2>Featured</h2>
        <div className='grid'>
          <div className='card'>Mandala art</div>
          <div className='card'>Lippan art</div>
          <div className='card'>Acrylic painting</div>
        </div>
      </section>
    </div>
  );
}

export default Home;
