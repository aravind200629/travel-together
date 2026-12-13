import React from "react";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">

        <div className="hero-content">

          <h1>
            Don't Travel Alone.
            <br />
            <span>Find Your Travel Buddy.</span>
          </h1>

          <p>
            Discover amazing destinations, connect with like-minded
            travellers and make unforgettable memories together.
          </p>

          <div className="hero-buttons">
            <button className="explore-btn">
              Explore Trips
            </button>

            <button className="create-btn">
              Create a Trip
            </button>
          </div>

        </div>

      </section>

      <section className="features" id="about">

        <h2>Why Travel Together?</h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>🌍 Find Travel Buddies</h3>
            <p>Connect with people visiting the same destinations.</p>
          </div>

          <div className="feature-card">
            <h3>🤝 Travel Together</h3>
            <p>Find companions who share your travel interests.</p>
          </div>

          <div className="feature-card">
            <h3>💰 Share Expenses</h3>
            <p>Make travelling more affordable by sharing costs.</p>
          </div>

        </div>

      </section>

    </>
  );
}

export default Home;