import React, { useState } from "react";
import OptionsComponent from "../components/OptionsComponent";

const Tours = () => {
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState("");

  const handleOpenOptions = (tourName) => {
    setSelectedTour(tourName);
    setOptionsOpen(true);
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
        <div className="row">
          <div className="col text-center mb-4 fs-3 fw-bold">Наші тури</div>
        </div>
        <div className="row mb-4 p-3">
          <div className="col-md-4">
            <div className="tour text-sm-center mb-4 p-3">
              <img src="/img/karpaty.jpeg" className="img-fluid rounded" alt="Карпати" />
              <h3>Карпати</h3>
              <p className="description">Просто гори, гір не бачив ніколи?</p>
              <button className="btn btn-primary see-options" onClick={() => handleOpenOptions("Карпати")}>See options</button>
            </div>
          </div>
          <div className="col-md-4">
            <div className="tour text-sm-center mb-4 p-3">
              <img src="/img/france.jpeg" className="img-fluid rounded" alt="Париж" />
              <h3>Париж</h3>
              <p className="descriptio">Країна мертвих королів і непрохідних ліній оборони.</p>
              <button className="btn btn-primary see-options" onClick={() => handleOpenOptions("Париж")}>See options</button>
            </div>
          </div>
          <div className="col-md-4">
            <div className="tour text-sm-center mb-4 p-3">
              <img src="/img/china.jpeg" className="img-fluid rounded" alt="Китай" />
              <h3>Китай</h3>
              <p className="description">комуняки - не рекомендую.</p>
              <button className="btn btn-primary see-options" onClick={() => handleOpenOptions("Китай")}>See options</button>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer container mt-4 mb-4 p-3 border rounded">
        <div className="row">
          <div className="col">Made by Nefodov Yehor, KI-212</div>
        </div>
      </footer>

      {/* Options Form Overlay */}
      <OptionsComponent 
        isOpen={optionsOpen} 
        tourName={selectedTour} 
        onClose={() => setOptionsOpen(false)}
      />
    </>
  );
};

export default Tours;
