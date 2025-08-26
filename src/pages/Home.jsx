import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home" id="home">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Our Website</h1>
        <p>
          We provide professional services to help your business grow digitally.
        </p>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-box">
          <h2>Who We Are</h2>
          <p>
            We are a team of passionate developers, designers, and strategists
            dedicated to delivering top-notch digital solutions. From websites to
            software and marketing, we’ve got you covered.
          </p>
        </div>

        <div className="about-box">
          <h2>What We Do</h2>
          <p>
            Our services include Web Development, Custom Software Solutions,
            Consulting, and Digital Marketing. We help businesses build strong
            digital foundations for long-term success.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
