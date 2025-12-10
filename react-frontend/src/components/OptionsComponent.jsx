import React, { useState } from "react";

const pricing = {
  Карпати: { adult: 10, child: 7, pet: 20 },
  Париж: { adult: 2, child: 1.5, pet: 50 },
  Китай: { adult: 10000, child: 7000, pet: 2000 },
};

const OptionsComponent = ({ isOpen, tourName, onClose }) => {
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

  const prices = pricing[tourName] || { adult: 0, child: 0, pet: 0 };
  const totalPrice =
    adults * prices.adult + children * prices.child + pets * prices.pet;

  const handleOverlayClick = (e) => {
    if (e.target.id === "optionsFormOverlay") {
      onClose();
    }
  };

  return (
    <div
      id="optionsFormOverlay"
      className={`slider-overlay ${isOpen ? "active" : ""}`}
      onClick={handleOverlayClick}
    >
      <div id="optionsFormContainer" className="slider-container">
        <button
          id="optionsCloseBtn"
          className="close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h3 id="optionsTitle">Booking for {tourName}</h3>
        <div id="optionsContent" style={{ width: "100%", padding: "20px" }}>
          <div className="form-group mb-3">
            <label htmlFor="adults">Adults ($({prices.adult} each):</label>
            <input
              id="adults"
              type="number"
              min="0"
              value={adults}
              onChange={(e) => setAdults(parseInt(e.target.value) || 0)}
              className="form-control"
            />
          </div>
          <div className="form-group mb-3">
            <label htmlFor="children">Children ($({prices.child} each):</label>
            <input
              id="children"
              type="number"
              min="0"
              value={children}
              onChange={(e) => setChildren(parseInt(e.target.value) || 0)}
              className="form-control"
            />
          </div>
          <div className="form-group mb-3">
            <label htmlFor="pets">Pets ($({prices.pet} each):</label>
            <input
              id="pets"
              type="number"
              min="0"
              value={pets}
              onChange={(e) => setPets(parseInt(e.target.value) || 0)}
              className="form-control"
            />
          </div>
          <div className="alert alert-info">
            <strong>Total Price: ${totalPrice.toFixed(2)}</strong>
          </div>
          <button className="btn btn-primary w-100">Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default OptionsComponent;
