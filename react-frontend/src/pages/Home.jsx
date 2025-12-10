import React, { useState } from "react";
import SearchComponent from "../components/SearchComponent";
import SliderComponent from "../components/SliderComponent";

const Home = () => {
  const [sliderOpen, setSliderOpen] = useState(false);
  const [sliderTour, setSliderTour] = useState("");

  const handleOpenSlider = (tourName) => {
    setSliderTour(tourName);
    setSliderOpen(true);
  };

  return (
    <>
      <header className="container mt-4 mb-4 p-3 border rounded">
        <div className="row">
          <div className="col-3">
            <img id="logo" src="/img/bird_logo.jpeg" className="img-fluid rounded-circle" alt="Bird Logo" />
          </div>
          <div className="col-9">
            <h1>TRAVEL BIRD</h1>
            <h3>Мандрівна пташка</h3>
          </div>
        </div>
      </header>

      <div id="menu" className="container mb-4 p-3 border rounded">
        <nav className="nav nav-pills nav-justified flex-sm-row">
          <a className="flex-sm-fill text-sm-center" id="main_page_button" href="/">Головна</a>
          <a className="flex-sm-fill text-sm-center" id="tours_page_button" href="/tours">Наші тури</a>
          <a className="flex-sm-fill text-sm-center" id="about_page_button" href="/contacts">Про нас</a>
        </nav>
      </div>

      <main className="flex-grow-1 container mb-4 p-3 border rounded">
        <div className="row mb-4">
          <div className="col-md-8 offset-md-2">
            <SearchComponent />
          </div>
        </div>

        <div className="row">
          <div className="col text-center mb-4 fs-3 fw-bold">Популярні напрямки</div>
        </div>
        <div className="row mb-4 p-3">
          <div className="col">
            <div className="tour text-sm-center mb-4 p-3">
              <img 
                src="/img/karpaty.jpeg" 
                className="img-fluid rounded" 
                alt="Карпати"
                style={{ cursor: "pointer" }}
                onDoubleClick={() => handleOpenSlider("Карпати")}
              />
              <p><a className="sale" href="#" onClick={(e) => { e.preventDefault(); handleOpenSlider("Карпати"); }}>Карпати</a></p>
            </div>
          </div>
          <div className="col">
            <div className="tour text-sm-center mb-4 p-3">
              <img 
                src="/img/france.jpeg" 
                className="img-fluid rounded" 
                alt="Париж"
                style={{ cursor: "pointer" }}
                onDoubleClick={() => handleOpenSlider("Париж")}
              />
              <p><a className="sale" href="#" onClick={(e) => { e.preventDefault(); handleOpenSlider("Париж"); }}>Париж</a></p>
            </div>
          </div>
          <div className="col">
            <div className="tour text-sm-center mb-4 p-3">
              <img 
                src="/img/china.jpeg" 
                className="img-fluid rounded" 
                alt="Китай"
                style={{ cursor: "pointer" }}
                onDoubleClick={() => handleOpenSlider("Китай")}
              />
              <p><a className="sale" href="#" onClick={(e) => { e.preventDefault(); handleOpenSlider("Китай"); }}>китай</a></p>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer container mt-4 mb-4 p-3 border rounded">
        <div className="row">
          <div className="col">Made by Nefodov Yehor, KI-212</div>
        </div>
      </footer>

      {/* Slider Overlay - will be implemented in React */}
      <div id="sliderOverlay" className="slider-overlay">
        <div id="sliderContainer" className="slider-container">
          <button id="closeBtn" className="close-btn">&times;</button>
          <button id="prevBtn" className="prev-btn">❮</button>
          <img id="sliderImage" src="" alt="Tour Image" className="slider-image" />
          <button id="nextBtn" className="next-btn">❯</button>
          <div id="slideCounter" className="slide-counter">1 / 1</div>
        </div>
      </div>
    </>
  );
};

export default Home;
