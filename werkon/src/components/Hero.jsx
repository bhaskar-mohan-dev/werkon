import "./hero.css";
import illustration from "../assets/illustration.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <h1 className="hero-title">
            High-Performance Web Development for Modern Businesses
          </h1>

          <p className="hero-description">
            We build fast, secure, and scalable websites and web applications
            designed to support real business goals. Our focus is on performance,
            clean architecture, and long-term reliability — not unnecessary
            complexity.
          </p>

          <button className="cta-btn">Request a Consultation</button>

          <p className="hero-tags">
            <span>Web Development</span> •
            <span>Performance Engineering</span> •
            <span>SEO-Ready Systems</span>
          </p>
        </div>

        {/* RIGHT: Illustration */}
        <div className="hero-visual">
          <img src={illustration} alt="" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
