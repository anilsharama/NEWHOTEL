import React from "react";

function Home() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" , height:"450px" }} id="home">
      {/* Hero Section */}
      <h1 style={{ textAlign: "center", fontSize: "36px", marginBottom: "10px" , color:"#e2e1e1ff" }}>
        Welcome to Our Website
      </h1>
      <p style={{ textAlign: "center", color: "#d81717ff", marginBottom: "40px", color:"#e2e1e1ff" }}>
        We provide professional services to help your business grow digitally.
      </p>

      {/* About Section */}
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" , color:"#e2e1e1ff"}}>
        <h2>Who We Are</h2>
        <p>
          We are a team of passionate developers, designers, and strategists
          dedicated to delivering top-notch digital solutions. From websites to
          software and marketing, we’ve got you covered.
        </p>

        <h2>What We Do</h2>
        <p>
          Our services include Web Development, Custom Software Solutions,
          Consulting, and Digital Marketing. We help businesses build strong
          digital foundations for long-term success.
        </p>
      </div>
    </div>
  );
}

export default Home;
