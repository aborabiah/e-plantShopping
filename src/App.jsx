import { useState, useEffect } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

const slides = [
  ['greenhouse', 'The greenhouse'],
  ['pothos', 'Pothos'],
  ['hyacinth', 'Hyacinth in bloom']
];

export default function App() {
  const [page, setPage] = useState(window.location.hash || '#home');
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    function changePage() {
      setPage(window.location.hash || '#home');
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', changePage);
    return () => window.removeEventListener('hashchange', changePage);
  }, []);

  if (page === '#plants' || page === '#cart') {
    return <ProductList showCart={page === '#cart'} />;
  }

  return (
    <main className={'landing-page ' + slides[slide][0]}>
      <header>
        <div className="brand"><img src="./images/leaf.svg" alt="" />Paradise Nursery</div>
        <nav><a href="#plants">Plants</a><a href="#cart">Cart</a></nav>
      </header>
      <section className="intro">
        <p className="label">Indoor plant shop</p>
        <h1>Paradise <em>Nursery</em></h1>
        <AboutUs />
        <button className="start" onClick={() => window.location.hash = 'plants'}>
          Get Started <span aria-hidden="true">→</span>
        </button>
      </section>
      <div className="gallery">
        <span aria-live="polite">0{slide + 1} / 03 · {slides[slide][1]}</span>
        <button aria-label="Previous image" onClick={() => setSlide((slide + 2) % 3)}>←</button>
        <button aria-label="Next image" onClick={() => setSlide((slide + 1) % 3)}>→</button>
      </div>
    </main>
  );
}
