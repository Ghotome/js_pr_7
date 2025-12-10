import React from "react";

const Contacts = () => {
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
          <div className="col text-center mb-4 fs-3 fw-bold">Контакти</div>
        </div>
        <div className="row">
          <div className="col">
            <p>Please fill in your contact information here in the file <code>contacts.html</code>.</p>
            <p className="text-muted">(Address, phone, email, social links...)</p>
          </div>
        </div>
      </main>

      <footer className="footer container mt-4 mb-4 p-3 border rounded">
        <div className="row">
          <div className="col">Made by Nefodov Yehor, KI-212</div>
        </div>
      </footer>
    </>
  );
};

export default Contacts;
